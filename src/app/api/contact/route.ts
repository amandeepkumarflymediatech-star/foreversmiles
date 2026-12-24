import { NextResponse } from "next/server";
import { DbConfigError, insertInquiry, markInquiryEmailStatus } from "@/lib/db";
import { sendInquiryEmail, SmtpConfigError } from "@/lib/mailer";
import {
  getTurnstileSiteKey,
  isTurnstileEnabled,
  isTurnstileServerEnabled,
  TurnstileConfigError,
  verifyTurnstileToken,
} from "@/lib/turnstile";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  const enabled = isTurnstileEnabled();
  return NextResponse.json(
    {
      enabled,
      siteKey: enabled ? getTurnstileSiteKey() : null,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  let inquiryId: number | null = null;

  try {
    const contentType = request.headers.get("content-type") || "";
    let payload: Record<string, string> = {};

    if (contentType.includes("application/json")) {
      payload = await request.json();
    } else {
      const formData = await request.formData();
      formData.forEach((value, key) => {
        payload[key] = typeof value === "string" ? value : "";
      });
    }

    const consentVal = (payload as Record<string, unknown>).consent;
    if (consentVal === false || consentVal === "false" || consentVal === "0") {
      return NextResponse.json(
        {
          success: false,
          message: "Please agree to the Privacy Policy before submitting.",
        },
        { status: 400 }
      );
    }

    const name = (payload.name || "").trim();
    const email = (payload.email || "").trim();
    const phone = (payload.phone || payload.mobile || "").trim();
    const treatment = (payload.treatment || "").trim();
    const message = (payload.message || "").trim();
    const source = (payload.form_source || "website").trim();
    const turnstileToken = (
      payload.turnstileToken ||
      payload["cf-turnstile-response"] ||
      ""
    ).trim();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, message: "Please fill in your name, email, and phone number." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const siteKey = getTurnstileSiteKey();
    const secretEnabled = isTurnstileServerEnabled();
    if (siteKey && !secretEnabled) {
      throw new TurnstileConfigError(
        "TURNSTILE_SECRET_KEY is missing in server configuration."
      );
    }

    if (secretEnabled) {
      if (!turnstileToken) {
        return NextResponse.json(
          {
            success: false,
            message: "Please complete the security verification (CAPTCHA).",
          },
          { status: 400 }
        );
      }

      const remoteIp =
        request.headers.get("cf-connecting-ip")?.trim() ||
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip")?.trim() ||
        undefined;

      let verifyResult;
      try {
        verifyResult = await verifyTurnstileToken(turnstileToken, remoteIp);
      } catch (verifyErr) {
        if (verifyErr instanceof TurnstileConfigError) {
          throw verifyErr;
        }
        console.error("[ForeverSmiles Turnstile Verification Error]", verifyErr);
        return NextResponse.json(
          {
            success: false,
            message:
              "Unable to complete security verification right now. Please try again.",
          },
          { status: 503 }
        );
      }

      if (!verifyResult.success) {
        return NextResponse.json(
          {
            success: false,
            message: "Security verification failed or expired. Please try again.",
            codes: verifyResult.errorCodes,
          },
          { status: 400 }
        );
      }
    }

    inquiryId = await insertInquiry({
      source,
      name,
      email,
      phone,
      treatment,
      message,
    });

    await sendInquiryEmail({
      source,
      name,
      email,
      phone,
      treatment,
      message,
    });

    await markInquiryEmailStatus(inquiryId, true);

    return NextResponse.json({
      success: true,
      id: inquiryId,
      message: "Consultation request saved and sent successfully.",
    });
  } catch (error) {
    if (inquiryId !== null) {
      const errMsg = error instanceof Error ? error.message : "Unknown email error";
      await markInquiryEmailStatus(inquiryId, false, errMsg).catch((dbErr) =>
        console.error("[ForeverSmiles DB Status Update Error]", dbErr)
      );
    }

    if (error instanceof TurnstileConfigError) {
      console.error("[ForeverSmiles Turnstile Config Error]", error.message);
      return NextResponse.json(
        {
          success: false,
          message: "Security verification is not fully configured yet.",
        },
        { status: 500 }
      );
    }

    if (error instanceof DbConfigError) {
      console.error("[ForeverSmiles MySQL Config Error]", error.message);
      return NextResponse.json(
        {
          success: false,
          message: "Database is not configured yet. Please contact us by phone or WhatsApp.",
        },
        { status: 500 }
      );
    }

    if (error instanceof SmtpConfigError) {
      console.error("[ForeverSmiles Mailer Config Error]", error.message);
      return NextResponse.json(
        {
          success: false,
          id: inquiryId,
          message: "Your request was saved, but email notifications are not configured yet.",
        },
        { status: 500 }
      );
    }

    console.error("[ForeverSmiles Contact API Error]", error);
    return NextResponse.json(
      {
        success: false,
        id: inquiryId,
        message: "Unable to complete your request right now. Please try again or call +91 9888855333.",
      },
      { status: 500 }
    );
  }
}

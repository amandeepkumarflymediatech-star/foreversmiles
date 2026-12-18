import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { listFaqPagesAdmin, updatePageFaqs } from "@/lib/cms";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const faqPages = await listFaqPagesAdmin();
    return NextResponse.json({ success: true, faqPages });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load FAQs.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as {
      slug?: string;
      sourceType?: "page" | "blog";
      faqTitle?: string;
      faqSubtitle?: string;
      faqs?: Array<{ question: string; answerHtml: string }>;
    };

    if (!body.slug?.trim()) {
      return NextResponse.json(
        { success: false, message: "Target page slug is required." },
        { status: 400 }
      );
    }

    const updated = await updatePageFaqs({
      slug: body.slug,
      sourceType: body.sourceType,
      faqTitle: body.faqTitle,
      faqSubtitle: body.faqSubtitle,
      faqs: Array.isArray(body.faqs) ? body.faqs : [],
    });

    return NextResponse.json({ success: true, faqPage: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save FAQs.";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  return POST(request);
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug")?.trim();
    const indexStr = searchParams.get("index");
    if (!slug || indexStr === null) {
      return NextResponse.json(
        { success: false, message: "Both slug and FAQ index are required." },
        { status: 400 }
      );
    }
    const idx = Number(indexStr);
    if (!Number.isInteger(idx) || idx < 0) {
      return NextResponse.json(
        { success: false, message: "Invalid FAQ index." },
        { status: 400 }
      );
    }
    const pages = await listFaqPagesAdmin();
    const target = pages.find((p) => p.slug === slug);
    if (!target) {
      return NextResponse.json(
        { success: false, message: "Page not found." },
        { status: 404 }
      );
    }
    const updated = await updatePageFaqs({
      slug,
      faqTitle: target.faqTitle,
      faqSubtitle: target.faqSubtitle,
      faqs: target.faqs.filter((_, i) => i !== idx),
    });
    return NextResponse.json({ success: true, faqPage: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete FAQ.";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}

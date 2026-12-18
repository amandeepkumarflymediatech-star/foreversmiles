import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  generateDynamicLlmsTxt,
  getSeoFilesConfig,
  saveSeoFilesConfig,
} from "@/lib/cms";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const [config, llmsPreview] = await Promise.all([
      getSeoFilesConfig(),
      generateDynamicLlmsTxt(),
    ]);
    return NextResponse.json({ success: true, config, llmsPreview });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load SEO files config.";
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
      robotsTxt?: string;
      llmsMode?: "auto" | "custom";
      llmsIntro?: string;
      llmsCustom?: string;
      sitemapExtraUrls?: string;
    };

    await saveSeoFilesConfig({
      robotsTxt: body.robotsTxt ?? "",
      llmsMode: body.llmsMode === "custom" ? "custom" : "auto",
      llmsIntro: body.llmsIntro ?? "",
      llmsCustom: body.llmsCustom ?? "",
      sitemapExtraUrls: body.sitemapExtraUrls ?? "",
    });

    const llmsPreview = await generateDynamicLlmsTxt();
    return NextResponse.json({ success: true, llmsPreview });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save SEO files config.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

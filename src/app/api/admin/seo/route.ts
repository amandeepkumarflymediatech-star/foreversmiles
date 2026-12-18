import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  deleteSeoPageBySlug,
  getSeoRecordBySlug,
  listAllSeoAdmin,
  upsertSeoPage,
} from "@/lib/cms";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug")?.trim();
    if (slug) {
      const page = await getSeoRecordBySlug(slug);
      if (!page) {
        return NextResponse.json({ success: false, message: "SEO entry not found." }, { status: 404 });
      }
      return NextResponse.json({ success: true, page });
    }
    const pages = await listAllSeoAdmin();
    return NextResponse.json({ success: true, pages });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load SEO pages.";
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
      originalSlug?: string;
      route?: string;
      title?: string;
      description?: string;
      canonical?: string;
      robots?: string;
      ogTitle?: string;
      ogDescription?: string;
      ogImage?: string;
      twitterTitle?: string;
      twitterDescription?: string;
      jsonLd?: string;
    };

    const derivedSlug =
      body.slug?.trim().replace(/^\/+/, "") ||
      (body.route?.trim() === "/"
        ? "index"
        : body.route?.trim().replace(/^\/+/, "")) ||
      "";

    if (!derivedSlug) {
      return NextResponse.json(
        { success: false, message: "Page slug or route is required." },
        { status: 400 }
      );
    }

    const page = await upsertSeoPage({
      slug: derivedSlug,
      originalSlug: body.originalSlug,
      route: body.route,
      title: body.title,
      description: body.description,
      canonical: body.canonical,
      robots: body.robots,
      ogTitle: body.ogTitle,
      ogDescription: body.ogDescription,
      ogImage: body.ogImage,
      twitterTitle: body.twitterTitle,
      twitterDescription: body.twitterDescription,
      jsonLd: body.jsonLd,
    });

    return NextResponse.json({ success: true, page });
  } catch (error) {
    const message =
      error instanceof SyntaxError
        ? "JSON-LD must be valid JSON."
        : error instanceof Error
        ? error.message
        : "Failed to save SEO data.";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug")?.trim();
    if (!slug) {
      return NextResponse.json(
        { success: false, message: "Slug is required." },
        { status: 400 }
      );
    }
    await deleteSeoPageBySlug(slug);
    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete SEO entry.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

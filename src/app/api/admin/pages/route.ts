import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  deletePageContentBySlug,
  listAllPagesAdmin,
  upsertPageContent,
  upsertSeoPage,
  type ManagedPageRecord,
} from "@/lib/cms";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const pages = await listAllPagesAdmin();
    return NextResponse.json({ success: true, pages });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load pages.";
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
      route?: string;
      pageName?: string;
      category?: ManagedPageRecord["category"];
      content?: Record<string, unknown>;
      isPublished?: boolean;
      seo?: {
        title?: string;
        description?: string;
        canonical?: string;
        robots?: string;
        ogTitle?: string;
        ogDescription?: string;
        ogImage?: string;
      };
    };

    if (!body.slug?.trim() || !body.pageName?.trim() || !body.content) {
      return NextResponse.json(
        { success: false, message: "Slug, page name, and content are required." },
        { status: 400 }
      );
    }

    const page = await upsertPageContent({
      slug: body.slug,
      route: body.route,
      pageName: body.pageName,
      category: body.category,
      content: body.content,
      isPublished: body.isPublished,
    });

    if (body.seo && (body.seo.title || body.seo.description)) {
      await upsertSeoPage({
        slug: page.slug,
        route: page.route,
        title: body.seo.title || `${page.pageName} - Forever Smiles`,
        description: body.seo.description || "",
        canonical: body.seo.canonical || `https://foreversmiles.in${page.route}`,
        robots: body.seo.robots || "index, follow",
        ogTitle: body.seo.ogTitle || body.seo.title || page.pageName,
        ogDescription: body.seo.ogDescription || body.seo.description || "",
        ogImage: body.seo.ogImage || "",
      });
    }

    return NextResponse.json({ success: true, page });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save page content.";
    return NextResponse.json({ success: false, message }, { status: 500 });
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
    await deletePageContentBySlug(slug);
    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete custom page.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

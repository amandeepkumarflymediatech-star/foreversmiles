import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  deleteBlogBySlug,
  deleteSeoPageBySlug,
  getSeoRecordBySlug,
  listAllBlogsAdmin,
  upsertBlog,
  upsertSeoPage,
} from "@/lib/cms";
import { DbConfigError } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const blogs = await listAllBlogsAdmin();
    return NextResponse.json({ success: true, blogs });
  } catch (error) {
    const message =
      error instanceof DbConfigError
        ? error.message
        : error instanceof Error
        ? error.message
        : "Failed to load blogs.";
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
      title?: string;
      excerpt?: string;
      authorName?: string;
      authorAvatar?: string;
      dateText?: string;
      datetime?: string;
      heroImage?: string;
      heroAlt?: string;
      bodyHtml?: string;
      isPublished?: boolean;
      viewCount?: number;
      faqTitle?: string;
      faqSubtitle?: string;
      faqs?: Array<{ question: string; answerHtml: string }>;
      seo?: {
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
    };

    if (!body.title?.trim() || !body.bodyHtml?.trim()) {
      return NextResponse.json(
        { success: false, message: "Blog title and content are required." },
        { status: 400 }
      );
    }

    const blog = await upsertBlog({
      slug: body.slug || body.title,
      originalSlug: body.originalSlug,
      title: body.title,
      excerpt: body.excerpt,
      authorName: body.authorName,
      authorAvatar: body.authorAvatar,
      dateText: body.dateText,
      datetime: body.datetime,
      heroImage: body.heroImage,
      heroAlt: body.heroAlt,
      bodyHtml: body.bodyHtml,
      isPublished: body.isPublished,
      viewCount:
        typeof body.viewCount === "number" && Number.isFinite(body.viewCount)
          ? body.viewCount
          : undefined,
      faqTitle: body.faqTitle,
      faqSubtitle: body.faqSubtitle,
      faqs: Array.isArray(body.faqs) ? body.faqs : undefined,
    });

    const existingSeo = await getSeoRecordBySlug(body.originalSlug || blog.slug);
    const seoTitle = body.seo?.title?.trim() || `${blog.title} - Forever Smiles`;
    const seoDescription = body.seo?.description?.trim() || blog.excerpt;
    const seoCanonical =
      body.seo?.canonical?.trim() || `https://foreversmiles.in/${blog.slug}`;

    const seoPage = await upsertSeoPage({
      slug: blog.slug,
      originalSlug: body.originalSlug,
      route: `/${blog.slug}`,
      title: seoTitle,
      description: seoDescription,
      canonical: seoCanonical,
      robots: body.seo?.robots?.trim() || (blog.isPublished ? "index, follow" : "noindex, nofollow"),
      ogTitle: body.seo?.ogTitle?.trim() || seoTitle,
      ogDescription: body.seo?.ogDescription?.trim() || seoDescription,
      ogImage: body.seo?.ogImage?.trim() || blog.heroImage,
      twitterTitle: body.seo?.twitterTitle?.trim() || existingSeo?.twitterTitle || seoTitle,
      twitterDescription:
        body.seo?.twitterDescription?.trim() ||
        existingSeo?.twitterDescription ||
        seoDescription,
      jsonLd: body.seo?.jsonLd?.trim() || existingSeo?.jsonLd || "[]",
    });

    return NextResponse.json({ success: true, blog, seoPage });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save blog.";
    const status = message.includes("already uses") || message.includes("required") ? 400 : 500;
    return NextResponse.json({ success: false, message }, { status });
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
    await deleteBlogBySlug(slug);
    await deleteSeoPageBySlug(slug);
    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete blog.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getBlogPostBySlug, incrementBlogViewCount } from "@/lib/cms";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim() || "";
  if (!slug) {
    return NextResponse.json(
      { success: false, message: "Slug is required." },
      { status: 400 }
    );
  }
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return NextResponse.json(
      { success: false, message: "Blog not found." },
      { status: 404 }
    );
  }
  return NextResponse.json(
    { success: true, slug: post.slug, viewCount: post.viewCount || 0 },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { slug?: string };
    const slug = (body.slug || "").trim();
    if (!slug) {
      return NextResponse.json(
        { success: false, message: "Slug is required." },
        { status: 400 }
      );
    }

    const viewCount = await incrementBlogViewCount(slug);
    if (viewCount === null) {
      return NextResponse.json(
        { success: false, message: "Published blog post not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, slug, viewCount },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to track blog view.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

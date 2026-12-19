import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { BlogDetailPage } from "@/components/BlogDetailPage";
import { CustomCmsPage } from "@/components/CustomCmsPage";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import {
  getBlogPostBySlug,
  getCustomPageBySlug,
  getDynamicPageMetadata,
  getServicePageBySlug,
} from "@/lib/cms";
import { isValidSlugSegment } from "@/lib/urlValidation";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isValidSlugSegment(slug)) {
    return {};
  }
  const service = await getServicePageBySlug(slug);
  if (service) {
    return getDynamicPageMetadata(slug);
  }
  const post = await getBlogPostBySlug(slug);
  if (post) {
    return getDynamicPageMetadata(slug);
  }
  const custom = await getCustomPageBySlug(slug);
  if (custom) {
    return getDynamicPageMetadata(slug);
  }
  return {};
}

export default async function DynamicContentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isValidSlugSegment(slug)) {
    redirect("/404");
  }

  const service = await getServicePageBySlug(slug);
  if (service) {
    return <ServiceDetailPage service={service} />;
  }

  const post = await getBlogPostBySlug(slug);
  if (post) {
    return <BlogDetailPage post={post} />;
  }

  const custom = await getCustomPageBySlug(slug);
  if (custom) {
    return <CustomCmsPage content={custom.content} />;
  }

  notFound();
}

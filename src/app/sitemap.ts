import type { MetadataRoute } from "next";
import { getDynamicSitemapEntries } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return getDynamicSitemapEntries();
}

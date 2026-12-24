import type { Metadata } from "next";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { BLOGS_DATA, type BlogPostData, type BlogTocItem, type RecentBlogItem } from "@/data/blogsData";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_BLOG_INDEX_CONTENT,
  DEFAULT_CONTACT_CONTENT,
  DEFAULT_GALLERY_CONTENT,
  DEFAULT_HOME_CONTENT,
  DEFAULT_OUR_SERVICES_CONTENT,
  DEFAULT_PRIVACY_CONTENT,
  DEFAULT_TECHNOLOGIES_CONTENT,
  DEFAULT_TESTIMONIAL_VIDEOS_CONTENT,
  DEFAULT_THANKYOU_CONTENT,
  type CustomPageContent,
} from "@/data/corePagesDefaults";
import { SEO_DATA } from "@/data/seoData";
import { SERVICES_DATA, type ServicePageData } from "@/data/servicesData";
import { closePool, ensureDatabaseIfPossible, ensureTables, getPool, isDatabaseConfigured } from "@/lib/db";
import { readLocalCmsStore, writeLocalCmsStore, type LocalCmsData } from "@/lib/localCmsStore";

export interface BlogListEntry {
  id?: number;
  slug: string;
  title: string;
  excerpt: string;
  authorName: string;
  authorAvatar: string;
  dateText: string;
  datetime: string;
  heroImage: string;
  heroAlt: string;
  bodyHtml: string;
  toc: BlogTocItem[];
  faqTitle: string;
  faqSubtitle: string;
  faqs: Array<{ question: string; answerHtml: string }>;
  isPublished: boolean;
  viewCount: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SeoPageRecord {
  id?: number;
  slug: string;
  route: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  jsonLd: string;
  updatedAt?: string;
}

export interface GlobalScriptsConfig {
  headerScripts: string;
  footerScripts: string;
}

interface BlogRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  author_name: string;
  author_avatar: string;
  date_text: string;
  datetime_iso: string;
  hero_image: string;
  hero_alt: string;
  body_html: string;
  toc_json: string;
  faq_title?: string;
  faq_subtitle?: string;
  faqs_json?: string | null;
  is_published: number;
  view_count?: number;
  created_at: string;
  updated_at: string;
}

interface SeoRow extends RowDataPacket {
  id: number;
  slug: string;
  route: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  og_title: string;
  og_description: string;
  og_image: string;
  twitter_title: string;
  twitter_description: string;
  json_ld: string;
  updated_at: string;
}

interface SettingRow extends RowDataPacket {
  setting_key: string;
  setting_value: string;
}

interface CountRow extends RowDataPacket {
  cnt: number;
}

export interface ManagedPageRecord {
  id?: number;
  slug: string;
  route: string;
  pageName: string;
  category: "core" | "adult-service" | "kids-service" | "system" | "custom";
  content: Record<string, unknown>;
  isPublished: boolean;
  updatedAt?: string;
}

interface PageContentRow extends RowDataPacket {
  id: number;
  slug: string;
  route: string;
  page_name: string;
  category: "core" | "adult-service" | "kids-service" | "system" | "custom";
  content_json: string;
  is_published: number;
  updated_at: string;
}

export interface CmsStorageStatus {
  storage: "mysql" | "local-json";
  mysqlConfigured: boolean;
  mysqlError?: string;
}

const globalForCms = globalThis as typeof globalThis & {
  __fsBlogsSeeded?: Promise<void>;
  __fsSeoSeeded?: Promise<void>;
  __fsPagesSeeded?: Promise<void>;
};

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function buildTocAndInjectIds(bodyHtml: string): {
  bodyHtml: string;
  toc: BlogTocItem[];
} {
  const toc: BlogTocItem[] = [];
  const usedIds = new Set<string>();

  const updatedHtml = bodyHtml.replace(
    /<(h2|h3)([^>]*)>([\s\S]*?)<\/\1>/gi,
    (full, tag: string, attrs: string, inner: string) => {
      const text = stripHtml(inner);
      if (!text) return full;

      const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);
      let id = idMatch ? idMatch[1] : slugifyText(text) || `section-${toc.length + 1}`;
      while (usedIds.has(id)) {
        id = `${id}-${toc.length + 1}`;
      }
      usedIds.add(id);

      toc.push({ href: `#${id}`, text });

      if (idMatch) {
        return full;
      }
      return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
    }
  );

  return { bodyHtml: updatedHtml, toc };
}

async function seedBlogsIfEmpty(): Promise<void> {
  if (!isDatabaseConfigured()) return;
  if (!globalForCms.__fsBlogsSeeded) {
    globalForCms.__fsBlogsSeeded = (async () => {
      await ensureTables();
      const pool = getPool();
      const [rows] = await pool.query<CountRow[]>("SELECT COUNT(*) AS cnt FROM blogs");
      if ((rows[0]?.cnt || 0) > 0) return;

      for (const post of Object.values(BLOGS_DATA)) {
        const seoDesc = SEO_DATA[post.slug]?.description || "";
        const excerpt = seoDesc || stripHtml(post.bodyHtml).slice(0, 200);
        await pool.execute(
          `INSERT IGNORE INTO blogs
            (slug, title, excerpt, author_name, author_avatar, date_text, datetime_iso, hero_image, hero_alt, body_html, toc_json, is_published)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
          [
            post.slug,
            post.title,
            excerpt,
            post.authorName,
            post.authorAvatar,
            post.dateText,
            post.datetime,
            post.heroImage,
            post.heroAlt,
            post.bodyHtml,
            JSON.stringify(post.toc),
          ]
        );
      }
    })().catch((err) => {
      globalForCms.__fsBlogsSeeded = undefined;
      throw err;
    });
  }
  await globalForCms.__fsBlogsSeeded;
}

async function seedSeoIfEmpty(): Promise<void> {
  if (!isDatabaseConfigured()) return;
  if (!globalForCms.__fsSeoSeeded) {
    globalForCms.__fsSeoSeeded = (async () => {
      await ensureTables();
      const pool = getPool();
      const [rows] = await pool.query<CountRow[]>("SELECT COUNT(*) AS cnt FROM seo_pages");
      if ((rows[0]?.cnt || 0) > 0) return;

      for (const entry of Object.values(SEO_DATA)) {
        await pool.execute(
          `INSERT IGNORE INTO seo_pages
            (slug, route, title, description, canonical, robots, og_title, og_description, og_image, twitter_title, twitter_description, json_ld)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            entry.slug,
            entry.route,
            entry.title || "",
            entry.description || "",
            entry.canonical || "",
            entry.robots || "",
            entry.openGraph["og:title"] || "",
            entry.openGraph["og:description"] || "",
            entry.openGraph["og:image"] || "",
            entry.twitter["twitter:title"] || "",
            entry.twitter["twitter:description"] || "",
            JSON.stringify(entry.jsonLd || [], null, 2),
          ]
        );
      }
    })().catch((err) => {
      globalForCms.__fsSeoSeeded = undefined;
      throw err;
    });
  }
  await globalForCms.__fsSeoSeeded;
}

function mapBlogRow(row: BlogRow): BlogListEntry {
  let toc: BlogTocItem[] = [];
  try {
    toc = JSON.parse(row.toc_json || "[]");
  } catch {
    toc = [];
  }
  let faqs: Array<{ question: string; answerHtml: string }> = [];
  try {
    const parsedFaqs = JSON.parse(row.faqs_json || "[]");
    if (Array.isArray(parsedFaqs)) {
      faqs = parsedFaqs
        .filter((f): f is { question: string; answerHtml: string } => Boolean(f && typeof f === "object"))
        .map((f) => ({
          question: String((f as { question?: string }).question || ""),
          answerHtml: String((f as { answerHtml?: string }).answerHtml || ""),
        }));
    }
  } catch {
    faqs = [];
  }
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    authorName: row.author_name,
    authorAvatar: row.author_avatar,
    dateText: row.date_text,
    datetime: row.datetime_iso,
    heroImage: row.hero_image,
    heroAlt: row.hero_alt,
    bodyHtml: row.body_html,
    toc,
    faqTitle: row.faq_title || "FAQ",
    faqSubtitle: row.faq_subtitle || "",
    faqs,
    isPublished: row.is_published === 1,
    viewCount: Number(row.view_count || 0),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function getStaticBlogList(): BlogListEntry[] {
  return Object.values(BLOGS_DATA).map((b, idx) => ({
    id: idx + 1,
    slug: b.slug,
    title: b.title,
    excerpt: SEO_DATA[b.slug]?.description || stripHtml(b.bodyHtml).slice(0, 200),
    authorName: b.authorName,
    authorAvatar: b.authorAvatar,
    dateText: b.dateText,
    datetime: b.datetime,
    heroImage: b.heroImage,
    heroAlt: b.heroAlt,
    bodyHtml: b.bodyHtml,
    toc: b.toc,
    faqTitle: b.faqTitle || "FAQ",
    faqSubtitle: b.faqSubtitle || "",
    faqs: Array.isArray(b.faqs) ? b.faqs : [],
    isPublished: true,
    viewCount: b.viewCount || 0,
  }));
}

function buildDefaultSeoList(): SeoPageRecord[] {
  return Object.values(SEO_DATA).map((entry, idx) => ({
    id: idx + 1,
    slug: entry.slug,
    route: entry.route,
    title: entry.title || "",
    description: entry.description || "",
    canonical: entry.canonical || "",
    robots: entry.robots || "",
    ogTitle: entry.openGraph["og:title"] || "",
    ogDescription: entry.openGraph["og:description"] || "",
    ogImage: entry.openGraph["og:image"] || "",
    twitterTitle: entry.twitter["twitter:title"] || "",
    twitterDescription: entry.twitter["twitter:description"] || "",
    jsonLd: JSON.stringify(entry.jsonLd || [], null, 2),
  }));
}

function buildDefaultLocalCmsData(): LocalCmsData {
  return {
    blogs: getStaticBlogList(),
    seoPages: buildDefaultSeoList(),
    pages: buildDefaultManagedPages().map((p, idx) => ({
      id: idx + 1,
      ...p,
      isPublished: true,
    })),
    scripts: { headerScripts: "", footerScripts: "" },
    seoFiles: {
      robotsTxt: DEFAULT_ROBOTS_TXT,
      llmsMode: "auto",
      llmsIntro: DEFAULT_LLMS_INTRO,
      llmsCustom: "",
      sitemapExtraUrls: "",
    },
    inquiries: [],
  };
}

export async function getCmsStorageStatus(): Promise<CmsStorageStatus> {
  if (!isDatabaseConfigured()) {
    return { storage: "local-json", mysqlConfigured: false };
  }
  try {
    await ensureTables();
    return { storage: "mysql", mysqlConfigured: true };
  } catch (err) {
    return {
      storage: "local-json",
      mysqlConfigured: true,
      mysqlError: err instanceof Error ? err.message : "Database connection failed",
    };
  }
}

async function runWithCmsStore<T>(
  mysqlFn: () => Promise<T>,
  localFn: (data: LocalCmsData) => Promise<T> | T,
  mutateLocal = false
): Promise<T> {
  if (isDatabaseConfigured()) {
    try {
      return await mysqlFn();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.startsWith("Another ") || msg.includes("already uses the slug")) {
        throw err;
      }
      console.error("[CMS MySQL fallback -> local-json]", err);
    }
  }
  const store = await readLocalCmsStore(buildDefaultLocalCmsData);
  const result = await localFn(store);
  if (mutateLocal) {
    await writeLocalCmsStore(store);
  }
  return result;
}

function sortBlogsDesc(list: BlogListEntry[]): BlogListEntry[] {
  return [...list].sort((a, b) => {
    const dt = (b.datetime || "").localeCompare(a.datetime || "");
    if (dt !== 0) return dt;
    return (b.id || 0) - (a.id || 0);
  });
}

export async function getAllPublishedBlogs(): Promise<BlogListEntry[]> {
  return runWithCmsStore(
    async () => {
      await seedBlogsIfEmpty();
      const pool = getPool();
      const [rows] = await pool.query<BlogRow[]>(
        `SELECT * FROM blogs WHERE is_published = 1 ORDER BY datetime_iso DESC, id DESC`
      );
      return rows.map(mapBlogRow);
    },
    (store) => sortBlogsDesc(store.blogs.filter((b) => b.isPublished))
  );
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostData | null> {
  const published = await getAllPublishedBlogs();
  const found = published.find((b) => b.slug === slug);
  if (!found) {
    return null;
  }

  const recentBlogs: RecentBlogItem[] = published
    .filter((b) => b.slug !== slug)
    .slice(0, 3)
    .map((b) => ({
      title: b.title,
      image: b.heroImage || "/assets/images/blogbanner.webp",
      imageAlt: b.heroAlt || b.title,
      href: `/${b.slug}`,
    }));

  return {
    slug: found.slug,
    title: found.title,
    authorName: found.authorName,
    authorAvatar: found.authorAvatar,
    dateText: found.dateText,
    datetime: found.datetime,
    heroImage: found.heroImage,
    heroAlt: found.heroAlt,
    bodyHtml: found.bodyHtml,
    toc: found.toc,
    recentBlogs,
    viewCount: found.viewCount || 0,
    faqTitle: found.faqTitle || "FAQ",
    faqSubtitle: found.faqSubtitle || "",
    faqs: Array.isArray(found.faqs) ? found.faqs : [],
  };
}

export async function listAllBlogsAdmin(): Promise<BlogListEntry[]> {
  return runWithCmsStore(
    async () => {
      await seedBlogsIfEmpty();
      const pool = getPool();
      const [rows] = await pool.query<BlogRow[]>(
        `SELECT * FROM blogs ORDER BY datetime_iso DESC, id DESC`
      );
      return rows.map(mapBlogRow);
    },
    (store) => sortBlogsDesc(store.blogs)
  );
}

export async function upsertBlog(input: {
  slug: string;
  originalSlug?: string;
  title: string;
  excerpt?: string;
  authorName?: string;
  authorAvatar?: string;
  dateText?: string;
  datetime?: string;
  heroImage?: string;
  heroAlt?: string;
  bodyHtml: string;
  isPublished?: boolean;
  viewCount?: number;
  faqTitle?: string;
  faqSubtitle?: string;
  faqs?: Array<{ question: string; answerHtml: string }>;
}): Promise<BlogListEntry> {
  const cleanSlug = slugifyText(input.slug || input.title);
  if (!cleanSlug) {
    throw new Error("A valid blog slug is required.");
  }
  const cleanTitle = input.title?.trim();
  if (!cleanTitle) {
    throw new Error("Blog title is required.");
  }
  const prevSlug = input.originalSlug ? slugifyText(input.originalSlug) : undefined;

  const { bodyHtml, toc } = buildTocAndInjectIds(input.bodyHtml || "");
  const excerpt =
    input.excerpt?.trim() || stripHtml(bodyHtml).slice(0, 220);
  const now = new Date();
  const datetime = input.datetime?.trim() || now.toISOString().slice(0, 10);
  const dateText =
    input.dateText?.trim() ||
    now.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  const authorName = input.authorName?.trim() || "Foreversmiles";
  const authorAvatar = input.authorAvatar?.trim() || "/assets/images/user.jpg";
  const heroImage = input.heroImage?.trim() || "";
  const heroAlt = input.heroAlt?.trim() || cleanTitle;
  const isPublished = input.isPublished !== false;

  const hasExplicitViewCount =
    typeof input.viewCount === "number" &&
    Number.isFinite(input.viewCount) &&
    input.viewCount >= 0;
  const normalizedViewCount = hasExplicitViewCount
    ? Math.floor(input.viewCount as number)
    : undefined;

  const hasExplicitFaqs = Array.isArray(input.faqs);
  const sanitizedFaqs = hasExplicitFaqs
    ? (input.faqs || [])
        .map((item) => ({
          question: String(item.question || "").trim(),
          answerHtml: String(item.answerHtml || "").trim(),
        }))
        .filter((item) => item.question || item.answerHtml)
    : undefined;
  const faqTitleVal = input.faqTitle !== undefined ? input.faqTitle.trim() || "FAQ" : undefined;
  const faqSubtitleVal = input.faqSubtitle !== undefined ? input.faqSubtitle.trim() : undefined;

  return runWithCmsStore(
    async () => {
      await seedBlogsIfEmpty();
      const pool = getPool();

      if (prevSlug && prevSlug !== cleanSlug) {
        const [conflictRows] = await pool.query<BlogRow[]>(
          `SELECT id FROM blogs WHERE slug = ? LIMIT 1`,
          [cleanSlug]
        );
        if (conflictRows.length > 0) {
          throw new Error(`Another blog post already uses the slug "${cleanSlug}".`);
        }
        await pool.execute(`UPDATE blogs SET slug = ? WHERE slug = ?`, [cleanSlug, prevSlug]);
      }

      const [existingRows] = await pool.query<BlogRow[]>(
        `SELECT faq_title, faq_subtitle, faqs_json, view_count FROM blogs WHERE slug = ? LIMIT 1`,
        [cleanSlug]
      );
      const existingRow = existingRows[0];
      const finalFaqTitle = faqTitleVal ?? existingRow?.faq_title ?? "FAQ";
      const finalFaqSubtitle = faqSubtitleVal ?? existingRow?.faq_subtitle ?? "";
      const finalFaqsJson =
        sanitizedFaqs !== undefined
          ? JSON.stringify(sanitizedFaqs)
          : existingRow?.faqs_json ?? "[]";
      const finalViewCount =
        normalizedViewCount !== undefined
          ? normalizedViewCount
          : Number(existingRow?.view_count || 0);

      await pool.execute<ResultSetHeader>(
        `INSERT INTO blogs
          (slug, title, excerpt, author_name, author_avatar, date_text, datetime_iso, hero_image, hero_alt, body_html, toc_json, faq_title, faq_subtitle, faqs_json, is_published, view_count)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title),
           excerpt = VALUES(excerpt),
           author_name = VALUES(author_name),
           author_avatar = VALUES(author_avatar),
           date_text = VALUES(date_text),
           datetime_iso = VALUES(datetime_iso),
           hero_image = VALUES(hero_image),
           hero_alt = VALUES(hero_alt),
           body_html = VALUES(body_html),
           toc_json = VALUES(toc_json),
           faq_title = VALUES(faq_title),
           faq_subtitle = VALUES(faq_subtitle),
           faqs_json = VALUES(faqs_json),
           is_published = VALUES(is_published),
           view_count = VALUES(view_count)`,
        [
          cleanSlug,
          cleanTitle,
          excerpt,
          authorName,
          authorAvatar,
          dateText,
          datetime,
          heroImage,
          heroAlt,
          bodyHtml,
          JSON.stringify(toc),
          finalFaqTitle,
          finalFaqSubtitle,
          finalFaqsJson,
          isPublished ? 1 : 0,
          finalViewCount,
        ]
      );

      const [rows] = await pool.query<BlogRow[]>(
        `SELECT * FROM blogs WHERE slug = ? LIMIT 1`,
        [cleanSlug]
      );
      return mapBlogRow(rows[0]);
    },
    (store) => {
      if (prevSlug && prevSlug !== cleanSlug && store.blogs.some((b) => b.slug === cleanSlug)) {
        throw new Error(`Another blog post already uses the slug "${cleanSlug}".`);
      }
      const lookupSlug = prevSlug || cleanSlug;
      const existingIdx = store.blogs.findIndex((b) => b.slug === lookupSlug);
      const existingBlog = existingIdx >= 0 ? store.blogs[existingIdx] : undefined;
      const nextId =
        existingBlog?.id ||
        store.blogs.reduce((m, b) => Math.max(m, b.id || 0), 0) + 1;
      const nowIso = new Date().toISOString();
      const entry: BlogListEntry = {
        id: nextId,
        slug: cleanSlug,
        title: cleanTitle,
        excerpt,
        authorName,
        authorAvatar,
        dateText,
        datetime,
        heroImage,
        heroAlt,
        bodyHtml,
        toc,
        faqTitle: faqTitleVal ?? existingBlog?.faqTitle ?? "FAQ",
        faqSubtitle: faqSubtitleVal ?? existingBlog?.faqSubtitle ?? "",
        faqs: sanitizedFaqs ?? existingBlog?.faqs ?? [],
        isPublished,
        viewCount: normalizedViewCount ?? existingBlog?.viewCount ?? 0,
        createdAt: existingBlog?.createdAt || nowIso,
        updatedAt: nowIso,
      };
      if (existingIdx >= 0) {
        store.blogs[existingIdx] = entry;
      } else {
        store.blogs.unshift(entry);
      }
      return entry;
    },
    true
  );
}

export async function incrementBlogViewCount(slug: string): Promise<number | null> {
  const cleanSlug = slug.trim().replace(/^\/+|\/+$/g, "");
  if (!cleanSlug) return null;

  return runWithCmsStore<number | null>(
    async () => {
      await seedBlogsIfEmpty();
      const pool = getPool();
      const [res] = await pool.execute<ResultSetHeader>(
        `UPDATE blogs SET view_count = view_count + 1 WHERE slug = ? AND is_published = 1`,
        [cleanSlug]
      );
      if (res.affectedRows === 0) return null;
      const [rows] = await pool.query<BlogRow[]>(
        `SELECT view_count FROM blogs WHERE slug = ? LIMIT 1`,
        [cleanSlug]
      );
      return Number(rows[0]?.view_count || 0);
    },
    (store) => {
      const target = store.blogs.find((b) => b.slug === cleanSlug && b.isPublished);
      if (!target) return null;
      target.viewCount = (target.viewCount || 0) + 1;
      return target.viewCount;
    },
    true
  );
}

export async function deleteBlogBySlug(slug: string): Promise<void> {
  const cleanSlug = slug.trim().replace(/^\/+/, "");
  if (!cleanSlug) return;
  await runWithCmsStore(
    async () => {
      await ensureTables();
      const pool = getPool();
      await pool.execute(`DELETE FROM blogs WHERE slug = ?`, [cleanSlug]);
    },
    (store) => {
      store.blogs = store.blogs.filter((b) => b.slug !== cleanSlug);
    },
    true
  );
}

function mapSeoRow(row: SeoRow): SeoPageRecord {
  return {
    id: row.id,
    slug: row.slug,
    route: row.route,
    title: row.title,
    description: row.description,
    canonical: row.canonical,
    robots: row.robots,
    ogTitle: row.og_title,
    ogDescription: row.og_description,
    ogImage: row.og_image,
    twitterTitle: row.twitter_title,
    twitterDescription: row.twitter_description,
    jsonLd: row.json_ld,
    updatedAt: row.updated_at,
  };
}

export async function getSeoRecordBySlug(slug: string): Promise<SeoPageRecord | null> {
  const normalizedSlug = slug.trim().replace(/^\/+/, "") || "index";
  return runWithCmsStore(
    async () => {
      await seedSeoIfEmpty();
      const pool = getPool();
      const [rows] = await pool.query<SeoRow[]>(
        `SELECT * FROM seo_pages WHERE slug = ? LIMIT 1`,
        [normalizedSlug]
      );
      return rows[0] ? mapSeoRow(rows[0]) : null;
    },
    (store) => store.seoPages.find((s) => s.slug === normalizedSlug) || null
  );
}

const DEFAULT_OG_IMAGE = "https://foreversmiles.in/assets/images/homeslider/hero-bg.webp";
const DEVANAGARI_REGEX = /[\u0900-\u097F]/;

function toAbsoluteUrl(urlOrPath: string): string {
  const clean = urlOrPath.trim();
  if (!clean) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(clean)) return clean;
  return `${SITE_ORIGIN}${clean.startsWith("/") ? clean : `/${clean}`}`;
}

export async function getPageHtmlLang(slug: string): Promise<"en" | "hi"> {
  const normalized = slug.trim().replace(/^\/+|\/+$/g, "") || "index";
  if (
    normalized ===
    "are-you-troubled-by-the-problem-of-bleeding-and-pain-in-gums-know-the-ways-to-get-rid-of-it-from-the-doctor"
  ) {
    return "hi";
  }
  const [seo, blog] = await Promise.all([
    getSeoRecordBySlug(normalized),
    getBlogPostBySlug(normalized),
  ]);
  const sampleText = `${seo?.title || ""} ${seo?.description || ""} ${blog?.title || ""}`;
  return DEVANAGARI_REGEX.test(sampleText) ? "hi" : "en";
}

export async function getDynamicPageMetadata(slug: string): Promise<Metadata> {
  const [record, blog] = await Promise.all([
    getSeoRecordBySlug(slug),
    getBlogPostBySlug(slug),
  ]);

  if (!record) {
    if (blog) {
      const blogOgImage = toAbsoluteUrl(blog.heroImage || "/assets/images/blogbanner.webp");
      return {
        title: `${blog.title} - Forever Smiles`,
        description: stripHtml(blog.bodyHtml).slice(0, 160),
        alternates: { canonical: `https://foreversmiles.in/${blog.slug}` },
        openGraph: {
          title: blog.title,
          url: `https://foreversmiles.in/${blog.slug}`,
          type: "article",
          images: [{ url: blogOgImage }],
        },
      };
    }
    return { title: "Forever Smiles Dental Clinic" };
  }

  const ogTitle = record.ogTitle || record.title;
  const ogDescription = record.ogDescription || record.description;
  const ogUrl = record.canonical || `https://foreversmiles.in${record.route === "/" ? "/" : record.route}`;
  const fallbackImg = blog?.heroImage || SEO_DATA[slug]?.openGraph?.["og:image"] || DEFAULT_OG_IMAGE;
  const ogImage = toAbsoluteUrl(record.ogImage || fallbackImg);

  return {
    title: record.title || "Forever Smiles Dental Clinic",
    description: record.description || undefined,
    ...(record.canonical ? { alternates: { canonical: record.canonical } } : {}),
    ...(record.robots ? { robots: record.robots } : {}),
    openGraph: {
      title: ogTitle,
      description: ogDescription || undefined,
      url: ogUrl,
      type: blog ? "article" : "website",
      images: [{ url: ogImage }],
    },
    ...(record.twitterTitle || record.twitterDescription
      ? {
          twitter: {
            title: record.twitterTitle || ogTitle,
            description: record.twitterDescription || ogDescription || undefined,
          },
        }
      : {}),
  };
}

function decodeBasicEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function pathnameToSlug(pathname: string): string {
  const cleaned = pathname.trim().replace(/^\/+|\/+$/g, "");
  return cleaned || "index";
}

export async function getPageJsonLd(slug: string): Promise<unknown[]> {
  const normalizedSlug = slug.trim().replace(/^\/+|\/+$/g, "") || "index";
  const [record, allPages, allBlogs] = await Promise.all([
    getSeoRecordBySlug(normalizedSlug),
    listAllPagesAdmin(),
    listAllBlogsAdmin(),
  ]);

  let baseSchemas: unknown[] = [];
  if (record?.jsonLd) {
    try {
      const parsed = JSON.parse(record.jsonLd);
      baseSchemas = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      baseSchemas = [];
    }
  }

  const matchedPage = allPages.find((p) => p.slug === normalizedSlug);
  const matchedBlog = !matchedPage
    ? allBlogs.find((b) => b.slug === normalizedSlug && b.isPublished)
    : undefined;

  let rawFaqs: Array<{ question?: string; answerHtml?: string }> | null = null;
  if (matchedPage && Array.isArray(matchedPage.content?.faqs)) {
    rawFaqs = matchedPage.content.faqs as Array<{ question?: string; answerHtml?: string }>;
  } else if (matchedBlog && Array.isArray(matchedBlog.faqs)) {
    rawFaqs = matchedBlog.faqs;
  }

  let schemas = [...baseSchemas];

  if (matchedBlog) {
    const hasArticleSchema = schemas.some((item) => {
      if (!item || typeof item !== "object") return false;
      const t = (item as { "@type"?: unknown })["@type"];
      const types = Array.isArray(t) ? t : [t];
      return types.some(
        (v) => v === "Article" || v === "BlogPosting" || v === "NewsArticle"
      );
    });

    if (!hasArticleSchema) {
      const rawAuthor = (matchedBlog.authorName || "").trim();
      const authorName =
        !rawAuthor || /^foreversmiles?$/i.test(rawAuthor)
          ? "Dr. Itanshu Goel (BDS, MDS)"
          : rawAuthor;
      const blogUrl = `${SITE_ORIGIN}/${matchedBlog.slug}`;
      const isHindi =
        DEVANAGARI_REGEX.test(`${matchedBlog.title} ${matchedBlog.excerpt || ""}`);

      schemas.push({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: matchedBlog.title,
        description:
          record?.description ||
          matchedBlog.excerpt ||
          stripHtml(matchedBlog.bodyHtml).slice(0, 160),
        image: toAbsoluteUrl(
          matchedBlog.heroImage || "/assets/images/blogbanner.webp"
        ),
        datePublished: matchedBlog.datetime || undefined,
        dateModified:
          matchedBlog.updatedAt || matchedBlog.datetime || undefined,
        inLanguage: isHindi ? "hi" : "en",
        author: {
          "@type": "Person",
          name: authorName,
          url: `${SITE_ORIGIN}/about-us`,
        },
        publisher: {
          "@type": "Organization",
          name: "Forever Smiles Dental Clinic & Implant Centre",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_ORIGIN}/assets/images/logo.png`,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": blogUrl,
        },
      });
    }
  }

  if (rawFaqs === null) {
    return schemas;
  }

  const nonFaqSchemas = schemas.filter((item) => {
    if (!item || typeof item !== "object") return true;
    const t = (item as { "@type"?: unknown })["@type"];
    if (Array.isArray(t)) return !t.includes("FAQPage");
    return t !== "FAQPage";
  });

  const faqEntries = rawFaqs
    .map((f) => ({
      question: decodeBasicEntities(stripHtml(String(f.question || ""))),
      answer: decodeBasicEntities(stripHtml(String(f.answerHtml || ""))),
    }))
    .filter((f) => f.question && f.answer);

  if (faqEntries.length === 0) {
    return nonFaqSchemas;
  }

  const dynamicFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntries.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return [...nonFaqSchemas, dynamicFaqSchema];
}

export async function listAllSeoAdmin(): Promise<SeoPageRecord[]> {
  return runWithCmsStore(
    async () => {
      await seedSeoIfEmpty();
      const pool = getPool();
      const [rows] = await pool.query<SeoRow[]>(
        `SELECT * FROM seo_pages ORDER BY route ASC, slug ASC`
      );
      return rows.map(mapSeoRow);
    },
    (store) =>
      [...store.seoPages].sort(
        (a, b) => a.route.localeCompare(b.route) || a.slug.localeCompare(b.slug)
      )
  );
}

export async function upsertSeoPage(input: {
  slug: string;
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
}): Promise<SeoPageRecord> {
  const slug = input.slug.trim().replace(/^\/+|\/+$/g, "") || "index";
  const prevSlug = input.originalSlug
    ? input.originalSlug.trim().replace(/^\/+|\/+$/g, "") || "index"
    : undefined;
  const rawRoute = input.route?.trim();
  const route =
    rawRoute === "/"
      ? "/"
      : rawRoute
      ? `/${rawRoute.replace(/^\/+|\/+$/g, "")}`
      : slug === "index"
      ? "/"
      : `/${slug}`;
  const normalizedRoute = route === "/" ? "/" : route;

  let jsonLdStr = (input.jsonLd || "[]").trim();
  if (!jsonLdStr) jsonLdStr = "[]";
  JSON.parse(jsonLdStr); // validate JSON

  const recordValues = {
    slug,
    route: normalizedRoute,
    title: input.title?.trim() || "",
    description: input.description?.trim() || "",
    canonical: input.canonical?.trim() || `https://foreversmiles.in${normalizedRoute}`,
    robots: input.robots?.trim() || "",
    ogTitle: input.ogTitle?.trim() || "",
    ogDescription: input.ogDescription?.trim() || "",
    ogImage: input.ogImage?.trim() || "",
    twitterTitle: input.twitterTitle?.trim() || "",
    twitterDescription: input.twitterDescription?.trim() || "",
    jsonLd: jsonLdStr,
  };

  return runWithCmsStore(
    async () => {
      await seedSeoIfEmpty();
      const pool = getPool();

      if (prevSlug && prevSlug !== slug) {
        const [conflictRows] = await pool.query<SeoRow[]>(
          `SELECT id FROM seo_pages WHERE slug = ? LIMIT 1`,
          [slug]
        );
        if (conflictRows.length > 0) {
          throw new Error(`Another SEO entry already uses the slug "${slug}".`);
        }
        await pool.execute(`UPDATE seo_pages SET slug = ? WHERE slug = ?`, [slug, prevSlug]);
      }

      await pool.execute<ResultSetHeader>(
        `INSERT INTO seo_pages
          (slug, route, title, description, canonical, robots, og_title, og_description, og_image, twitter_title, twitter_description, json_ld)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           route = VALUES(route),
           title = VALUES(title),
           description = VALUES(description),
           canonical = VALUES(canonical),
           robots = VALUES(robots),
           og_title = VALUES(og_title),
           og_description = VALUES(og_description),
           og_image = VALUES(og_image),
           twitter_title = VALUES(twitter_title),
           twitter_description = VALUES(twitter_description),
           json_ld = VALUES(json_ld)`,
        [
          recordValues.slug,
          recordValues.route,
          recordValues.title,
          recordValues.description,
          recordValues.canonical,
          recordValues.robots,
          recordValues.ogTitle,
          recordValues.ogDescription,
          recordValues.ogImage,
          recordValues.twitterTitle,
          recordValues.twitterDescription,
          recordValues.jsonLd,
        ]
      );

      const [rows] = await pool.query<SeoRow[]>(
        `SELECT * FROM seo_pages WHERE slug = ? LIMIT 1`,
        [slug]
      );
      return mapSeoRow(rows[0]);
    },
    (store) => {
      if (prevSlug && prevSlug !== slug && store.seoPages.some((s) => s.slug === slug)) {
        throw new Error(`Another SEO entry already uses the slug "${slug}".`);
      }
      const lookupSlug = prevSlug || slug;
      const existingIdx = store.seoPages.findIndex((s) => s.slug === lookupSlug);
      const nextId =
        existingIdx >= 0
          ? store.seoPages[existingIdx].id || existingIdx + 1
          : store.seoPages.reduce((m, s) => Math.max(m, s.id || 0), 0) + 1;
      const entry: SeoPageRecord = {
        id: nextId,
        ...recordValues,
        updatedAt: new Date().toISOString(),
      };
      if (existingIdx >= 0) {
        store.seoPages[existingIdx] = entry;
      } else {
        store.seoPages.push(entry);
      }
      return entry;
    },
    true
  );
}

export async function deleteSeoPageBySlug(slug: string): Promise<void> {
  const normalizedSlug = slug.trim().replace(/^\/+|\/+$/g, "") || "index";
  await runWithCmsStore(
    async () => {
      await ensureTables();
      const pool = getPool();
      await pool.execute(`DELETE FROM seo_pages WHERE slug = ?`, [normalizedSlug]);
    },
    (store) => {
      store.seoPages = store.seoPages.filter((s) => s.slug !== normalizedSlug);
    },
    true
  );
}

export async function getGlobalScripts(): Promise<GlobalScriptsConfig> {
  return runWithCmsStore(
    async () => {
      await ensureTables();
      const pool = getPool();
      const [rows] = await pool.query<SettingRow[]>(
        `SELECT setting_key, setting_value FROM site_settings
         WHERE setting_key IN ('global_header_scripts', 'global_footer_scripts')`
      );
      const map = new Map(rows.map((r) => [r.setting_key, r.setting_value]));
      return {
        headerScripts: map.get("global_header_scripts") || "",
        footerScripts: map.get("global_footer_scripts") || "",
      };
    },
    (store) => store.scripts || { headerScripts: "", footerScripts: "" }
  );
}

export async function saveGlobalScripts(
  config: GlobalScriptsConfig
): Promise<void> {
  await runWithCmsStore(
    async () => {
      await ensureTables();
      const pool = getPool();
      await pool.execute(
        `INSERT INTO site_settings (setting_key, setting_value)
         VALUES ('global_header_scripts', ?), ('global_footer_scripts', ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [config.headerScripts, config.footerScripts]
      );
    },
    (store) => {
      store.scripts = {
        headerScripts: config.headerScripts || "",
        footerScripts: config.footerScripts || "",
      };
    },
    true
  );
}

const KIDS_SERVICE_SLUGS = new Set([
  "preventive-dentistry",
  "fluoride-application",
  "pit-and-fissure-sealants",
  "kids-root-canal-treatment",
  "kids-dental-aligners",
]);

function buildDefaultManagedPages(): Array<{
  slug: string;
  route: string;
  pageName: string;
  category: ManagedPageRecord["category"];
  content: Record<string, unknown>;
}> {
  const core: Array<{
    slug: string;
    route: string;
    pageName: string;
    category: ManagedPageRecord["category"];
    content: Record<string, unknown>;
  }> = [
    { slug: "index", route: "/", pageName: "Home Page", category: "core", content: DEFAULT_HOME_CONTENT as unknown as Record<string, unknown> },
    { slug: "about-us", route: "/about-us", pageName: "About Us", category: "core", content: DEFAULT_ABOUT_CONTENT as unknown as Record<string, unknown> },
    { slug: "our-services", route: "/our-services", pageName: "Our Services", category: "core", content: DEFAULT_OUR_SERVICES_CONTENT as unknown as Record<string, unknown> },
    { slug: "technologies", route: "/technologies", pageName: "Technologies", category: "core", content: DEFAULT_TECHNOLOGIES_CONTENT as unknown as Record<string, unknown> },
    { slug: "contact-us", route: "/contact-us", pageName: "Contact Us", category: "core", content: DEFAULT_CONTACT_CONTENT as unknown as Record<string, unknown> },
    { slug: "gallery", route: "/gallery", pageName: "Gallery", category: "core", content: DEFAULT_GALLERY_CONTENT as unknown as Record<string, unknown> },
    { slug: "testimonial-videos", route: "/testimonial-videos", pageName: "Testimonial Videos", category: "core", content: DEFAULT_TESTIMONIAL_VIDEOS_CONTENT as unknown as Record<string, unknown> },
    { slug: "blog", route: "/blog", pageName: "Blog Index", category: "core", content: DEFAULT_BLOG_INDEX_CONTENT as unknown as Record<string, unknown> },
    { slug: "privacy-policy", route: "/privacy-policy", pageName: "Privacy Policy", category: "core", content: DEFAULT_PRIVACY_CONTENT as unknown as Record<string, unknown> },
    { slug: "thankyou", route: "/thankyou", pageName: "Thank You Page", category: "system", content: DEFAULT_THANKYOU_CONTENT as unknown as Record<string, unknown> },
    { slug: "thank-you", route: "/thank-you", pageName: "Thank You Page (Alias)", category: "system", content: DEFAULT_THANKYOU_CONTENT as unknown as Record<string, unknown> },
  ];

  const services = Object.values(SERVICES_DATA).map((svc) => ({
    slug: svc.slug,
    route: `/${svc.slug}`,
    pageName: svc.hero.title,
    category: (KIDS_SERVICE_SLUGS.has(svc.slug) ? "kids-service" : "adult-service") as ManagedPageRecord["category"],
    content: { type: "service", ...svc } as unknown as Record<string, unknown>,
  }));

  return [...core, ...services];
}

async function seedPagesIfEmpty(): Promise<void> {
  if (!isDatabaseConfigured()) return;
  if (!globalForCms.__fsPagesSeeded) {
    globalForCms.__fsPagesSeeded = (async () => {
      await ensureTables();
      const pool = getPool();
      const [rows] = await pool.query<CountRow[]>("SELECT COUNT(*) AS cnt FROM pages_content");
      if ((rows[0]?.cnt || 0) > 0) return;

      for (const page of buildDefaultManagedPages()) {
        await pool.execute(
          `INSERT IGNORE INTO pages_content
            (slug, route, page_name, category, content_json, is_published)
           VALUES (?, ?, ?, ?, ?, 1)`,
          [
            page.slug,
            page.route,
            page.pageName,
            page.category,
            JSON.stringify(page.content),
          ]
        );
      }
    })().catch((err) => {
      globalForCms.__fsPagesSeeded = undefined;
      throw err;
    });
  }
  await globalForCms.__fsPagesSeeded;
}

function mapPageContentRow(row: PageContentRow): ManagedPageRecord {
  let content: Record<string, unknown> = {};
  try {
    content = JSON.parse(row.content_json || "{}");
  } catch {
    content = {};
  }
  return {
    id: row.id,
    slug: row.slug,
    route: row.route,
    pageName: row.page_name,
    category: row.category,
    content,
    isPublished: row.is_published === 1,
    updatedAt: row.updated_at,
  };
}

export async function getPageContent<T extends object>(
  slug: string,
  fallback: T
): Promise<T> {
  return runWithCmsStore(
    async () => {
      await seedPagesIfEmpty();
      const pool = getPool();
      const [rows] = await pool.query<PageContentRow[]>(
        `SELECT * FROM pages_content WHERE slug = ? LIMIT 1`,
        [slug]
      );
      if (!rows[0]) return fallback;
      const parsed = JSON.parse(rows[0].content_json || "{}") as Partial<T>;
      return { ...fallback, ...parsed };
    },
    (store) => {
      const found = store.pages.find((p) => p.slug === slug);
      if (!found) return fallback;
      return { ...fallback, ...(found.content as Partial<T>) };
    }
  );
}

export async function getServicePageBySlug(slug: string): Promise<ServicePageData | null> {
  const staticSvc = SERVICES_DATA[slug];
  if (!staticSvc) return null;
  return getPageContent<ServicePageData>(slug, staticSvc);
}

export async function getCustomPageBySlug(slug: string): Promise<{
  record: ManagedPageRecord;
  content: CustomPageContent;
} | null> {
  const rec = await runWithCmsStore<ManagedPageRecord | null>(
    async () => {
      await seedPagesIfEmpty();
      const pool = getPool();
      const [rows] = await pool.query<PageContentRow[]>(
        `SELECT * FROM pages_content WHERE slug = ? AND category = 'custom' AND is_published = 1 LIMIT 1`,
        [slug]
      );
      return rows[0] ? mapPageContentRow(rows[0]) : null;
    },
    (store) =>
      store.pages.find(
        (p) => p.slug === slug && p.category === "custom" && p.isPublished
      ) || null
  );
  if (!rec) return null;
  const c = rec.content as unknown as Partial<CustomPageContent>;
  return {
    record: rec,
    content: {
      type: "custom",
      bannerTitle: c.bannerTitle || rec.pageName,
      bannerDescription: c.bannerDescription || "",
      bannerImage: c.bannerImage || "/assets/images/about-page-bg.webp",
      bodyHtml: c.bodyHtml || "",
      faqTitle: c.faqTitle,
      faqSubtitle: c.faqSubtitle,
      faqs: Array.isArray(c.faqs) ? c.faqs : [],
    },
  };
}

export interface PageFaqGroupRecord {
  slug: string;
  route: string;
  pageName: string;
  category: ManagedPageRecord["category"] | "blog";
  sourceType: "page" | "blog";
  faqTitle: string;
  faqSubtitle: string;
  faqs: Array<{ question: string; answerHtml: string }>;
}

export async function listFaqPagesAdmin(): Promise<PageFaqGroupRecord[]> {
  const [pages, blogs] = await Promise.all([listAllPagesAdmin(), listAllBlogsAdmin()]);

  const pageGroups: PageFaqGroupRecord[] = pages
    .filter((p) => p.category !== "system")
    .map((p) => {
      const content = p.content || {};
      const rawFaqs = Array.isArray(content.faqs) ? content.faqs : [];
      const faqs = rawFaqs
        .filter((f): f is { question: string; answerHtml: string } => Boolean(f && typeof f === "object"))
        .map((f) => ({
          question: String((f as { question?: string }).question || ""),
          answerHtml: String((f as { answerHtml?: string }).answerHtml || ""),
        }));
      return {
        slug: p.slug,
        route: p.route,
        pageName: p.pageName,
        category: p.category,
        sourceType: "page",
        faqTitle: String((content as { faqTitle?: string }).faqTitle || "FAQ"),
        faqSubtitle: String((content as { faqSubtitle?: string }).faqSubtitle || ""),
        faqs,
      };
    });

  const blogGroups: PageFaqGroupRecord[] = blogs.map((b) => ({
    slug: b.slug,
    route: `/${b.slug}`,
    pageName: `Blog: ${b.title}`,
    category: "blog",
    sourceType: "blog",
    faqTitle: b.faqTitle || "FAQ",
    faqSubtitle: b.faqSubtitle || "",
    faqs: Array.isArray(b.faqs) ? b.faqs : [],
  }));

  return [...pageGroups, ...blogGroups];
}

export async function updatePageFaqs(input: {
  slug: string;
  sourceType?: "page" | "blog";
  faqTitle?: string;
  faqSubtitle?: string;
  faqs: Array<{ question: string; answerHtml: string }>;
}): Promise<PageFaqGroupRecord> {
  const cleanSlug = input.slug.trim().replace(/^\/+|\/+$/g, "") || "index";
  const sanitizedFaqs = input.faqs
    .map((item) => ({
      question: String(item.question || "").trim(),
      answerHtml: String(item.answerHtml || "").trim(),
    }))
    .filter((item) => item.question || item.answerHtml);

  const [allPages, allBlogs] = await Promise.all([listAllPagesAdmin(), listAllBlogsAdmin()]);
  const targetPage =
    input.sourceType !== "blog" ? allPages.find((p) => p.slug === cleanSlug) : undefined;

  if (targetPage) {
    const nextContent: Record<string, unknown> = {
      ...targetPage.content,
      faqTitle: (input.faqTitle ?? String(targetPage.content.faqTitle || "FAQ")).trim() || "FAQ",
      faqSubtitle: (input.faqSubtitle ?? String(targetPage.content.faqSubtitle || "")).trim(),
      faqs: sanitizedFaqs,
    };

    const saved = await upsertPageContent({
      slug: targetPage.slug,
      route: targetPage.route,
      pageName: targetPage.pageName,
      category: targetPage.category,
      content: nextContent,
      isPublished: targetPage.isPublished,
    });

    return {
      slug: saved.slug,
      route: saved.route,
      pageName: saved.pageName,
      category: saved.category,
      sourceType: "page",
      faqTitle: String(nextContent.faqTitle || "FAQ"),
      faqSubtitle: String(nextContent.faqSubtitle || ""),
      faqs: sanitizedFaqs,
    };
  }

  const targetBlog = allBlogs.find((b) => b.slug === cleanSlug);
  if (!targetBlog) {
    throw new Error(`Page or Blog "${cleanSlug}" was not found.`);
  }

  const updatedBlog = await upsertBlog({
    slug: targetBlog.slug,
    title: targetBlog.title,
    excerpt: targetBlog.excerpt,
    authorName: targetBlog.authorName,
    authorAvatar: targetBlog.authorAvatar,
    dateText: targetBlog.dateText,
    datetime: targetBlog.datetime,
    heroImage: targetBlog.heroImage,
    heroAlt: targetBlog.heroAlt,
    bodyHtml: targetBlog.bodyHtml,
    isPublished: targetBlog.isPublished,
    viewCount: targetBlog.viewCount,
    faqTitle: (input.faqTitle ?? targetBlog.faqTitle ?? "FAQ").trim() || "FAQ",
    faqSubtitle: (input.faqSubtitle ?? targetBlog.faqSubtitle ?? "").trim(),
    faqs: sanitizedFaqs,
  });

  return {
    slug: updatedBlog.slug,
    route: `/${updatedBlog.slug}`,
    pageName: `Blog: ${updatedBlog.title}`,
    category: "blog",
    sourceType: "blog",
    faqTitle: updatedBlog.faqTitle || "FAQ",
    faqSubtitle: updatedBlog.faqSubtitle || "",
    faqs: updatedBlog.faqs || [],
  };
}

export async function listPublishedCustomPages(): Promise<ManagedPageRecord[]> {
  return runWithCmsStore(
    async () => {
      await seedPagesIfEmpty();
      const pool = getPool();
      const [rows] = await pool.query<PageContentRow[]>(
        `SELECT * FROM pages_content WHERE category = 'custom' AND is_published = 1 ORDER BY id DESC`
      );
      return rows.map(mapPageContentRow);
    },
    (store) =>
      store.pages
        .filter((p) => p.category === "custom" && p.isPublished)
        .sort((a, b) => (b.id || 0) - (a.id || 0))
  );
}

const CATEGORY_ORDER: Record<ManagedPageRecord["category"], number> = {
  core: 1,
  "adult-service": 2,
  "kids-service": 3,
  custom: 4,
  system: 5,
};

export async function listAllPagesAdmin(): Promise<ManagedPageRecord[]> {
  return runWithCmsStore(
    async () => {
      await seedPagesIfEmpty();
      const pool = getPool();
      const [rows] = await pool.query<PageContentRow[]>(
        `SELECT * FROM pages_content ORDER BY FIELD(category, 'core', 'adult-service', 'kids-service', 'custom', 'system'), id ASC`
      );
      return rows.map(mapPageContentRow);
    },
    (store) =>
      [...store.pages].sort((a, b) => {
        const diff = (CATEGORY_ORDER[a.category] || 99) - (CATEGORY_ORDER[b.category] || 99);
        if (diff !== 0) return diff;
        return (a.id || 0) - (b.id || 0);
      })
  );
}

export async function upsertPageContent(input: {
  slug: string;
  route?: string;
  pageName: string;
  category?: ManagedPageRecord["category"];
  content: Record<string, unknown>;
  isPublished?: boolean;
}): Promise<ManagedPageRecord> {
  const slug =
    input.slug.trim() === "index"
      ? "index"
      : slugifyText(input.slug.replace(/^\/+/, ""));
  if (!slug) {
    throw new Error("A valid page slug is required.");
  }
  const route = input.route?.trim() || (slug === "index" ? "/" : `/${slug}`);
  const category = input.category || "custom";
  const pageName = input.pageName.trim();
  const isPublished = input.isPublished !== false;

  return runWithCmsStore(
    async () => {
      await seedPagesIfEmpty();
      const pool = getPool();

      await pool.execute<ResultSetHeader>(
        `INSERT INTO pages_content (slug, route, page_name, category, content_json, is_published)
         VALUES (?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           route = VALUES(route),
           page_name = VALUES(page_name),
           category = VALUES(category),
           content_json = VALUES(content_json),
           is_published = VALUES(is_published)`,
        [
          slug,
          route,
          pageName,
          category,
          JSON.stringify(input.content),
          isPublished ? 1 : 0,
        ]
      );

      const [rows] = await pool.query<PageContentRow[]>(
        `SELECT * FROM pages_content WHERE slug = ? LIMIT 1`,
        [slug]
      );
      return mapPageContentRow(rows[0]);
    },
    (store) => {
      const existingIdx = store.pages.findIndex((p) => p.slug === slug);
      const nextId =
        existingIdx >= 0
          ? store.pages[existingIdx].id || existingIdx + 1
          : store.pages.reduce((m, p) => Math.max(m, p.id || 0), 0) + 1;
      const entry: ManagedPageRecord = {
        id: nextId,
        slug,
        route,
        pageName,
        category,
        content: input.content,
        isPublished,
        updatedAt: new Date().toISOString(),
      };
      if (existingIdx >= 0) {
        store.pages[existingIdx] = entry;
      } else {
        store.pages.push(entry);
      }
      return entry;
    },
    true
  );
}

export async function deletePageContentBySlug(slug: string): Promise<void> {
  const cleanSlug = slug.trim().replace(/^\/+/, "");
  if (!cleanSlug) return;
  await runWithCmsStore(
    async () => {
      await ensureTables();
      const pool = getPool();
      await pool.execute(`DELETE FROM pages_content WHERE slug = ? AND category = 'custom'`, [
        cleanSlug,
      ]);
    },
    (store) => {
      store.pages = store.pages.filter(
        (p) => !(p.slug === cleanSlug && p.category === "custom")
      );
    },
    true
  );
}

export interface SeoFilesConfig {
  robotsTxt: string;
  llmsMode: "auto" | "custom";
  llmsIntro: string;
  llmsCustom: string;
  sitemapExtraUrls: string;
}

export const SITE_ORIGIN = "https://foreversmiles.in";

export const DEFAULT_ROBOTS_TXT = [
  "User-agent: *",
  "Allow: /",
  "Disallow: /admin",
  "Disallow: /api/",
  "",
  `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
].join("\n");

export const DEFAULT_LLMS_INTRO = [
  "# Forever Smiles Dental Clinic & Implant Centre",
  "",
  "> Best dental clinic in Mullanpur Dakha, Ludhiana, Punjab, India — led by Dr. Itanshu Goel (BDS, MDS Prosthodontics & Implantology) and Dr. Shifali Goel (BDS, MDS Endodontics, Gold Medalist).",
  "",
  "## Clinic Details",
  "- Address: College Road, Near Pandta Da Dhaba, VPO, Mullanpur Dakha, Punjab - 141101, India",
  "- Phone: +91 9888855333, +91 9996479555",
  "- Email: dritanshu@gmail.com",
  `- Website: ${SITE_ORIGIN}`,
].join("\n");

export async function getSeoFilesConfig(): Promise<SeoFilesConfig> {
  const defaults: SeoFilesConfig = {
    robotsTxt: DEFAULT_ROBOTS_TXT,
    llmsMode: "auto",
    llmsIntro: DEFAULT_LLMS_INTRO,
    llmsCustom: "",
    sitemapExtraUrls: "",
  };

  return runWithCmsStore(
    async () => {
      await ensureTables();
      const pool = getPool();
      const [rows] = await pool.query<SettingRow[]>(
        `SELECT setting_key, setting_value FROM site_settings
         WHERE setting_key IN ('robots_txt', 'llms_mode', 'llms_intro', 'llms_custom', 'sitemap_extra_urls')`
      );
      const map = new Map(rows.map((r) => [r.setting_key, r.setting_value]));
      return {
        robotsTxt: map.get("robots_txt") ?? defaults.robotsTxt,
        llmsMode: map.get("llms_mode") === "custom" ? "custom" : "auto",
        llmsIntro: map.get("llms_intro") ?? defaults.llmsIntro,
        llmsCustom: map.get("llms_custom") ?? defaults.llmsCustom,
        sitemapExtraUrls: map.get("sitemap_extra_urls") ?? defaults.sitemapExtraUrls,
      };
    },
    (store) => store.seoFiles || defaults
  );
}

export async function saveSeoFilesConfig(config: SeoFilesConfig): Promise<void> {
  const normalized: SeoFilesConfig = {
    robotsTxt: config.robotsTxt,
    llmsMode: config.llmsMode === "custom" ? "custom" : "auto",
    llmsIntro: config.llmsIntro,
    llmsCustom: config.llmsCustom,
    sitemapExtraUrls: config.sitemapExtraUrls,
  };
  await runWithCmsStore(
    async () => {
      await ensureTables();
      const pool = getPool();
      await pool.execute(
        `INSERT INTO site_settings (setting_key, setting_value)
         VALUES
           ('robots_txt', ?),
           ('llms_mode', ?),
           ('llms_intro', ?),
           ('llms_custom', ?),
           ('sitemap_extra_urls', ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [
          normalized.robotsTxt,
          normalized.llmsMode,
          normalized.llmsIntro,
          normalized.llmsCustom,
          normalized.sitemapExtraUrls,
        ]
      );
    },
    (store) => {
      store.seoFiles = normalized;
    },
    true
  );
}

export async function getDynamicRobotsTxt(): Promise<string> {
  const cfg = await getSeoFilesConfig();
  return cfg.robotsTxt.trim() ? cfg.robotsTxt : DEFAULT_ROBOTS_TXT;
}

async function getSeoMapSafe(): Promise<Map<string, SeoPageRecord>> {
  const all = await listAllSeoAdmin();
  return new Map(all.map((p) => [p.slug, p]));
}

async function getAllPublishedManagedPagesSafe(): Promise<ManagedPageRecord[]> {
  const all = await listAllPagesAdmin();
  return all.filter((p) => p.isPublished);
}

export async function generateDynamicLlmsTxt(): Promise<string> {
  const [cfg, seoMap, managedPages, blogs] = await Promise.all([
    getSeoFilesConfig(),
    getSeoMapSafe(),
    getAllPublishedManagedPagesSafe(),
    getAllPublishedBlogs(),
  ]);

  if (cfg.llmsMode === "custom" && cfg.llmsCustom.trim()) {
    return cfg.llmsCustom;
  }

  const lines: string[] = [
    (cfg.llmsIntro || DEFAULT_LLMS_INTRO).trim(),
    "",
    "## Core Pages",
  ];

  const corePages = managedPages.filter((p) => p.category === "core");
  for (const p of corePages) {
    const seo = seoMap.get(p.slug);
    const title = seo?.title || p.pageName;
    const desc = seo?.description ? `: ${seo.description}` : "";
    lines.push(`- [${title}](${SITE_ORIGIN}${p.route})${desc}`);
  }

  const adultServices = managedPages.filter((p) => p.category === "adult-service");
  if (adultServices.length > 0) {
    lines.push("", "## Dental Treatments for Adults");
    for (const p of adultServices) {
      const seo = seoMap.get(p.slug);
      const title = seo?.title || p.pageName;
      const desc = seo?.description ? `: ${seo.description}` : "";
      lines.push(`- [${title}](${SITE_ORIGIN}${p.route})${desc}`);
    }
  }

  const kidsServices = managedPages.filter((p) => p.category === "kids-service");
  if (kidsServices.length > 0) {
    lines.push("", "## Pediatric Dental Care (For Kids)");
    for (const p of kidsServices) {
      const seo = seoMap.get(p.slug);
      const title = seo?.title || p.pageName;
      const desc = seo?.description ? `: ${seo.description}` : "";
      lines.push(`- [${title}](${SITE_ORIGIN}${p.route})${desc}`);
    }
  }

  const customPages = managedPages.filter((p) => p.category === "custom");
  if (customPages.length > 0) {
    lines.push("", "## Additional Pages");
    for (const p of customPages) {
      const seo = seoMap.get(p.slug);
      const title = seo?.title || p.pageName;
      const desc = seo?.description ? `: ${seo.description}` : "";
      lines.push(`- [${title}](${SITE_ORIGIN}${p.route})${desc}`);
    }
  }

  if (blogs.length > 0) {
    lines.push("", "## Dental Health Blog Articles");
    for (const b of blogs) {
      const seo = seoMap.get(b.slug);
      const desc = seo?.description || b.excerpt;
      lines.push(`- [${b.title}](${SITE_ORIGIN}/${b.slug})${desc ? `: ${desc}` : ""}`);
    }
  }

  lines.push(
    "",
    "## Sitemaps & Crawler Resources",
    `- XML Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    `- Robots Policy: ${SITE_ORIGIN}/robots.txt`,
    ""
  );

  return lines.join("\n");
}

export interface SitemapItem {
  url: string;
  lastModified: Date;
  changeFrequency: "weekly" | "monthly" | "daily";
  priority: number;
}

export async function getDynamicSitemapEntries(): Promise<SitemapItem[]> {
  const [cfg, seoMap, managedPages, blogs] = await Promise.all([
    getSeoFilesConfig(),
    getSeoMapSafe(),
    getAllPublishedManagedPagesSafe(),
    getAllPublishedBlogs(),
  ]);

  const excludedSlugs = new Set(["thankyou", "thank-you"]);
  const isNoIndex = (slug: string) => {
    const robots = (seoMap.get(slug)?.robots || "").toLowerCase();
    return robots.includes("noindex");
  };

  const urlMap = new Map<string, SitemapItem>();

  for (const p of managedPages) {
    if (excludedSlugs.has(p.slug) || p.category === "system") continue;
    if (isNoIndex(p.slug)) continue;
    const loc = `${SITE_ORIGIN}${p.route === "/" ? "/" : p.route}`;
    urlMap.set(loc, {
      url: loc,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date("2026-09-14"),
      changeFrequency: p.route === "/" ? "weekly" : "monthly",
      priority: p.route === "/" ? 1.0 : p.category === "core" ? 0.8 : 0.75,
    });
  }

  for (const b of blogs) {
    if (isNoIndex(b.slug)) continue;
    const loc = `${SITE_ORIGIN}/${b.slug}`;
    urlMap.set(loc, {
      url: loc,
      lastModified: b.updatedAt
        ? new Date(b.updatedAt)
        : b.datetime
        ? new Date(b.datetime)
        : new Date(),
      changeFrequency: "monthly",
      priority: 0.64,
    });
  }

  for (const rawLine of cfg.sitemapExtraUrls.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const loc = line.startsWith("http")
      ? line
      : `${SITE_ORIGIN}${line.startsWith("/") ? line : `/${line}`}`;
    if (!urlMap.has(loc)) {
      urlMap.set(loc, {
        url: loc,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return Array.from(urlMap.values());
}

export async function seedLiveDatabase(options?: {
  syncAudit?: boolean;
}): Promise<{
  blogs: number;
  seoPages: number;
  pages: number;
  siteSettings: number;
  inquiries: number;
}> {
  await ensureDatabaseIfPossible();
  await ensureTables();
  globalForCms.__fsBlogsSeeded = undefined;
  globalForCms.__fsSeoSeeded = undefined;
  globalForCms.__fsPagesSeeded = undefined;

  await Promise.all([seedBlogsIfEmpty(), seedSeoIfEmpty(), seedPagesIfEmpty()]);

  const pool = getPool();

  // Ensure any newly introduced default SEO entries or managed pages (e.g. /privacy-policy) exist
  for (const entry of Object.values(SEO_DATA)) {
    if (options?.syncAudit) {
      await pool.execute(
        `INSERT INTO seo_pages
          (slug, route, title, description, canonical, robots, og_title, og_description, og_image, twitter_title, twitter_description, json_ld)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           route = VALUES(route),
           title = VALUES(title),
           description = VALUES(description),
           canonical = VALUES(canonical),
           og_title = VALUES(og_title),
           og_description = VALUES(og_description),
           og_image = VALUES(og_image),
           json_ld = VALUES(json_ld)`,
        [
          entry.slug,
          entry.route,
          entry.title || "",
          entry.description || "",
          entry.canonical || "",
          entry.robots || "",
          entry.openGraph["og:title"] || "",
          entry.openGraph["og:description"] || "",
          entry.openGraph["og:image"] || "",
          entry.twitter["twitter:title"] || "",
          entry.twitter["twitter:description"] || "",
          JSON.stringify(entry.jsonLd || [], null, 2),
        ]
      );
    } else {
      await pool.execute(
        `INSERT IGNORE INTO seo_pages
          (slug, route, title, description, canonical, robots, og_title, og_description, og_image, twitter_title, twitter_description, json_ld)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          entry.slug,
          entry.route,
          entry.title || "",
          entry.description || "",
          entry.canonical || "",
          entry.robots || "",
          entry.openGraph["og:title"] || "",
          entry.openGraph["og:description"] || "",
          entry.openGraph["og:image"] || "",
          entry.twitter["twitter:title"] || "",
          entry.twitter["twitter:description"] || "",
          JSON.stringify(entry.jsonLd || [], null, 2),
        ]
      );
    }
  }

  for (const page of buildDefaultManagedPages()) {
    if (options?.syncAudit) {
      await pool.execute(
        `INSERT INTO pages_content
          (slug, route, page_name, category, content_json, is_published)
         VALUES (?, ?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE
           route = VALUES(route),
           page_name = VALUES(page_name),
           category = VALUES(category),
           content_json = VALUES(content_json)`,
        [
          page.slug,
          page.route,
          page.pageName,
          page.category,
          JSON.stringify(page.content),
        ]
      );
    } else {
      await pool.execute(
        `INSERT IGNORE INTO pages_content
          (slug, route, page_name, category, content_json, is_published)
         VALUES (?, ?, ?, ?, ?, 1)`,
        [
          page.slug,
          page.route,
          page.pageName,
          page.category,
          JSON.stringify(page.content),
        ]
      );
    }
  }

  if (options?.syncAudit) {
    for (const post of Object.values(BLOGS_DATA)) {
      const seoDesc = SEO_DATA[post.slug]?.description || "";
      const excerpt = seoDesc || stripHtml(post.bodyHtml).slice(0, 200);
      await pool.execute(
        `INSERT INTO blogs
          (slug, title, excerpt, author_name, author_avatar, date_text, datetime_iso, hero_image, hero_alt, body_html, toc_json, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE
           excerpt = VALUES(excerpt),
           author_name = VALUES(author_name),
           hero_image = VALUES(hero_image),
           body_html = VALUES(body_html)`,
        [
          post.slug,
          post.title,
          excerpt,
          post.authorName,
          post.authorAvatar,
          post.dateText,
          post.datetime,
          post.heroImage,
          post.heroAlt,
          post.bodyHtml,
          JSON.stringify(post.toc),
        ]
      );
    }
  }

  await pool.execute(
    `INSERT IGNORE INTO site_settings (setting_key, setting_value)
     VALUES
       ('robots_txt', ?),
       ('llms_mode', 'auto'),
       ('llms_intro', ?),
       ('llms_custom', ''),
       ('sitemap_extra_urls', ''),
       ('global_header_scripts', ''),
       ('global_footer_scripts', '')`,
    [DEFAULT_ROBOTS_TXT, DEFAULT_LLMS_INTRO]
  );

  const [
    [blogCnt],
    [seoCnt],
    [pageCnt],
    [settingCnt],
    [inqCnt],
  ] = await Promise.all([
    pool.query<CountRow[]>("SELECT COUNT(*) AS cnt FROM blogs"),
    pool.query<CountRow[]>("SELECT COUNT(*) AS cnt FROM seo_pages"),
    pool.query<CountRow[]>("SELECT COUNT(*) AS cnt FROM pages_content"),
    pool.query<CountRow[]>("SELECT COUNT(*) AS cnt FROM site_settings"),
    pool.query<CountRow[]>("SELECT COUNT(*) AS cnt FROM inquiries"),
  ]);

  return {
    blogs: Number(blogCnt[0]?.cnt || 0),
    seoPages: Number(seoCnt[0]?.cnt || 0),
    pages: Number(pageCnt[0]?.cnt || 0),
    siteSettings: Number(settingCnt[0]?.cnt || 0),
    inquiries: Number(inqCnt[0]?.cnt || 0),
  };
}

export { closePool };

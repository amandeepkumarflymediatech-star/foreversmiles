"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AdminPageEditor } from "@/components/AdminPageEditor";
import { AdminPagination } from "@/components/AdminPagination";
import { RichTextEditor } from "@/components/RichTextEditor";
import type {
  BlogListEntry,
  ManagedPageRecord,
  PageFaqGroupRecord,
  SeoFilesConfig,
  SeoPageRecord,
} from "@/lib/cms";
import type { InquiryRow } from "@/lib/db";

type AdminSection =
  | "overview"
  | "pages"
  | "blogs"
  | "faqs"
  | "seo"
  | "seo-files"
  | "scripts"
  | "inquiries";
type PageCategoryFilter = "all" | ManagedPageRecord["category"];

interface BlogFormState {
  slug: string;
  title: string;
  excerpt: string;
  authorName: string;
  dateText: string;
  datetime: string;
  heroImage: string;
  heroAlt: string;
  bodyHtml: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: Array<{ question: string; answerHtml: string }>;
  isPublished: boolean;
  viewCount: number;
  seoTitle: string;
  seoDescription: string;
  seoCanonical: string;
  seoRobots: string;
  seoOgTitle: string;
  seoOgDescription: string;
  seoOgImage: string;
}

const EMPTY_BLOG: BlogFormState = {
  slug: "",
  title: "",
  excerpt: "",
  authorName: "Foreversmiles",
  dateText: "",
  datetime: new Date().toISOString().slice(0, 10),
  heroImage: "",
  heroAlt: "",
  bodyHtml: "<p>Write your dental health article here...</p>",
  faqTitle: "FAQ",
  faqSubtitle: "",
  faqs: [],
  isPublished: true,
  viewCount: 0,
  seoTitle: "",
  seoDescription: "",
  seoCanonical: "",
  seoRobots: "index, follow",
  seoOgTitle: "",
  seoOgDescription: "",
  seoOgImage: "",
};

const EMPTY_SEO: SeoPageRecord = {
  slug: "",
  route: "/",
  title: "",
  description: "",
  canonical: "",
  robots: "index, follow",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  twitterTitle: "",
  twitterDescription: "",
  jsonLd: "[]",
};

function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function AdminDashboardClient({ username }: { username: string }) {
  const router = useRouter();
  const [section, setSection] = useState<AdminSection>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pagesExpanded, setPagesExpanded] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Overview pagination
  const [overviewLeadPage, setOverviewLeadPage] = useState(1);

  // All Pages state + pagination
  const [pages, setPages] = useState<ManagedPageRecord[]>([]);
  const [pageSearch, setPageSearch] = useState("");
  const [pageCategory, setPageCategory] = useState<PageCategoryFilter>("all");
  const [pagesGridPage, setPagesGridPage] = useState(1);
  const [selectedPage, setSelectedPage] = useState<ManagedPageRecord | null>(null);
  const [isNewCustomPage, setIsNewCustomPage] = useState(false);

  // Storage status (mysql vs local-json fallback)
  const [storageStatus, setStorageStatus] = useState<{
    storage: "mysql" | "local-json";
    mysqlConfigured: boolean;
    mysqlError?: string;
  } | null>(null);

  // Blogs state + pagination + editor sub-tabs
  const [blogs, setBlogs] = useState<BlogListEntry[]>([]);
  const [blogSearch, setBlogSearch] = useState("");
  const [blogListPage, setBlogListPage] = useState(1);
  const [blogEditorTab, setBlogEditorTab] = useState<
    "all" | "details" | "content" | "seo" | "faqs"
  >("all");
  const [blogFaqPage, setBlogFaqPage] = useState(1);
  const [isNewBlog, setIsNewBlog] = useState(true);
  const [blogEditorOpen, setBlogEditorOpen] = useState(false);
  const [editingOriginalBlogSlug, setEditingOriginalBlogSlug] = useState<string | null>(null);
  const [confirmDeleteBlogSlug, setConfirmDeleteBlogSlug] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState<BlogFormState>(EMPTY_BLOG);
  const [showBlogPreview, setShowBlogPreview] = useState(false);
  const [savingBlog, setSavingBlog] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // FAQs Manager state + pagination
  const [faqPages, setFaqPages] = useState<PageFaqGroupRecord[]>([]);
  const [faqCategoryFilter, setFaqCategoryFilter] = useState<
    "all" | "core" | "service" | "blog" | "custom"
  >("all");
  const [faqPageSearch, setFaqPageSearch] = useState("");
  const [faqPageListPage, setFaqPageListPage] = useState(1);
  const [activeFaqSlug, setActiveFaqSlug] = useState<string | null>(null);
  const [faqTitleInput, setFaqTitleInput] = useState("FAQ");
  const [faqSubtitleInput, setFaqSubtitleInput] = useState("");
  const [faqItemsDraft, setFaqItemsDraft] = useState<
    Array<{ question: string; answerHtml: string }>
  >([]);
  const [faqItemSearch, setFaqItemSearch] = useState("");
  const [faqItemPage, setFaqItemPage] = useState(1);
  const [savingFaqs, setSavingFaqs] = useState(false);

  // SEO state + pagination + editor sub-tabs
  const [seoPages, setSeoPages] = useState<SeoPageRecord[]>([]);
  const [seoSearch, setSeoSearch] = useState("");
  const [seoListPage, setSeoListPage] = useState(1);
  const [seoEditorTab, setSeoEditorTab] = useState<"meta" | "social" | "jsonld">("meta");
  const [seoForm, setSeoForm] = useState<SeoPageRecord>(EMPTY_SEO);
  const [isNewSeo, setIsNewSeo] = useState(false);
  const [seoEditorOpen, setSeoEditorOpen] = useState(false);
  const [editingOriginalSeoSlug, setEditingOriginalSeoSlug] = useState<string | null>(null);
  const [confirmDeleteSeoSlug, setConfirmDeleteSeoSlug] = useState<string | null>(null);
  const [savingSeo, setSavingSeo] = useState(false);

  // Global Scripts state + sub-tabs
  const [headerScripts, setHeaderScripts] = useState("");
  const [footerScripts, setFooterScripts] = useState("");
  const [scriptTab, setScriptTab] = useState<"header" | "footer">("header");
  const [savingScripts, setSavingScripts] = useState(false);

  // Crawl & AI Files (robots.txt, llms.txt, sitemap.xml) + sub-tabs
  const [seoFiles, setSeoFiles] = useState<SeoFilesConfig>({
    robotsTxt: "",
    llmsMode: "auto",
    llmsIntro: "",
    llmsCustom: "",
    sitemapExtraUrls: "",
  });
  const [seoFilesTab, setSeoFilesTab] = useState<"robots" | "llms" | "sitemap">("robots");
  const [llmsPreview, setLlmsPreview] = useState("");
  const [savingSeoFiles, setSavingSeoFiles] = useState(false);

  // Inquiries state + search + pagination
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [inquirySearch, setInquirySearch] = useState("");
  const [inquiryPage, setInquiryPage] = useState(1);

  const showMessage = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 5000);
  }, []);

  const loadAllData = useCallback(async () => {
    try {
      const [pagesRes, blogsRes, seoRes, faqsRes, scriptsRes, seoFilesRes, inqRes, statusRes] =
        await Promise.all([
          fetch("/api/admin/pages"),
          fetch("/api/admin/blogs"),
          fetch("/api/admin/seo"),
          fetch("/api/admin/faqs"),
          fetch("/api/admin/scripts"),
          fetch("/api/admin/seo-files"),
          fetch("/api/admin/inquiries"),
          fetch("/api/admin/status"),
        ]);

      if (blogsRes.status === 401 || pagesRes.status === 401) {
        router.push("/admin/login");
        return;
      }

      const [
        pagesJson,
        blogsJson,
        seoJson,
        faqsJson,
        scriptsJson,
        seoFilesJson,
        inqJson,
        statusJson,
      ] = await Promise.all([
        pagesRes.json(),
        blogsRes.json(),
        seoRes.json(),
        faqsRes.json(),
        scriptsRes.json(),
        seoFilesRes.json(),
        inqRes.json(),
        statusRes.json().catch(() => ({ success: false })),
      ]);

      if (statusJson?.success) {
        setStorageStatus({
          storage: statusJson.storage,
          mysqlConfigured: Boolean(statusJson.mysqlConfigured),
          mysqlError: statusJson.mysqlError,
        });
      }

      if (pagesJson.success) {
        setPages(pagesJson.pages || []);
      }

      if (blogsJson.success) {
        setBlogs(blogsJson.blogs || []);
      } else if (blogsJson.message) {
        showMessage("error", blogsJson.message);
      }

      if (seoJson.success) {
        const list: SeoPageRecord[] = seoJson.pages || [];
        setSeoPages(list);
      }

      if (faqsJson.success) {
        const faqList: PageFaqGroupRecord[] = faqsJson.faqPages || [];
        setFaqPages(faqList);
      }

      if (scriptsJson.success) {
        setHeaderScripts(scriptsJson.headerScripts || "");
        setFooterScripts(scriptsJson.footerScripts || "");
      }

      if (seoFilesJson.success) {
        if (seoFilesJson.config) setSeoFiles(seoFilesJson.config);
        if (seoFilesJson.llmsPreview) setLlmsPreview(seoFilesJson.llmsPreview);
      }

      if (inqJson.success) {
        setInquiries(inqJson.inquiries || []);
      }
    } catch {
      showMessage("error", "Failed to load admin data.");
    }
  }, [router, showMessage]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigateSection = (next: AdminSection) => {
    setSection(next);
    setSidebarOpen(false);
  };

  const openPageEditor = (page: ManagedPageRecord) => {
    setSection("pages");
    setSelectedPage(page);
    setIsNewCustomPage(false);
    setSidebarOpen(false);
  };

  const startNewCustomPage = () => {
    setSection("pages");
    setIsNewCustomPage(true);
    setSelectedPage({
      slug: "",
      route: "/",
      pageName: "New Page",
      category: "custom",
      isPublished: true,
      content: {
        type: "custom",
        bannerTitle: "New Page Title",
        bannerDescription: "",
        bannerImage: "/assets/images/about-page-bg.webp",
        bodyHtml: "<p>Write your custom page content here...</p>",
        faqs: [],
      },
    });
    setSidebarOpen(false);
  };

  const jumpToSeoSlug = (slug: string) => {
    const match = seoPages.find((s) => s.slug === slug);
    setSection("seo");
    setSeoEditorOpen(true);
    setSeoEditorTab("meta");
    setConfirmDeleteSeoSlug(null);
    if (match) {
      setIsNewSeo(false);
      setEditingOriginalSeoSlug(match.slug);
      setSeoForm(match);
    } else {
      setIsNewSeo(true);
      setEditingOriginalSeoSlug(null);
      setSeoForm({
        ...EMPTY_SEO,
        slug,
        route: slug === "index" ? "/" : `/${slug}`,
        canonical: `https://foreversmiles.in${slug === "index" ? "/" : `/${slug}`}`,
      });
    }
    setSidebarOpen(false);
  };

  const startNewSeo = () => {
    setSection("seo");
    setIsNewSeo(true);
    setSeoEditorOpen(true);
    setEditingOriginalSeoSlug(null);
    setConfirmDeleteSeoSlug(null);
    setSeoEditorTab("meta");
    setSeoForm({ ...EMPTY_SEO, slug: "", route: "/" });
    setSidebarOpen(false);
  };

  const jumpToFaqSlug = (slug: string) => {
    const match = faqPages.find((f) => f.slug === slug);
    setSection("faqs");
    setFaqCategoryFilter("all");
    if (match) {
      selectFaqPage(match);
    } else {
      setActiveFaqSlug(slug);
      setFaqTitleInput("FAQ");
      setFaqSubtitleInput("");
      setFaqItemsDraft([]);
    }
    setSidebarOpen(false);
  };

  const handleSaveManagedPage = async (payload: {
    slug: string;
    route: string;
    pageName: string;
    category: ManagedPageRecord["category"];
    content: Record<string, unknown>;
    isPublished: boolean;
  }) => {
    const res = await fetch("/api/admin/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      showMessage("success", `Saved page "${data.page.pageName}"!`);
      setSelectedPage(data.page);
      setIsNewCustomPage(false);
      await loadAllData();
    } else {
      showMessage("error", data.message || "Failed to save page.");
    }
  };

  const handleDeleteCustomPage = async (slug: string) => {
    if (!window.confirm(`Delete custom page "/${slug}"?`)) return;
    const res = await fetch(`/api/admin/pages?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.success) {
      showMessage("success", "Custom page deleted.");
      setSelectedPage(null);
      await loadAllData();
    } else {
      showMessage("error", data.message || "Failed to delete page.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // Blog handlers
  const selectBlogForEdit = (b: BlogListEntry) => {
    const matchingSeo = seoPages.find((s) => s.slug === b.slug);
    setIsNewBlog(false);
    setBlogEditorOpen(true);
    setEditingOriginalBlogSlug(b.slug);
    setConfirmDeleteBlogSlug(null);
    setBlogEditorTab("all");
    setShowBlogPreview(false);
    setBlogFaqPage(1);
    setBlogForm({
      slug: b.slug,
      title: b.title,
      excerpt: b.excerpt,
      authorName: b.authorName,
      dateText: b.dateText,
      datetime: b.datetime,
      heroImage: b.heroImage,
      heroAlt: b.heroAlt,
      bodyHtml: b.bodyHtml,
      faqTitle: b.faqTitle || "FAQ",
      faqSubtitle: b.faqSubtitle || "",
      faqs: Array.isArray(b.faqs) ? b.faqs : [],
      isPublished: b.isPublished,
      viewCount: b.viewCount || 0,
      seoTitle: matchingSeo?.title || "",
      seoDescription: matchingSeo?.description || "",
      seoCanonical: matchingSeo?.canonical || `https://foreversmiles.in/${b.slug}`,
      seoRobots: matchingSeo?.robots || (b.isPublished ? "index, follow" : "noindex, nofollow"),
      seoOgTitle: matchingSeo?.ogTitle || "",
      seoOgDescription: matchingSeo?.ogDescription || "",
      seoOgImage: matchingSeo?.ogImage || "",
    });
  };

  const startNewBlog = () => {
    setIsNewBlog(true);
    setBlogEditorOpen(true);
    setEditingOriginalBlogSlug(null);
    setConfirmDeleteBlogSlug(null);
    setBlogEditorTab("all");
    setShowBlogPreview(false);
    setBlogFaqPage(1);
    const today = new Date();
    setBlogForm({
      ...EMPTY_BLOG,
      datetime: today.toISOString().slice(0, 10),
      dateText: today.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    });
  };

  const uploadAdminImage = async (
    file: File | undefined,
    folder: "blogs" | "seo",
    onSuccess: (url: string) => void
  ) => {
    if (!file) return;
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.success) {
        onSuccess(data.url);
        showMessage("success", `Image uploaded: ${data.url}`);
      } else {
        showMessage("error", data.message || "Image upload failed.");
      }
    } catch {
      showMessage("error", "Image upload failed.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    await uploadAdminImage(file, "blogs", (url) =>
      setBlogForm((prev) => ({ ...prev, heroImage: url }))
    );
  };

  const saveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetSlug = slugify(blogForm.slug || blogForm.title);
    if (!blogForm.title.trim()) {
      setBlogEditorTab("details");
      showMessage("error", "Please enter a Blog Title before saving.");
      return;
    }
    if (!targetSlug) {
      setBlogEditorTab("details");
      showMessage("error", "Please enter a valid URL Slug.");
      return;
    }
    if (!blogForm.bodyHtml.trim()) {
      setBlogEditorTab("content");
      showMessage("error", "Please enter Article Content (HTML).");
      return;
    }

    setSavingBlog(true);
    try {
      const res = await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: targetSlug,
          originalSlug: !isNewBlog ? editingOriginalBlogSlug || undefined : undefined,
          title: blogForm.title,
          excerpt: blogForm.excerpt,
          authorName: blogForm.authorName,
          dateText: blogForm.dateText,
          datetime: blogForm.datetime,
          heroImage: blogForm.heroImage,
          heroAlt: blogForm.heroAlt,
          bodyHtml: blogForm.bodyHtml,
          faqTitle: blogForm.faqTitle,
          faqSubtitle: blogForm.faqSubtitle,
          faqs: blogForm.faqs,
          isPublished: blogForm.isPublished,
          viewCount: Number(blogForm.viewCount) || 0,
          seo: {
            title: blogForm.seoTitle,
            description: blogForm.seoDescription,
            canonical: blogForm.seoCanonical,
            robots: blogForm.seoRobots,
            ogTitle: blogForm.seoOgTitle,
            ogDescription: blogForm.seoOgDescription,
            ogImage: blogForm.seoOgImage,
          },
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showMessage("success", `Blog "${data.blog.title}" saved!`);
        setIsNewBlog(false);
        setEditingOriginalBlogSlug(data.blog.slug);
        setBlogForm((prev) => ({
          ...prev,
          slug: data.blog.slug,
          viewCount: data.blog.viewCount ?? prev.viewCount,
          faqTitle: data.blog.faqTitle ?? prev.faqTitle,
          faqSubtitle: data.blog.faqSubtitle ?? prev.faqSubtitle,
          faqs: Array.isArray(data.blog.faqs) ? data.blog.faqs : prev.faqs,
          seoTitle: data.seoPage?.title || prev.seoTitle,
          seoDescription: data.seoPage?.description || prev.seoDescription,
          seoCanonical: data.seoPage?.canonical || prev.seoCanonical,
          seoRobots: data.seoPage?.robots || prev.seoRobots,
          seoOgTitle: data.seoPage?.ogTitle || prev.seoOgTitle,
          seoOgDescription: data.seoPage?.ogDescription || prev.seoOgDescription,
          seoOgImage: data.seoPage?.ogImage || prev.seoOgImage,
        }));
        await loadAllData();
      } else {
        showMessage("error", data.message || "Failed to save blog.");
      }
    } catch {
      showMessage("error", "Failed to save blog.");
    } finally {
      setSavingBlog(false);
    }
  };

  const deleteBlog = async (slug: string) => {
    const res = await fetch(`/api/admin/blogs?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.success) {
      showMessage("success", `Blog "${slug}" deleted.`);
      setConfirmDeleteBlogSlug(null);
      if (blogForm.slug === slug || editingOriginalBlogSlug === slug) {
        setBlogEditorOpen(false);
        setIsNewBlog(true);
        setEditingOriginalBlogSlug(null);
        setBlogForm(EMPTY_BLOG);
      }
      await loadAllData();
    } else {
      showMessage("error", data.message || "Failed to delete blog.");
    }
  };

  // SEO handlers
  const saveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedSlug = seoForm.slug.trim().replace(/^\/+|\/+$/g, "");
    const cleanedRoute = seoForm.route.trim();
    if (!cleanedSlug && !cleanedRoute) {
      setSeoEditorTab("meta");
      showMessage("error", "Please enter a Slug Key or Route Path.");
      return;
    }

    const jsonLdTrimmed = (seoForm.jsonLd || "[]").trim() || "[]";
    try {
      JSON.parse(jsonLdTrimmed);
    } catch {
      setSeoEditorTab("jsonld");
      showMessage("error", "JSON-LD Schema must be valid JSON syntax.");
      return;
    }

    setSavingSeo(true);
    try {
      const res = await fetch("/api/admin/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...seoForm,
          jsonLd: jsonLdTrimmed,
          originalSlug: !isNewSeo ? editingOriginalSeoSlug || undefined : undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showMessage("success", `SEO data applied & saved for ${data.page.route}`);
        setIsNewSeo(false);
        setEditingOriginalSeoSlug(data.page.slug);
        setSeoForm(data.page);
        setConfirmDeleteSeoSlug(null);
        await loadAllData();
      } else {
        showMessage("error", data.message || "Failed to save SEO data.");
      }
    } catch {
      showMessage("error", "Failed to save SEO data.");
    } finally {
      setSavingSeo(false);
    }
  };

  const deleteSeo = async (slug: string) => {
    const res = await fetch(`/api/admin/seo?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.success) {
      showMessage("success", `SEO record "${slug}" deleted.`);
      setConfirmDeleteSeoSlug(null);
      setIsNewSeo(false);
      setSeoEditorOpen(false);
      setEditingOriginalSeoSlug(null);
      setSeoForm(EMPTY_SEO);
      await loadAllData();
    } else {
      showMessage("error", data.message || "Failed to delete SEO record.");
    }
  };

  // FAQs Manager handlers
  const selectFaqPage = (page: PageFaqGroupRecord) => {
    setActiveFaqSlug(page.slug);
    setFaqTitleInput(page.faqTitle || "FAQ");
    setFaqSubtitleInput(page.faqSubtitle || "");
    setFaqItemsDraft(page.faqs || []);
    setFaqItemPage(1);
    setFaqItemSearch("");
  };

  const saveFaqsForActivePage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!activeFaqSlug) return;
    setSavingFaqs(true);
    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: activeFaqSlug,
          sourceType: activeFaqGroup?.sourceType,
          faqTitle: faqTitleInput,
          faqSubtitle: faqSubtitleInput,
          faqs: faqItemsDraft,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showMessage("success", `Saved ${data.faqPage.faqs.length} FAQs for ${data.faqPage.pageName}!`);
        setFaqItemsDraft(data.faqPage.faqs);
        setFaqTitleInput(data.faqPage.faqTitle);
        setFaqSubtitleInput(data.faqPage.faqSubtitle);
        await loadAllData();
      } else {
        showMessage("error", data.message || "Failed to save FAQs.");
      }
    } catch {
      showMessage("error", "Failed to save FAQs.");
    } finally {
      setSavingFaqs(false);
    }
  };

  const moveFaqItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= faqItemsDraft.length) return;
    setFaqItemsDraft((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  // Global Scripts handlers
  const saveScripts = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingScripts(true);
    try {
      const res = await fetch("/api/admin/scripts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ headerScripts, footerScripts }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showMessage("success", "Global header and footer scripts saved!");
      } else {
        showMessage("error", data.message || "Failed to save scripts.");
      }
    } catch {
      showMessage("error", "Failed to save scripts.");
    } finally {
      setSavingScripts(false);
    }
  };

  const saveSeoFiles = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSeoFiles(true);
    try {
      const res = await fetch("/api/admin/seo-files", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(seoFiles),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (data.llmsPreview) setLlmsPreview(data.llmsPreview);
        showMessage("success", "robots.txt, llms.txt & sitemap settings saved!");
      } else {
        showMessage("error", data.message || "Failed to save crawl & AI files.");
      }
    } catch {
      showMessage("error", "Failed to save crawl & AI files.");
    } finally {
      setSavingSeoFiles(false);
    }
  };

  // Filtered & Paginated slices
  const filteredPages = pages.filter((p) => {
    const matchesCat = pageCategory === "all" || p.category === pageCategory;
    const q = pageSearch.toLowerCase();
    return (
      matchesCat &&
      (p.pageName.toLowerCase().includes(q) ||
        p.route.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q))
    );
  });
  const PAGES_GRID_SIZE = 6;
  const safePagesGridPage = Math.min(
    pagesGridPage,
    Math.max(1, Math.ceil(filteredPages.length / PAGES_GRID_SIZE))
  );
  const pagedPages = filteredPages.slice(
    (safePagesGridPage - 1) * PAGES_GRID_SIZE,
    safePagesGridPage * PAGES_GRID_SIZE
  );

  const filteredBlogs = blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
      b.slug.toLowerCase().includes(blogSearch.toLowerCase())
  );
  const BLOG_LIST_SIZE = 6;
  const safeBlogListPage = Math.min(
    blogListPage,
    Math.max(1, Math.ceil(filteredBlogs.length / BLOG_LIST_SIZE))
  );
  const pagedBlogs = filteredBlogs.slice(
    (safeBlogListPage - 1) * BLOG_LIST_SIZE,
    safeBlogListPage * BLOG_LIST_SIZE
  );

  const filteredSeo = seoPages.filter(
    (s) =>
      s.route.toLowerCase().includes(seoSearch.toLowerCase()) ||
      s.slug.toLowerCase().includes(seoSearch.toLowerCase()) ||
      s.title.toLowerCase().includes(seoSearch.toLowerCase())
  );
  const SEO_LIST_SIZE = 8;
  const safeSeoListPage = Math.min(
    seoListPage,
    Math.max(1, Math.ceil(filteredSeo.length / SEO_LIST_SIZE))
  );
  const pagedSeo = filteredSeo.slice(
    (safeSeoListPage - 1) * SEO_LIST_SIZE,
    safeSeoListPage * SEO_LIST_SIZE
  );

  const filteredInquiries = inquiries.filter((inq) => {
    const q = inquirySearch.toLowerCase();
    return (
      inq.name.toLowerCase().includes(q) ||
      inq.email.toLowerCase().includes(q) ||
      inq.phone.toLowerCase().includes(q) ||
      inq.treatment.toLowerCase().includes(q) ||
      inq.source.toLowerCase().includes(q)
    );
  });
  const INQUIRY_PAGE_SIZE = 8;
  const safeInquiryPage = Math.min(
    inquiryPage,
    Math.max(1, Math.ceil(filteredInquiries.length / INQUIRY_PAGE_SIZE))
  );
  const pagedInquiries = filteredInquiries.slice(
    (safeInquiryPage - 1) * INQUIRY_PAGE_SIZE,
    safeInquiryPage * INQUIRY_PAGE_SIZE
  );

  const OVERVIEW_LEADS_SIZE = 4;
  const safeOverviewLeadPage = Math.min(
    overviewLeadPage,
    Math.max(1, Math.ceil(inquiries.length / OVERVIEW_LEADS_SIZE))
  );
  const pagedOverviewLeads = inquiries.slice(
    (safeOverviewLeadPage - 1) * OVERVIEW_LEADS_SIZE,
    safeOverviewLeadPage * OVERVIEW_LEADS_SIZE
  );

  const totalFaqCount = faqPages.reduce((sum, p) => sum + p.faqs.length, 0);
  const activeFaqGroup = faqPages.find((p) => p.slug === activeFaqSlug) || null;
  const filteredFaqPages = faqPages.filter((p) => {
    const catMatch =
      faqCategoryFilter === "all" ||
      (faqCategoryFilter === "core" && p.category === "core") ||
      (faqCategoryFilter === "service" &&
        (p.category === "adult-service" || p.category === "kids-service")) ||
      (faqCategoryFilter === "blog" && p.category === "blog") ||
      (faqCategoryFilter === "custom" && p.category === "custom");
    if (!catMatch) return false;
    return (
      p.pageName.toLowerCase().includes(faqPageSearch.toLowerCase()) ||
      p.route.toLowerCase().includes(faqPageSearch.toLowerCase())
    );
  });
  const FAQ_PAGES_LIST_SIZE = 6;
  const safeFaqPageListPage = Math.min(
    faqPageListPage,
    Math.max(1, Math.ceil(filteredFaqPages.length / FAQ_PAGES_LIST_SIZE))
  );
  const pagedFaqPages = filteredFaqPages.slice(
    (safeFaqPageListPage - 1) * FAQ_PAGES_LIST_SIZE,
    safeFaqPageListPage * FAQ_PAGES_LIST_SIZE
  );

  const indexedFaqItems = faqItemsDraft.map((item, idx) => ({ ...item, idx })).filter((item) => {
    const q = faqItemSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answerHtml.toLowerCase().includes(q)
    );
  });
  const FAQ_ITEMS_SIZE = 3;
  const safeFaqItemPage = Math.min(
    faqItemPage,
    Math.max(1, Math.ceil(indexedFaqItems.length / FAQ_ITEMS_SIZE))
  );
  const pagedFaqItems = indexedFaqItems.slice(
    (safeFaqItemPage - 1) * FAQ_ITEMS_SIZE,
    safeFaqItemPage * FAQ_ITEMS_SIZE
  );

  const sectionTitles: Record<AdminSection, string> = {
    overview: "Dashboard Overview",
    pages: selectedPage ? `Edit Page: ${selectedPage.pageName}` : "All Pages Directory",
    blogs: blogEditorOpen
      ? isNewBlog
        ? "Create New Blog Post"
        : `Edit Blog: /${blogForm.slug}`
      : "All Blogs Directory",
    faqs: activeFaqSlug
      ? `FAQs: ${activeFaqGroup?.pageName || activeFaqSlug}`
      : "FAQs Directory",
    seo: seoEditorOpen
      ? isNewSeo
        ? "Create New SEO Entry"
        : `Edit SEO: ${seoForm.route}`
      : "SEO Metadata Directory",
    "seo-files": "Sitemap, Robots & LLMs.txt",
    scripts: "Global Header & Footer Scripts",
    inquiries: "Bookings & Inquiries",
  };

  const corePagesQuick = pages.filter((p) => p.category === "core");

  return (
    <div className="fs-admin-layout">
      <div
        className={`fs-admin-sidebar-backdrop${sidebarOpen ? " open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`fs-admin-sidebar${sidebarOpen ? " open" : ""}`}>
        <div className="fs-admin-sidebar-head">
          <div className="fs-admin-sidebar-brand">
            <span className="fs-admin-badge">Forever Smiles</span>
            <h1>CMS Admin</h1>
          </div>
          <button
            type="button"
            className="fs-admin-sidebar-close"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <i className="fas fa-times" />
          </button>
        </div>

        <nav className="fs-admin-sidebar-nav" aria-label="Admin Navigation">
          <div className="fs-admin-nav-group-label">Main</div>

          <button
            type="button"
            className={`fs-admin-nav-btn${section === "overview" ? " active" : ""}`}
            onClick={() => navigateSection("overview")}
          >
            <span className="fs-admin-nav-btn-left">
              <i className="fas fa-chart-pie" />
              <span>Overview</span>
            </span>
          </button>

          <button
            type="button"
            className={`fs-admin-nav-btn${section === "pages" && !selectedPage ? " active" : ""}`}
            onClick={() => {
              setSelectedPage(null);
              setIsNewCustomPage(false);
              navigateSection("pages");
            }}
          >
            <span className="fs-admin-nav-btn-left">
              <i className="fas fa-layer-group" />
              <span>All Pages</span>
            </span>
            <span className="fs-admin-nav-count">{pages.length}</span>
          </button>

          {corePagesQuick.length > 0 && (
            <>
              <button
                type="button"
                className="fs-admin-nav-btn"
                style={{ paddingTop: "5px", paddingBottom: "5px", fontSize: "12.5px", opacity: 0.85 }}
                onClick={() => setPagesExpanded((p) => !p)}
              >
                <span className="fs-admin-nav-btn-left">
                  <i
                    className={`fas fa-chevron-${pagesExpanded ? "down" : "right"}`}
                    style={{ fontSize: "10px" }}
                  />
                  <span>Quick Page Links</span>
                </span>
              </button>
              {pagesExpanded && (
                <div className="fs-admin-sidebar-subpages">
                  {corePagesQuick.slice(0, 6).map((p) => (
                    <button
                      key={p.slug}
                      type="button"
                      className={`fs-admin-subpage-link${
                        section === "pages" && selectedPage?.slug === p.slug ? " active" : ""
                      }`}
                      onClick={() => openPageEditor(p)}
                    >
                      {p.pageName}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="fs-admin-subpage-link"
                    style={{ color: "#c7e738" }}
                    onClick={() => {
                      setSelectedPage(null);
                      setPageCategory("all");
                      setPagesGridPage(1);
                      navigateSection("pages");
                    }}
                  >
                    View All {pages.length} Pages →
                  </button>
                </div>
              )}
            </>
          )}

          <div className="fs-admin-nav-group-label">Content &amp; Growth</div>

          <button
            type="button"
            className={`fs-admin-nav-btn${section === "blogs" ? " active" : ""}`}
            onClick={() => {
              setBlogEditorOpen(false);
              navigateSection("blogs");
            }}
          >
            <span className="fs-admin-nav-btn-left">
              <i className="fas fa-pen-nib" />
              <span>Blogs</span>
            </span>
            <span className="fs-admin-nav-count">{blogs.length}</span>
          </button>

          <button
            type="button"
            className={`fs-admin-nav-btn${section === "faqs" ? " active" : ""}`}
            onClick={() => {
              setActiveFaqSlug(null);
              navigateSection("faqs");
            }}
          >
            <span className="fs-admin-nav-btn-left">
              <i className="fas fa-question-circle" />
              <span>FAQs Manager</span>
            </span>
            <span className="fs-admin-nav-count">{totalFaqCount}</span>
          </button>

          <button
            type="button"
            className={`fs-admin-nav-btn${section === "seo" ? " active" : ""}`}
            onClick={() => {
              setSeoEditorOpen(false);
              navigateSection("seo");
            }}
          >
            <span className="fs-admin-nav-btn-left">
              <i className="fas fa-search" />
              <span>SEO Manager</span>
            </span>
            <span className="fs-admin-nav-count">{seoPages.length}</span>
          </button>

          <button
            type="button"
            className={`fs-admin-nav-btn${section === "seo-files" ? " active" : ""}`}
            onClick={() => navigateSection("seo-files")}
          >
            <span className="fs-admin-nav-btn-left">
              <i className="fas fa-robot" />
              <span>Sitemap / Robots / LLMs</span>
            </span>
          </button>

          <button
            type="button"
            className={`fs-admin-nav-btn${section === "scripts" ? " active" : ""}`}
            onClick={() => navigateSection("scripts")}
          >
            <span className="fs-admin-nav-btn-left">
              <i className="fas fa-code" />
              <span>Global Scripts</span>
            </span>
          </button>

          <div className="fs-admin-nav-group-label">Patients</div>

          <button
            type="button"
            className={`fs-admin-nav-btn${section === "inquiries" ? " active" : ""}`}
            onClick={() => navigateSection("inquiries")}
          >
            <span className="fs-admin-nav-btn-left">
              <i className="fas fa-calendar-check" />
              <span>Bookings &amp; Leads</span>
            </span>
            <span className="fs-admin-nav-count">{inquiries.length}</span>
          </button>
        </nav>

        <div className="fs-admin-sidebar-foot">
          <div style={{ fontSize: "12.5px", color: "#b6cfc8" }}>
            Signed in as <strong style={{ color: "#fff" }}>{username}</strong>
          </div>
          <button
            type="button"
            className="fs-admin-btn fs-admin-btn-primary"
            style={{ width: "100%" }}
            onClick={handleLogout}
          >
            <i className="fas fa-sign-out-alt" /> Logout
          </button>
        </div>
      </aside>

      <div className="fs-admin-main">
        <header className="fs-admin-header">
          <div className="fs-admin-header-left">
            <button
              type="button"
              className="fs-admin-burger"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              <i className="fas fa-bars" />
            </button>
            <h2 className="fs-admin-header-title">{sectionTitles[section]}</h2>
          </div>

          <div className="fs-admin-header-actions">
            {storageStatus && (
              <span
                className="fs-admin-badge"
                title={
                  storageStatus.storage === "mysql"
                    ? "Connected to MySQL database"
                    : storageStatus.mysqlError
                    ? `Using site-data/cms-store.json (MySQL error: ${storageStatus.mysqlError})`
                    : "Using local JSON store (site-data/cms-store.json)"
                }
                style={{
                  background: storageStatus.storage === "mysql" ? "#e4f6ed" : "#eef3f1",
                  color: storageStatus.storage === "mysql" ? "#11663c" : "#003A30",
                  padding: "6px 10px",
                }}
              >
                {storageStatus.storage === "mysql" ? "MySQL DB" : "Local JSON"}
              </span>
            )}
            <button
              type="button"
              className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
              onClick={() => {
                startNewBlog();
                navigateSection("blogs");
              }}
            >
              <i className="fas fa-plus" /> <span className="fs-admin-hide-mobile">New Blog</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
            >
              <i className="fas fa-external-link-alt" />{" "}
              <span className="fs-admin-hide-mobile">Live Site</span>
            </Link>
          </div>
        </header>

        <div className="fs-admin-content">
          {toast && <div className={`fs-admin-toast ${toast.type}`}>{toast.text}</div>}

          {/* === OVERVIEW === */}
          {section === "overview" && (
            <>
              <div className="fs-admin-kpi-grid">
                <div className="fs-admin-kpi-card">
                  <div>
                    <div className="fs-admin-kpi-label">Managed Pages</div>
                    <div className="fs-admin-kpi-value">{pages.length}</div>
                  </div>
                  <div className="fs-admin-kpi-icon">
                    <i className="fas fa-layer-group" />
                  </div>
                </div>

                <div className="fs-admin-kpi-card">
                  <div>
                    <div className="fs-admin-kpi-label">Blog Articles</div>
                    <div className="fs-admin-kpi-value">{blogs.length}</div>
                    <div style={{ fontSize: "12px", color: "#557069", marginTop: "2px" }}>
                      {blogs.reduce((sum, b) => sum + (b.viewCount || 0), 0).toLocaleString()} total views
                    </div>
                  </div>
                  <div className="fs-admin-kpi-icon">
                    <i className="fas fa-pen-nib" />
                  </div>
                </div>

                <div className="fs-admin-kpi-card">
                  <div>
                    <div className="fs-admin-kpi-label">SEO Profiles</div>
                    <div className="fs-admin-kpi-value">{seoPages.length}</div>
                  </div>
                  <div className="fs-admin-kpi-icon">
                    <i className="fas fa-search" />
                  </div>
                </div>

                <div className="fs-admin-kpi-card">
                  <div>
                    <div className="fs-admin-kpi-label">Patient Leads</div>
                    <div className="fs-admin-kpi-value">{inquiries.length}</div>
                  </div>
                  <div className="fs-admin-kpi-icon">
                    <i className="fas fa-calendar-check" />
                  </div>
                </div>
              </div>

              <div className="fs-admin-grid-2" style={{ marginBottom: "18px" }}>
                <div className="fs-admin-panel">
                  <h3 style={{ fontSize: "17px", color: "#003A30", marginBottom: "12px" }}>
                    Quick Actions
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-primary"
                      onClick={() => {
                        setSelectedPage(null);
                        navigateSection("pages");
                      }}
                    >
                      <i className="fas fa-layer-group" /> Browse All Pages
                    </button>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-dark"
                      onClick={startNewCustomPage}
                    >
                      <i className="fas fa-file-medical" /> Create Custom Page
                    </button>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-outline"
                      onClick={() => {
                        startNewBlog();
                        navigateSection("blogs");
                      }}
                    >
                      <i className="fas fa-plus" /> Write Blog Post
                    </button>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-outline"
                      onClick={() => navigateSection("seo-files")}
                    >
                      <i className="fas fa-robot" /> Sitemap / Robots / LLMs
                    </button>
                  </div>
                </div>

                <div className="fs-admin-panel">
                  <h3 style={{ fontSize: "17px", color: "#003A30", marginBottom: "10px" }}>
                    Global Tracking &amp; Discovery
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "#557069", marginBottom: "8px" }}>
                    <strong>Header Scripts (&lt;head&gt;):</strong>{" "}
                    {headerScripts.trim() ? `${headerScripts.length} chars active` : "None configured"}
                  </p>
                  <p style={{ fontSize: "13.5px", color: "#557069", marginBottom: "12px" }}>
                    <strong>Footer Scripts (before &lt;/body&gt;):</strong>{" "}
                    {footerScripts.trim() ? `${footerScripts.length} chars active` : "None configured"}
                  </p>
                  <button
                    type="button"
                    className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                    onClick={() => navigateSection("scripts")}
                  >
                    Manage Scripts
                  </button>
                </div>
              </div>

              <div className="fs-admin-panel">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "10px",
                  }}
                >
                  <h3 style={{ fontSize: "17px", color: "#003A30" }}>Recent Leads</h3>
                  <button
                    type="button"
                    className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                    onClick={() => navigateSection("inquiries")}
                  >
                    View All
                  </button>
                </div>
                {pagedOverviewLeads.length === 0 ? (
                  <p style={{ color: "#557069", fontSize: "13.5px" }}>
                    No bookings or contact leads yet.
                  </p>
                ) : (
                  <>
                    <div className="fs-admin-grid-2">
                      {pagedOverviewLeads.map((inq) => (
                        <div key={inq.id} className="fs-admin-subcard" style={{ marginBottom: 0 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                            <strong>{inq.name}</strong>
                            <span style={{ fontSize: "11.5px", color: "#557069" }}>{inq.source}</span>
                          </div>
                          <div style={{ fontSize: "13px", color: "#2d4841" }}>
                            {inq.email} · {inq.phone}
                          </div>
                        </div>
                      ))}
                    </div>
                    <AdminPagination
                      currentPage={safeOverviewLeadPage}
                      totalItems={inquiries.length}
                      pageSize={OVERVIEW_LEADS_SIZE}
                      onPageChange={setOverviewLeadPage}
                    />
                  </>
                )}
              </div>
            </>
          )}

          {/* === ALL PAGES === */}
          {section === "pages" && (
            <>
              {!selectedPage ? (
                <section className="fs-admin-panel">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "14px",
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: "19px", color: "#003A30" }}>
                        All Website Pages ({filteredPages.length})
                      </h3>
                      <p style={{ fontSize: "13px", color: "#557069" }}>
                        Edit any core page, service page, thank-you page, or create a custom page.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-primary"
                      onClick={startNewCustomPage}
                    >
                      <i className="fas fa-plus" /> New Custom Page
                    </button>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                    }}
                  >
                    <div className="fs-admin-pills">
                      {(
                        [
                          { id: "all", label: "All" },
                          { id: "core", label: "Core Pages" },
                          { id: "adult-service", label: "Adult Services" },
                          { id: "kids-service", label: "Kids Services" },
                          { id: "custom", label: "Custom" },
                          { id: "system", label: "System" },
                        ] as const
                      ).map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          className={`fs-admin-pill${pageCategory === cat.id ? " active" : ""}`}
                          onClick={() => {
                            setPageCategory(cat.id);
                            setPagesGridPage(1);
                          }}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    <input
                      type="search"
                      className="fs-admin-input"
                      style={{ maxWidth: "280px" }}
                      placeholder="Search pages..."
                      value={pageSearch}
                      onChange={(e) => {
                        setPageSearch(e.target.value);
                        setPagesGridPage(1);
                      }}
                    />
                  </div>

                  <div className="fs-admin-pages-grid">
                    {pagedPages.map((p) => (
                      <article key={p.slug} className="fs-admin-page-card">
                        <div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "8px",
                              marginBottom: "8px",
                            }}
                          >
                            <span className="fs-admin-badge">{p.category}</span>
                            <span style={{ fontSize: "12px", color: "#557069" }}>
                              {p.isPublished ? "Published" : "Draft"}
                            </span>
                          </div>
                          <h4 style={{ fontSize: "16px", color: "#003A30", marginBottom: "4px" }}>
                            {p.pageName}
                          </h4>
                          <div style={{ fontSize: "12.5px", color: "#557069" }}>
                            <code>{p.route}</code>
                          </div>
                        </div>

                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          <button
                            type="button"
                            className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                            onClick={() => openPageEditor(p)}
                          >
                            <i className="fas fa-edit" /> Edit Content
                          </button>
                          <button
                            type="button"
                            className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                            onClick={() => jumpToSeoSlug(p.slug)}
                          >
                            <i className="fas fa-search" /> SEO
                          </button>
                          {p.category !== "system" && (
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                              onClick={() => jumpToFaqSlug(p.slug)}
                            >
                              <i className="fas fa-question-circle" /> FAQs
                            </button>
                          )}
                          <Link
                            href={p.route}
                            target="_blank"
                            className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                          >
                            <i className="fas fa-eye" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>

                  <AdminPagination
                    currentPage={safePagesGridPage}
                    totalItems={filteredPages.length}
                    pageSize={PAGES_GRID_SIZE}
                    onPageChange={setPagesGridPage}
                  />
                </section>
              ) : (
                <AdminPageEditor
                  key={selectedPage.slug || "new-custom"}
                  page={selectedPage}
                  isNewCustom={isNewCustomPage}
                  onSave={handleSaveManagedPage}
                  onDeleteCustom={handleDeleteCustomPage}
                  onOpenSeo={jumpToSeoSlug}
                  onBackMobile={() => {
                    setSelectedPage(null);
                    setIsNewCustomPage(false);
                  }}
                  onNotify={showMessage}
                />
              )}
            </>
          )}

          {/* === BLOGS === */}
          {section === "blogs" && (
            <>
              {!blogEditorOpen ? (
                <section className="fs-admin-panel">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "14px",
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: "20px", color: "#003A30", marginBottom: "2px" }}>
                        Blog Articles ({filteredBlogs.length})
                      </h3>
                      <p style={{ fontSize: "13px", color: "#557069" }}>
                        Click <strong>+ New Blog Post</strong> to write an article or <strong>Edit</strong> to update content, images, SEO &amp; FAQs.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-primary"
                      onClick={startNewBlog}
                    >
                      <i className="fas fa-plus" /> New Blog Post
                    </button>
                  </div>

                  <div style={{ marginBottom: "6px" }}>
                    <input
                      type="search"
                      className="fs-admin-input"
                      style={{ maxWidth: "340px" }}
                      placeholder="Search blogs by title or slug..."
                      value={blogSearch}
                      onChange={(e) => {
                        setBlogSearch(e.target.value);
                        setBlogListPage(1);
                      }}
                    />
                  </div>

                  {pagedBlogs.length === 0 ? (
                    <div className="fs-admin-subcard" style={{ marginTop: "16px", textAlign: "center", color: "#557069" }}>
                      No matching blog posts found.
                    </div>
                  ) : (
                    <div className="fs-admin-pages-grid">
                      {pagedBlogs.map((b) => (
                        <article key={b.slug} className="fs-admin-page-card">
                          <div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "8px",
                                marginBottom: "8px",
                              }}
                            >
                              <span className="fs-admin-badge">
                                {b.isPublished ? "Published" : "Draft"}
                              </span>
                              <span style={{ fontSize: "12px", color: "#557069", fontWeight: 700 }}>
                                <i className="fas fa-eye" style={{ marginRight: "4px" }} />
                                {(b.viewCount || 0).toLocaleString()} views
                              </span>
                            </div>
                            <h4 style={{ fontSize: "15.5px", color: "#003A30", marginBottom: "4px" }}>
                              {b.title}
                            </h4>
                            <div style={{ fontSize: "12px", color: "#557069", marginBottom: "4px" }}>
                              <code>/{b.slug}</code> · {b.dateText}
                            </div>
                          </div>

                          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                              onClick={() => selectBlogForEdit(b)}
                            >
                              <i className="fas fa-edit" /> Edit
                            </button>
                            <Link
                              href={`/${b.slug}`}
                              target="_blank"
                              className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                            >
                              <i className="fas fa-eye" /> View
                            </Link>
                            {confirmDeleteBlogSlug === b.slug ? (
                              <>
                                <button
                                  type="button"
                                  className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                                  onClick={() => deleteBlog(b.slug)}
                                >
                                  <i className="fas fa-check" /> Confirm
                                </button>
                                <button
                                  type="button"
                                  className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                                  onClick={() => setConfirmDeleteBlogSlug(null)}
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                                onClick={() => setConfirmDeleteBlogSlug(b.slug)}
                              >
                                <i className="fas fa-trash" />
                              </button>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                  <AdminPagination
                    currentPage={safeBlogListPage}
                    totalItems={filteredBlogs.length}
                    pageSize={BLOG_LIST_SIZE}
                    onPageChange={setBlogListPage}
                  />
                </section>
              ) : (
                <section className="fs-admin-panel">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "14px",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                        onClick={() => {
                          setBlogEditorOpen(false);
                          setConfirmDeleteBlogSlug(null);
                        }}
                      >
                        <i className="fas fa-arrow-left" /> All Blogs
                      </button>
                      <h3 style={{ fontSize: "20px", color: "#003A30", margin: 0 }}>
                        {isNewBlog ? "Create New Blog Post" : `Edit Blog: /${blogForm.slug}`}
                      </h3>
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {!isNewBlog && blogForm.slug && (
                        <>
                          <Link
                            href={`/${blogForm.slug}`}
                            target="_blank"
                            className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                          >
                            <i className="fas fa-eye" /> View Live
                          </Link>
                          {confirmDeleteBlogSlug === blogForm.slug ? (
                            <>
                              <button
                                type="button"
                                className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                                onClick={() => deleteBlog(blogForm.slug)}
                              >
                                <i className="fas fa-check" /> Confirm Delete
                              </button>
                              <button
                                type="button"
                                className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                                onClick={() => setConfirmDeleteBlogSlug(null)}
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                              onClick={() => setConfirmDeleteBlogSlug(blogForm.slug)}
                            >
                              <i className="fas fa-trash" /> Delete
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                <div className="fs-admin-pills" style={{ marginBottom: "16px" }}>
                  <button
                    type="button"
                    className={`fs-admin-pill${blogEditorTab === "all" ? " active" : ""}`}
                    onClick={() => setBlogEditorTab("all")}
                  >
                    All Details
                  </button>
                  <button
                    type="button"
                    className={`fs-admin-pill${blogEditorTab === "details" ? " active" : ""}`}
                    onClick={() => setBlogEditorTab("details")}
                  >
                    1. Details &amp; Image
                  </button>
                  <button
                    type="button"
                    className={`fs-admin-pill${blogEditorTab === "content" ? " active" : ""}`}
                    onClick={() => setBlogEditorTab("content")}
                  >
                    2. Article Body (CKEditor)
                  </button>
                  <button
                    type="button"
                    className={`fs-admin-pill${blogEditorTab === "seo" ? " active" : ""}`}
                    onClick={() => setBlogEditorTab("seo")}
                  >
                    3. SEO &amp; OG Image
                  </button>
                  <button
                    type="button"
                    className={`fs-admin-pill${blogEditorTab === "faqs" ? " active" : ""}`}
                    onClick={() => setBlogEditorTab("faqs")}
                  >
                    4. FAQs ({blogForm.faqs.length})
                  </button>
                </div>

                <form onSubmit={saveBlog} noValidate>
                  {(blogEditorTab === "all" || blogEditorTab === "details") && (
                    <>
                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>Blog Title *</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.title}
                            onChange={(e) => {
                              const title = e.target.value;
                              setBlogForm((prev) => ({
                                ...prev,
                                title,
                                slug: isNewBlog ? slugify(title) : prev.slug,
                              }));
                            }}
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>URL Slug *</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.slug}
                            onChange={(e) =>
                              setBlogForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                            }
                            placeholder="my-blog-post-slug"
                          />
                        </div>
                      </div>

                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>Author Name</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.authorName}
                            onChange={(e) =>
                              setBlogForm((prev) => ({ ...prev, authorName: e.target.value }))
                            }
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>Publish Date (ISO &amp; Display)</label>
                          <div className="fs-admin-grid-2">
                            <input
                              type="date"
                              className="fs-admin-input"
                              value={blogForm.datetime}
                              onChange={(e) => {
                                const iso = e.target.value;
                                const display = iso
                                  ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
                                      month: "long",
                                      day: "numeric",
                                      year: "numeric",
                                    })
                                  : "";
                                setBlogForm((prev) => ({
                                  ...prev,
                                  datetime: iso,
                                  dateText: display || prev.dateText,
                                }));
                              }}
                            />
                            <input
                              type="text"
                              className="fs-admin-input"
                              placeholder="August 22, 2026"
                              value={blogForm.dateText}
                              onChange={(e) =>
                                setBlogForm((prev) => ({ ...prev, dateText: e.target.value }))
                              }
                            />
                          </div>
                        </div>
                      </div>

                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>Featured Image URL (or Upload Local File)</label>
                          <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                            <input
                              type="text"
                              className="fs-admin-input"
                              style={{ flex: 1, minWidth: "180px" }}
                              placeholder="/assets/images/blogs/..."
                              value={blogForm.heroImage}
                              onChange={(e) =>
                                setBlogForm((prev) => ({ ...prev, heroImage: e.target.value }))
                              }
                            />
                            <label
                              className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                              style={{ marginBottom: 0, cursor: "pointer" }}
                            >
                              <i className="fas fa-upload" />
                              {uploadingImage ? "Uploading..." : "Upload Local Image"}
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={handleImageUpload}
                                style={{ display: "none" }}
                              />
                            </label>
                            {blogForm.heroImage && (
                              <button
                                type="button"
                                className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                                onClick={() => setBlogForm((prev) => ({ ...prev, heroImage: "" }))}
                              >
                                Clear
                              </button>
                            )}
                          </div>
                          {blogForm.heroImage && (
                            <div style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
                              <img
                                src={blogForm.heroImage}
                                alt={blogForm.heroAlt || "Featured preview"}
                                style={{
                                  width: "96px",
                                  height: "56px",
                                  objectFit: "cover",
                                  borderRadius: "8px",
                                  border: "1px solid #cbd7d2",
                                }}
                              />
                              <span style={{ fontSize: "12px", color: "#557069", wordBreak: "break-all" }}>
                                {blogForm.heroImage}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="fs-admin-field">
                          <label>Featured Image Alt Text</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.heroAlt}
                            onChange={(e) =>
                              setBlogForm((prev) => ({ ...prev, heroAlt: e.target.value }))
                            }
                          />
                          <div className="fs-admin-field" style={{ marginTop: "10px", marginBottom: 0 }}>
                            <label>Viewer Count (Dynamic Live Views)</label>
                            <input
                              type="number"
                              min={0}
                              className="fs-admin-input"
                              value={blogForm.viewCount}
                              onChange={(e) =>
                                setBlogForm((prev) => ({
                                  ...prev,
                                  viewCount: Math.max(0, Number(e.target.value) || 0),
                                }))
                              }
                            />
                          </div>
                        </div>
                      </div>

                      <div className="fs-admin-field">
                        <label>Short Excerpt (shown on /blog cards)</label>
                        <textarea
                          rows={2}
                          className="fs-admin-textarea"
                          value={blogForm.excerpt}
                          onChange={(e) =>
                            setBlogForm((prev) => ({ ...prev, excerpt: e.target.value }))
                          }
                          placeholder="Optional summary — auto-generated from content if left empty"
                        />
                      </div>
                    </>
                  )}

                  {(blogEditorTab === "all" || blogEditorTab === "content") && (
                    <div className="fs-admin-field" style={{ marginTop: blogEditorTab === "all" ? "14px" : 0 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "6px",
                          gap: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        <label style={{ marginBottom: 0 }}>
                          Article Body (HTML — CKEditor / Auto TOC) *
                        </label>
                        <button
                          type="button"
                          className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                          onClick={() => setShowBlogPreview((p) => !p)}
                        >
                          {showBlogPreview ? "Edit HTML" : "Preview"}
                        </button>
                      </div>

                      {!showBlogPreview ? (
                        <RichTextEditor
                          editorId={editingOriginalBlogSlug || (isNewBlog ? "__new_blog__" : blogForm.slug)}
                          value={blogForm.bodyHtml}
                          onChange={(html) =>
                            setBlogForm((prev) => ({ ...prev, bodyHtml: html }))
                          }
                          placeholder="Write your dental health blog article..."
                        />
                      ) : (
                        <div
                          className="blog-detail-body"
                          style={{
                            border: "1px solid #cbd7d2",
                            borderRadius: "9px",
                            padding: "18px",
                            background: "#fff",
                            minHeight: "220px",
                          }}
                          dangerouslySetInnerHTML={{ __html: blogForm.bodyHtml }}
                        />
                      )}
                    </div>
                  )}

                  {(blogEditorTab === "all" || blogEditorTab === "seo") && (
                    <div className={blogEditorTab === "all" ? "fs-admin-subcard" : undefined}>
                      {blogEditorTab === "all" && (
                        <h4 style={{ fontSize: "15px", color: "#003A30", marginBottom: "12px" }}>
                          SEO Metadata &amp; OpenGraph OG Image
                        </h4>
                      )}
                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>SEO Meta Title</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.seoTitle}
                            onChange={(e) =>
                              setBlogForm((prev) => ({ ...prev, seoTitle: e.target.value }))
                            }
                            placeholder="Defaults to Blog Title - Forever Smiles"
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>Robots Directive</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.seoRobots}
                            onChange={(e) =>
                              setBlogForm((prev) => ({ ...prev, seoRobots: e.target.value }))
                            }
                            placeholder="index, follow"
                          />
                        </div>
                      </div>

                      <div className="fs-admin-field">
                        <label>SEO Meta Description</label>
                        <textarea
                          rows={2}
                          className="fs-admin-textarea"
                          value={blogForm.seoDescription}
                          onChange={(e) =>
                            setBlogForm((prev) => ({
                              ...prev,
                              seoDescription: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>Canonical URL</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.seoCanonical}
                            onChange={(e) =>
                              setBlogForm((prev) => ({ ...prev, seoCanonical: e.target.value }))
                            }
                            placeholder="https://foreversmiles.in/..."
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>OG Image URL (or Upload Local File)</label>
                          <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                            <input
                              type="text"
                              className="fs-admin-input"
                              style={{ flex: 1, minWidth: "160px" }}
                              value={blogForm.seoOgImage}
                              onChange={(e) =>
                                setBlogForm((prev) => ({ ...prev, seoOgImage: e.target.value }))
                              }
                              placeholder="Defaults to Featured Image"
                            />
                            <label
                              className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                              style={{ marginBottom: 0, cursor: "pointer" }}
                            >
                              <i className="fas fa-upload" />
                              {uploadingImage ? "Uploading..." : "Upload Local Image"}
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  e.target.value = "";
                                  uploadAdminImage(f, "seo", (url) =>
                                    setBlogForm((prev) => ({ ...prev, seoOgImage: url }))
                                  );
                                }}
                                style={{ display: "none" }}
                              />
                            </label>
                            {blogForm.seoOgImage && (
                              <button
                                type="button"
                                className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                                onClick={() => setBlogForm((prev) => ({ ...prev, seoOgImage: "" }))}
                              >
                                Clear
                              </button>
                            )}
                          </div>
                          {blogForm.seoOgImage && (
                            <div style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
                              <img
                                src={blogForm.seoOgImage}
                                alt="Blog OG Preview"
                                style={{
                                  width: "96px",
                                  height: "56px",
                                  objectFit: "cover",
                                  borderRadius: "8px",
                                  border: "1px solid #cbd7d2",
                                }}
                              />
                              <span style={{ fontSize: "12px", color: "#557069", wordBreak: "break-all" }}>
                                {blogForm.seoOgImage}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>OpenGraph Title</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.seoOgTitle}
                            onChange={(e) =>
                              setBlogForm((prev) => ({ ...prev, seoOgTitle: e.target.value }))
                            }
                            placeholder="Defaults to SEO Meta Title"
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>OpenGraph Description</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={blogForm.seoOgDescription}
                            onChange={(e) =>
                              setBlogForm((prev) => ({
                                ...prev,
                                seoOgDescription: e.target.value,
                              }))
                            }
                            placeholder="Defaults to SEO Meta Description"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {(blogEditorTab === "all" || blogEditorTab === "faqs") && (() => {
                    const BLOG_FAQ_SIZE = 2;
                    const safeBlogFaqPage = Math.min(
                      blogFaqPage,
                      Math.max(1, Math.ceil(blogForm.faqs.length / BLOG_FAQ_SIZE))
                    );
                    const start = (safeBlogFaqPage - 1) * BLOG_FAQ_SIZE;
                    const visible = blogForm.faqs.slice(start, start + BLOG_FAQ_SIZE);
                    return (
                      <>
                        <div className="fs-admin-grid-2">
                          <div className="fs-admin-field">
                            <label>Blog FAQ Section Heading</label>
                            <input
                              type="text"
                              className="fs-admin-input"
                              value={blogForm.faqTitle}
                              onChange={(e) =>
                                setBlogForm((prev) => ({ ...prev, faqTitle: e.target.value }))
                              }
                              placeholder="Frequently Asked Questions"
                            />
                          </div>
                          <div className="fs-admin-field">
                            <label>Blog FAQ Section Subtitle (optional)</label>
                            <input
                              type="text"
                              className="fs-admin-input"
                              value={blogForm.faqSubtitle}
                              onChange={(e) =>
                                setBlogForm((prev) => ({ ...prev, faqSubtitle: e.target.value }))
                              }
                            />
                          </div>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "10px",
                          }}
                        >
                          <strong style={{ fontSize: "13px", color: "#003A30" }}>
                            Blog Article FAQs ({blogForm.faqs.length})
                          </strong>
                          <button
                            type="button"
                            className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                            onClick={() => {
                              const next = [
                                ...blogForm.faqs,
                                {
                                  question: "New Article FAQ Question?",
                                  answerHtml: "<p>Write FAQ answer here...</p>",
                                },
                              ];
                              setBlogForm((prev) => ({ ...prev, faqs: next }));
                              setBlogFaqPage(Math.ceil(next.length / BLOG_FAQ_SIZE));
                            }}
                          >
                            <i className="fas fa-plus" /> Add Blog FAQ
                          </button>
                        </div>

                        {visible.map((faq, localIdx) => {
                          const idx = start + localIdx;
                          return (
                            <div key={`blog-faq-${idx}-${blogForm.faqs.length}`} className="fs-admin-subcard">
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  marginBottom: "8px",
                                }}
                              >
                                <strong style={{ fontSize: "12.5px", color: "#003A30" }}>
                                  FAQ #{idx + 1}
                                </strong>
                                <button
                                  type="button"
                                  className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                                  onClick={() =>
                                    setBlogForm((prev) => ({
                                      ...prev,
                                      faqs: prev.faqs.filter((_, i) => i !== idx),
                                    }))
                                  }
                                >
                                  Delete
                                </button>
                              </div>
                              <div className="fs-admin-field" style={{ marginBottom: "8px" }}>
                                <label>Question</label>
                                <input
                                  type="text"
                                  className="fs-admin-input"
                                  value={faq.question}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setBlogForm((prev) => {
                                      const next = [...prev.faqs];
                                      next[idx] = { ...next[idx], question: val };
                                      return { ...prev, faqs: next };
                                    });
                                  }}
                                />
                              </div>
                              <div className="fs-admin-field" style={{ marginBottom: 0 }}>
                                <label>Answer (CKEditor / HTML)</label>
                                <RichTextEditor
                                  editorId={`blog-faq-ed-${blogForm.slug || "new"}-${idx}-${blogForm.faqs.length}`}
                                  value={faq.answerHtml}
                                  onChange={(html) =>
                                    setBlogForm((prev) => {
                                      const next = [...prev.faqs];
                                      next[idx] = { ...next[idx], answerHtml: html };
                                      return { ...prev, faqs: next };
                                    })
                                  }
                                  compact
                                  placeholder="Write blog FAQ answer..."
                                />
                              </div>
                            </div>
                          );
                        })}

                        <AdminPagination
                          currentPage={safeBlogFaqPage}
                          totalItems={blogForm.faqs.length}
                          pageSize={BLOG_FAQ_SIZE}
                          onPageChange={setBlogFaqPage}
                        />
                      </>
                    );
                  })()}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginTop: "8px",
                    }}
                  >
                    <label
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        fontWeight: 700,
                        color: "#003A30",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={blogForm.isPublished}
                        onChange={(e) =>
                          setBlogForm((prev) => ({
                            ...prev,
                            isPublished: e.target.checked,
                          }))
                        }
                      />
                      Published (visible on /blog &amp; sitemap.xml)
                    </label>

                    <button
                      type="submit"
                      className="fs-admin-btn fs-admin-btn-primary"
                      disabled={savingBlog}
                    >
                      <i className="fas fa-save" />
                      {savingBlog ? "Saving..." : "Save Blog Post"}
                    </button>
                  </div>
                </form>
                </section>
              )}
            </>
          )}

          {/* === FAQS MANAGER === */}
          {section === "faqs" && (
            <>
              {!activeFaqSlug ? (
                <section className="fs-admin-panel">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "14px",
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: "20px", color: "#003A30", marginBottom: "2px" }}>
                        FAQs Manager ({faqPages.length} Pages &amp; Blogs)
                      </h3>
                      <p style={{ fontSize: "13px", color: "#557069" }}>
                        Select any page or blog post to add, edit, reorder, or delete its dynamic FAQ section &amp; JSON-LD schema.
                      </p>
                    </div>
                    <span className="fs-admin-badge" style={{ padding: "6px 12px" }}>
                      {totalFaqCount} Total FAQs
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                    }}
                  >
                    <div className="fs-admin-pills">
                      {(
                        [
                          { id: "all", label: "All" },
                          { id: "core", label: "Core" },
                          { id: "service", label: "Services" },
                          { id: "blog", label: "Blogs" },
                          { id: "custom", label: "Custom" },
                        ] as const
                      ).map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          className={`fs-admin-pill${faqCategoryFilter === cat.id ? " active" : ""}`}
                          onClick={() => {
                            setFaqCategoryFilter(cat.id);
                            setFaqPageListPage(1);
                          }}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                    <input
                      type="search"
                      className="fs-admin-input"
                      style={{ maxWidth: "280px" }}
                      placeholder="Filter pages or blogs..."
                      value={faqPageSearch}
                      onChange={(e) => {
                        setFaqPageSearch(e.target.value);
                        setFaqPageListPage(1);
                      }}
                    />
                  </div>

                  <div className="fs-admin-pages-grid">
                    {pagedFaqPages.map((fp) => (
                      <article key={fp.slug} className="fs-admin-page-card">
                        <div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "8px",
                              marginBottom: "8px",
                            }}
                          >
                            <span className="fs-admin-badge">{fp.category}</span>
                            <span style={{ fontSize: "12px", color: "#003A30", fontWeight: 700 }}>
                              {fp.faqs.length} FAQs
                            </span>
                          </div>
                          <h4 style={{ fontSize: "15.5px", color: "#003A30", marginBottom: "4px" }}>
                            {fp.pageName}
                          </h4>
                          <div style={{ fontSize: "12.5px", color: "#557069" }}>
                            <code>{fp.route}</code>
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          <button
                            type="button"
                            className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                            onClick={() => selectFaqPage(fp)}
                          >
                            <i className="fas fa-edit" />{" "}
                            {fp.faqs.length > 0 ? "Edit FAQs" : "Add FAQs"}
                          </button>
                          <Link
                            href={`${fp.route}#faq`}
                            target="_blank"
                            className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                          >
                            <i className="fas fa-eye" /> View
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>

                  <AdminPagination
                    currentPage={safeFaqPageListPage}
                    totalItems={filteredFaqPages.length}
                    pageSize={FAQ_PAGES_LIST_SIZE}
                    onPageChange={setFaqPageListPage}
                  />
                </section>
              ) : (
                <section className="fs-admin-panel">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "14px",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                        onClick={() => setActiveFaqSlug(null)}
                      >
                        <i className="fas fa-arrow-left" /> All FAQ Pages
                      </button>
                      <div>
                        <h3 style={{ fontSize: "20px", color: "#003A30", margin: 0 }}>
                          {activeFaqGroup
                            ? `FAQs for ${activeFaqGroup.pageName}`
                            : `FAQs: ${activeFaqSlug}`}
                        </h3>
                        {activeFaqGroup && (
                          <div style={{ fontSize: "12.5px", color: "#557069" }}>
                            Route: <code>{activeFaqGroup.route}</code> ({faqItemsDraft.length} questions)
                          </div>
                        )}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {activeFaqGroup && (
                        <Link
                          href={`${activeFaqGroup.route}#faq`}
                          target="_blank"
                          className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                        >
                          <i className="fas fa-eye" /> View Live
                        </Link>
                      )}
                      <button
                        type="button"
                        className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                        onClick={() => {
                          const next = [
                            ...faqItemsDraft,
                            {
                              question: "New Frequently Asked Question?",
                              answerHtml: "<p>Write the answer here...</p>",
                            },
                          ];
                          setFaqItemsDraft(next);
                          setFaqItemSearch("");
                          setFaqItemPage(Math.ceil(next.length / FAQ_ITEMS_SIZE));
                        }}
                      >
                        <i className="fas fa-plus" /> Add FAQ
                      </button>
                      <button
                        type="button"
                        className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                        disabled={savingFaqs || !activeFaqGroup}
                        onClick={() => saveFaqsForActivePage()}
                      >
                        <i className="fas fa-save" />
                        {savingFaqs ? "Saving..." : "Save FAQs"}
                      </button>
                    </div>
                  </div>

                <form onSubmit={saveFaqsForActivePage} noValidate>
                  <div className="fs-admin-grid-2">
                    <div className="fs-admin-field">
                      <label>FAQ Section Heading</label>
                      <input
                        type="text"
                        className="fs-admin-input"
                        value={faqTitleInput}
                        onChange={(e) => setFaqTitleInput(e.target.value)}
                        placeholder="FAQ"
                      />
                    </div>
                    <div className="fs-admin-field">
                      <label>FAQ Section Subtitle (optional)</label>
                      <input
                        type="text"
                        className="fs-admin-input"
                        value={faqSubtitleInput}
                        onChange={(e) => setFaqSubtitleInput(e.target.value)}
                        placeholder="Common patient questions..."
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "10px",
                      flexWrap: "wrap",
                    }}
                  >
                    <strong style={{ fontSize: "13.5px", color: "#003A30" }}>
                      Questions &amp; Answers ({indexedFaqItems.length})
                    </strong>
                    <input
                      type="search"
                      className="fs-admin-input"
                      style={{ maxWidth: "240px" }}
                      placeholder="Search FAQs..."
                      value={faqItemSearch}
                      onChange={(e) => {
                        setFaqItemSearch(e.target.value);
                        setFaqItemPage(1);
                      }}
                    />
                  </div>

                  {pagedFaqItems.length === 0 ? (
                    <div className="fs-admin-subcard" style={{ textAlign: "center", color: "#557069" }}>
                      No FAQs yet for this page. Click <strong>+ Add FAQ</strong> above to create one.
                    </div>
                  ) : (
                    pagedFaqItems.map((faq) => (
                      <div key={`${activeFaqSlug}-${faq.idx}`} className="fs-admin-subcard">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "8px",
                            flexWrap: "wrap",
                          }}
                        >
                          <strong style={{ fontSize: "13px", color: "#003A30" }}>
                            FAQ #{faq.idx + 1}
                          </strong>
                          <div style={{ display: "flex", gap: "6px" }}>
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                              disabled={faq.idx === 0}
                              onClick={() => moveFaqItem(faq.idx, -1)}
                              title="Move up"
                            >
                              <i className="fas fa-arrow-up" />
                            </button>
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                              disabled={faq.idx === faqItemsDraft.length - 1}
                              onClick={() => moveFaqItem(faq.idx, 1)}
                              title="Move down"
                            >
                              <i className="fas fa-arrow-down" />
                            </button>
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                              onClick={() =>
                                setFaqItemsDraft((prev) => prev.filter((_, i) => i !== faq.idx))
                              }
                            >
                              <i className="fas fa-trash" /> Delete
                            </button>
                          </div>
                        </div>

                        <div className="fs-admin-field" style={{ marginBottom: "10px" }}>
                          <label>Question</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={faq.question}
                            onChange={(e) => {
                              const val = e.target.value;
                              setFaqItemsDraft((prev) => {
                                const next = [...prev];
                                next[faq.idx] = { ...prev[faq.idx], question: val };
                                return next;
                              });
                            }}
                          />
                        </div>

                        <div className="fs-admin-field" style={{ marginBottom: 0 }}>
                          <label>Answer (CKEditor / HTML)</label>
                          <RichTextEditor
                            editorId={`faq-mgr-${activeFaqSlug}-${faq.idx}-${faqItemsDraft.length}`}
                            value={faq.answerHtml}
                            onChange={(html) =>
                              setFaqItemsDraft((prev) => {
                                const next = [...prev];
                                next[faq.idx] = { ...prev[faq.idx], answerHtml: html };
                                return next;
                              })
                            }
                            compact
                            placeholder="Write FAQ answer..."
                          />
                        </div>
                      </div>
                    ))
                  )}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginTop: "10px",
                    }}
                  >
                    <AdminPagination
                      currentPage={safeFaqItemPage}
                      totalItems={indexedFaqItems.length}
                      pageSize={FAQ_ITEMS_SIZE}
                      onPageChange={setFaqItemPage}
                    />
                    <button
                      type="submit"
                      className="fs-admin-btn fs-admin-btn-primary"
                      disabled={savingFaqs || !activeFaqGroup}
                    >
                      <i className="fas fa-save" />
                      {savingFaqs ? "Saving..." : "Apply & Save FAQs"}
                    </button>
                  </div>
                </form>
                </section>
              )}
            </>
          )}

          {/* === SEO MANAGER === */}
          {section === "seo" && (
            <>
              {!seoEditorOpen ? (
                <section className="fs-admin-panel">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "14px",
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: "20px", color: "#003A30", marginBottom: "2px" }}>
                        Pages SEO Directory ({filteredSeo.length})
                      </h3>
                      <p style={{ fontSize: "13px", color: "#557069" }}>
                        Click <strong>+ Add New SEO</strong> to create metadata for a route or <strong>Edit</strong> to update tags, OG image &amp; JSON-LD schema.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-primary"
                      onClick={startNewSeo}
                    >
                      <i className="fas fa-plus" /> Add New SEO
                    </button>
                  </div>

                  <div style={{ marginBottom: "14px" }}>
                    <input
                      type="search"
                      className="fs-admin-input"
                      style={{ maxWidth: "340px" }}
                      placeholder="Filter routes, slugs or titles..."
                      value={seoSearch}
                      onChange={(e) => {
                        setSeoSearch(e.target.value);
                        setSeoListPage(1);
                      }}
                    />
                  </div>

                  {pagedSeo.length === 0 ? (
                    <div className="fs-admin-subcard" style={{ textAlign: "center", color: "#557069" }}>
                      No matching SEO records found.
                    </div>
                  ) : (
                    <>
                      <div className="fs-admin-table-wrap">
                        <table className="fs-admin-table">
                          <thead>
                            <tr>
                              <th>Route</th>
                              <th>Slug</th>
                              <th>Meta Title</th>
                              <th>Robots</th>
                              <th style={{ textAlign: "right" }}>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {pagedSeo.map((s) => (
                              <tr key={s.slug}>
                                <td>
                                  <code>{s.route}</code>
                                </td>
                                <td>
                                  <span className="fs-admin-badge">{s.slug}</span>
                                </td>
                                <td style={{ maxWidth: "320px" }}>
                                  <div
                                    style={{
                                      whiteSpace: "nowrap",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                    }}
                                  >
                                    {s.title || "(No title)"}
                                  </div>
                                </td>
                                <td style={{ fontSize: "12.5px", color: "#557069" }}>
                                  {s.robots || "index, follow"}
                                </td>
                                <td>
                                  <div
                                    style={{
                                      display: "flex",
                                      gap: "6px",
                                      justifyContent: "flex-end",
                                      flexWrap: "wrap",
                                    }}
                                  >
                                    <button
                                      type="button"
                                      className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                                      onClick={() => jumpToSeoSlug(s.slug)}
                                    >
                                      <i className="fas fa-edit" /> Edit
                                    </button>
                                    <Link
                                      href={s.route}
                                      target="_blank"
                                      className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                                    >
                                      <i className="fas fa-eye" />
                                    </Link>
                                    {confirmDeleteSeoSlug === s.slug ? (
                                      <>
                                        <button
                                          type="button"
                                          className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                                          onClick={() => deleteSeo(s.slug)}
                                        >
                                          <i className="fas fa-check" /> Confirm
                                        </button>
                                        <button
                                          type="button"
                                          className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                                          onClick={() => setConfirmDeleteSeoSlug(null)}
                                        >
                                          Cancel
                                        </button>
                                      </>
                                    ) : (
                                      <button
                                        type="button"
                                        className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                                        onClick={() => setConfirmDeleteSeoSlug(s.slug)}
                                      >
                                        <i className="fas fa-trash" />
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="fs-admin-mobile-cards">
                        {pagedSeo.map((s) => (
                          <article key={s.slug} className="fs-admin-subcard" style={{ marginBottom: 0 }}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "6px",
                              }}
                            >
                              <strong style={{ color: "#003A30" }}>{s.route}</strong>
                              <span className="fs-admin-badge">{s.slug}</span>
                            </div>
                            <p style={{ fontSize: "13px", color: "#557069", marginBottom: "10px" }}>
                              {s.title || "(No title)"}
                            </p>
                            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                              <button
                                type="button"
                                className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                                onClick={() => jumpToSeoSlug(s.slug)}
                              >
                                <i className="fas fa-edit" /> Edit
                              </button>
                              <button
                                type="button"
                                className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                                onClick={() => deleteSeo(s.slug)}
                              >
                                <i className="fas fa-trash" /> Delete
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    </>
                  )}

                  <AdminPagination
                    currentPage={safeSeoListPage}
                    totalItems={filteredSeo.length}
                    pageSize={SEO_LIST_SIZE}
                    onPageChange={setSeoListPage}
                  />
                </section>
              ) : (
                <section className="fs-admin-panel">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "14px",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                        onClick={() => {
                          setSeoEditorOpen(false);
                          setConfirmDeleteSeoSlug(null);
                        }}
                      >
                        <i className="fas fa-arrow-left" /> All SEO Entries
                      </button>
                      <h3 style={{ fontSize: "20px", color: "#003A30", margin: 0 }}>
                        {isNewSeo ? "Create New SEO Entry" : `Edit SEO: ${seoForm.route}`}
                      </h3>
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {!isNewSeo && seoForm.route && (
                        <Link
                          href={seoForm.route}
                          target="_blank"
                          className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                        >
                          <i className="fas fa-eye" /> View Live
                        </Link>
                      )}
                      {!isNewSeo && seoForm.slug && (
                        confirmDeleteSeoSlug === seoForm.slug ? (
                          <>
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                              onClick={() => deleteSeo(seoForm.slug)}
                            >
                              <i className="fas fa-check" /> Confirm Delete
                            </button>
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                              onClick={() => setConfirmDeleteSeoSlug(null)}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                            onClick={() => setConfirmDeleteSeoSlug(seoForm.slug)}
                          >
                            <i className="fas fa-trash" /> Delete
                          </button>
                        )
                      )}
                    </div>
                  </div>

                <div className="fs-admin-pills" style={{ marginBottom: "16px" }}>
                  <button
                    type="button"
                    className={`fs-admin-pill${seoEditorTab === "meta" ? " active" : ""}`}
                    onClick={() => setSeoEditorTab("meta")}
                  >
                    1. Meta &amp; Canonical
                  </button>
                  <button
                    type="button"
                    className={`fs-admin-pill${seoEditorTab === "social" ? " active" : ""}`}
                    onClick={() => setSeoEditorTab("social")}
                  >
                    2. OpenGraph &amp; Twitter
                  </button>
                  <button
                    type="button"
                    className={`fs-admin-pill${seoEditorTab === "jsonld" ? " active" : ""}`}
                    onClick={() => setSeoEditorTab("jsonld")}
                  >
                    3. JSON-LD Schema
                  </button>
                </div>

                <form onSubmit={saveSeo} noValidate>
                  {seoEditorTab === "meta" && (
                    <>
                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>Slug Key * (e.g. index, about-us, promo-page)</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={seoForm.slug}
                            onChange={(e) => {
                              const nextSlug = e.target.value;
                              setSeoForm((prev) => {
                                if (!isNewSeo) return { ...prev, slug: nextSlug };
                                const cleaned = nextSlug.trim().replace(/^\/+|\/+$/g, "");
                                const autoRoute =
                                  !cleaned || cleaned === "index" ? "/" : `/${cleaned}`;
                                return {
                                  ...prev,
                                  slug: nextSlug,
                                  route: autoRoute,
                                  canonical: `https://foreversmiles.in${autoRoute}`,
                                };
                              });
                            }}
                            placeholder="about-us"
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>Route Path * (e.g. / or /about-us)</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={seoForm.route}
                            onChange={(e) => {
                              const nextRoute = e.target.value;
                              setSeoForm((prev) => {
                                if (!isNewSeo) return { ...prev, route: nextRoute };
                                const cleaned = nextRoute.trim().replace(/^\/+|\/+$/g, "");
                                const autoSlug = cleaned || "index";
                                const normalizedRoute =
                                  autoSlug === "index" ? "/" : `/${autoSlug}`;
                                return {
                                  ...prev,
                                  route: nextRoute,
                                  slug: autoSlug,
                                  canonical: `https://foreversmiles.in${normalizedRoute}`,
                                };
                              });
                            }}
                            placeholder="/about-us"
                          />
                        </div>
                      </div>

                      <div className="fs-admin-field">
                        <label>Meta Title</label>
                        <input
                          type="text"
                          className="fs-admin-input"
                          value={seoForm.title}
                          onChange={(e) =>
                            setSeoForm((prev) => ({ ...prev, title: e.target.value }))
                          }
                        />
                      </div>

                      <div className="fs-admin-field">
                        <label>Meta Description</label>
                        <textarea
                          rows={3}
                          className="fs-admin-textarea"
                          value={seoForm.description}
                          onChange={(e) =>
                            setSeoForm((prev) => ({ ...prev, description: e.target.value }))
                          }
                        />
                      </div>

                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>Canonical URL</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={seoForm.canonical}
                            onChange={(e) =>
                              setSeoForm((prev) => ({ ...prev, canonical: e.target.value }))
                            }
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>Robots Directive</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            placeholder="index, follow"
                            value={seoForm.robots}
                            onChange={(e) =>
                              setSeoForm((prev) => ({ ...prev, robots: e.target.value }))
                            }
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {seoEditorTab === "social" && (
                    <>
                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>OpenGraph Title (og:title)</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={seoForm.ogTitle}
                            onChange={(e) =>
                              setSeoForm((prev) => ({ ...prev, ogTitle: e.target.value }))
                            }
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>OpenGraph Image (og:image — URL or Local Upload)</label>
                          <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                            <input
                              type="text"
                              className="fs-admin-input"
                              style={{ flex: 1, minWidth: "160px" }}
                              placeholder="/assets/images/seo/uploads/..."
                              value={seoForm.ogImage}
                              onChange={(e) =>
                                setSeoForm((prev) => ({ ...prev, ogImage: e.target.value }))
                              }
                            />
                            <label
                              className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
                              style={{ marginBottom: 0, cursor: "pointer" }}
                            >
                              <i className="fas fa-upload" />
                              {uploadingImage ? "Uploading..." : "Upload Local Image"}
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  e.target.value = "";
                                  uploadAdminImage(f, "seo", (url) =>
                                    setSeoForm((prev) => ({ ...prev, ogImage: url }))
                                  );
                                }}
                                style={{ display: "none" }}
                              />
                            </label>
                            {seoForm.ogImage && (
                              <button
                                type="button"
                                className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                                onClick={() => setSeoForm((prev) => ({ ...prev, ogImage: "" }))}
                              >
                                Clear
                              </button>
                            )}
                          </div>
                          {seoForm.ogImage && (
                            <div style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
                              <img
                                src={seoForm.ogImage}
                                alt="OpenGraph Preview"
                                style={{
                                  width: "96px",
                                  height: "56px",
                                  objectFit: "cover",
                                  borderRadius: "8px",
                                  border: "1px solid #cbd7d2",
                                }}
                              />
                              <span style={{ fontSize: "12px", color: "#557069", wordBreak: "break-all" }}>
                                {seoForm.ogImage}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="fs-admin-field">
                        <label>OpenGraph Description (og:description)</label>
                        <textarea
                          rows={3}
                          className="fs-admin-textarea"
                          value={seoForm.ogDescription}
                          onChange={(e) =>
                            setSeoForm((prev) => ({
                              ...prev,
                              ogDescription: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div className="fs-admin-grid-2">
                        <div className="fs-admin-field">
                          <label>Twitter Title</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={seoForm.twitterTitle}
                            onChange={(e) =>
                              setSeoForm((prev) => ({
                                ...prev,
                                twitterTitle: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div className="fs-admin-field">
                          <label>Twitter Description</label>
                          <input
                            type="text"
                            className="fs-admin-input"
                            value={seoForm.twitterDescription}
                            onChange={(e) =>
                              setSeoForm((prev) => ({
                                ...prev,
                                twitterDescription: e.target.value,
                              }))
                            }
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {seoEditorTab === "jsonld" && (
                    <div className="fs-admin-field">
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "6px",
                        }}
                      >
                        <label style={{ marginBottom: 0 }}>
                          JSON-LD Structured Data (Valid JSON Array or Object)
                        </label>
                        <button
                          type="button"
                          className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                          onClick={() => {
                            try {
                              const parsed = JSON.parse((seoForm.jsonLd || "[]").trim() || "[]");
                              setSeoForm((prev) => ({
                                ...prev,
                                jsonLd: JSON.stringify(parsed, null, 2),
                              }));
                              showMessage("success", "JSON-LD formatted cleanly!");
                            } catch {
                              showMessage("error", "Invalid JSON syntax — please fix before formatting.");
                            }
                          }}
                        >
                          Format JSON
                        </button>
                      </div>
                      <textarea
                        rows={11}
                        className="fs-admin-textarea code"
                        value={seoForm.jsonLd}
                        onChange={(e) =>
                          setSeoForm((prev) => ({ ...prev, jsonLd: e.target.value }))
                        }
                      />
                    </div>
                  )}

                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      type="submit"
                      className="fs-admin-btn fs-admin-btn-primary"
                      disabled={savingSeo}
                    >
                      <i className="fas fa-save" />
                      {savingSeo ? "Applying..." : isNewSeo ? "Create SEO Entry" : "Apply & Save SEO"}
                    </button>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-outline"
                      onClick={() => {
                        setSeoForm((prev) => ({
                          ...prev,
                          ogTitle: prev.ogTitle || prev.title,
                          ogDescription: prev.ogDescription || prev.description,
                          twitterTitle: prev.twitterTitle || prev.ogTitle || prev.title,
                          twitterDescription:
                            prev.twitterDescription || prev.ogDescription || prev.description,
                        }));
                        showMessage("success", "Copied Meta Title & Description to OG / Twitter tags.");
                      }}
                    >
                      Sync OG / Twitter from Meta
                    </button>
                  </div>
                </form>
                </section>
              )}
            </>
          )}

          {/* === SITEMAP / ROBOTS / LLMS.TXT === */}
          {section === "seo-files" && (
            <section className="fs-admin-panel">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "14px",
                }}
              >
                <div>
                  <h3 style={{ fontSize: "20px", color: "#003A30", marginBottom: "4px" }}>
                    Dynamic Sitemap, Robots &amp; LLMs Files
                  </h3>
                  <p style={{ color: "#556e68", fontSize: "13.5px" }}>
                    All endpoints regenerate dynamically from MySQL on every request.
                  </p>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                  >
                    <i className="fas fa-sitemap" /> /sitemap.xml
                  </a>
                  <a
                    href="/robots.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                  >
                    <i className="fas fa-robot" /> /robots.txt
                  </a>
                  <a
                    href="/llms.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                  >
                    <i className="fas fa-file-alt" /> /llms.txt
                  </a>
                  <a
                    href="/llms.text"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                  >
                    <i className="fas fa-file-alt" /> /llms.text
                  </a>
                </div>
              </div>

              <div className="fs-admin-pills" style={{ marginBottom: "16px" }}>
                <button
                  type="button"
                  className={`fs-admin-pill${seoFilesTab === "robots" ? " active" : ""}`}
                  onClick={() => setSeoFilesTab("robots")}
                >
                  robots.txt
                </button>
                <button
                  type="button"
                  className={`fs-admin-pill${seoFilesTab === "llms" ? " active" : ""}`}
                  onClick={() => setSeoFilesTab("llms")}
                >
                  llms.txt &amp; llms.text
                </button>
                <button
                  type="button"
                  className={`fs-admin-pill${seoFilesTab === "sitemap" ? " active" : ""}`}
                  onClick={() => setSeoFilesTab("sitemap")}
                >
                  sitemap.xml
                </button>
              </div>

              <form onSubmit={saveSeoFiles}>
                {seoFilesTab === "robots" && (
                  <div className="fs-admin-field">
                    <label>robots.txt Directives</label>
                    <textarea
                      rows={10}
                      className="fs-admin-textarea code"
                      value={seoFiles.robotsTxt}
                      onChange={(e) =>
                        setSeoFiles((prev) => ({ ...prev, robotsTxt: e.target.value }))
                      }
                    />
                  </div>
                )}

                {seoFilesTab === "sitemap" && (
                  <div className="fs-admin-field">
                    <label>sitemap.xml Extra URLs (one path or full URL per line)</label>
                    <textarea
                      rows={8}
                      className="fs-admin-textarea code"
                      value={seoFiles.sitemapExtraUrls}
                      onChange={(e) =>
                        setSeoFiles((prev) => ({
                          ...prev,
                          sitemapExtraUrls: e.target.value,
                        }))
                      }
                      placeholder="/special-offer&#10;https://foreversmiles.in/another-route"
                    />
                    <p style={{ fontSize: "12.5px", color: "#557069", marginTop: "8px" }}>
                      All published pages, services, custom pages, and blogs (excluding{" "}
                      <code>noindex</code> pages) are included automatically in{" "}
                      <code>/sitemap.xml</code>.
                    </p>
                  </div>
                )}

                {seoFilesTab === "llms" && (
                  <div className="fs-admin-subcard">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "10px",
                        marginBottom: "12px",
                      }}
                    >
                      <strong style={{ color: "#003A30" }}>
                        llms.txt &amp; llms.text Generation Mode
                      </strong>
                      <div className="fs-admin-pills">
                        <button
                          type="button"
                          className={`fs-admin-pill${
                            seoFiles.llmsMode === "auto" ? " active" : ""
                          }`}
                          onClick={() =>
                            setSeoFiles((prev) => ({ ...prev, llmsMode: "auto" }))
                          }
                        >
                          Auto-Generate from Live DB
                        </button>
                        <button
                          type="button"
                          className={`fs-admin-pill${
                            seoFiles.llmsMode === "custom" ? " active" : ""
                          }`}
                          onClick={() =>
                            setSeoFiles((prev) => ({
                              ...prev,
                              llmsMode: "custom",
                              llmsCustom: prev.llmsCustom || llmsPreview,
                            }))
                          }
                        >
                          Custom Override
                        </button>
                      </div>
                    </div>

                    {seoFiles.llmsMode === "auto" ? (
                      <div className="fs-admin-field" style={{ marginBottom: 0 }}>
                        <label>Intro Header (Markdown prepended before dynamic links)</label>
                        <textarea
                          rows={8}
                          className="fs-admin-textarea code"
                          value={seoFiles.llmsIntro}
                          onChange={(e) =>
                            setSeoFiles((prev) => ({ ...prev, llmsIntro: e.target.value }))
                          }
                        />
                      </div>
                    ) : (
                      <div className="fs-admin-field" style={{ marginBottom: 0 }}>
                        <label>Custom llms.txt Markdown Content</label>
                        <textarea
                          rows={10}
                          className="fs-admin-textarea code"
                          value={seoFiles.llmsCustom}
                          onChange={(e) =>
                            setSeoFiles((prev) => ({ ...prev, llmsCustom: e.target.value }))
                          }
                        />
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="fs-admin-btn fs-admin-btn-primary"
                  disabled={savingSeoFiles}
                >
                  <i className="fas fa-save" />
                  {savingSeoFiles ? "Saving..." : "Save Sitemap, Robots & LLMs Settings"}
                </button>
              </form>
            </section>
          )}

          {/* === GLOBAL HEADER & FOOTER SCRIPTS === */}
          {section === "scripts" && (
            <section className="fs-admin-panel">
              <h3 style={{ fontSize: "20px", color: "#003A30", marginBottom: "8px" }}>
                Global Header &amp; Footer Scripts
              </h3>
              <p style={{ color: "#556e68", fontSize: "14px", marginBottom: "14px" }}>
                Paste tracking codes, verification meta tags, chat widgets, or
                custom scripts below. They inject dynamically across all public
                pages (excluded from <code>/admin</code>).
              </p>

              <div className="fs-admin-pills" style={{ marginBottom: "16px" }}>
                <button
                  type="button"
                  className={`fs-admin-pill${scriptTab === "header" ? " active" : ""}`}
                  onClick={() => setScriptTab("header")}
                >
                  Global Header (&lt;head&gt;)
                </button>
                <button
                  type="button"
                  className={`fs-admin-pill${scriptTab === "footer" ? " active" : ""}`}
                  onClick={() => setScriptTab("footer")}
                >
                  Global Footer (before &lt;/body&gt;)
                </button>
              </div>

              <form onSubmit={saveScripts}>
                {scriptTab === "header" ? (
                  <div className="fs-admin-field">
                    <label>Global Header Scripts (Injected into &lt;head&gt;)</label>
                    <textarea
                      rows={11}
                      className="fs-admin-textarea code"
                      value={headerScripts}
                      onChange={(e) => setHeaderScripts(e.target.value)}
                      placeholder={`<!-- Example: Google Analytics, Search Console Meta, Meta Pixel -->\n<meta name="google-site-verification" content="..." />\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>`}
                    />
                  </div>
                ) : (
                  <div className="fs-admin-field">
                    <label>
                      Global Footer Scripts (Injected before &lt;/body&gt;)
                    </label>
                    <textarea
                      rows={11}
                      className="fs-admin-textarea code"
                      value={footerScripts}
                      onChange={(e) => setFooterScripts(e.target.value)}
                      placeholder={`<!-- Example: Chat widget or custom footer script -->\n<script>\n  console.log("Footer script loaded");\n</script>`}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="fs-admin-btn fs-admin-btn-primary"
                  disabled={savingScripts}
                >
                  <i className="fas fa-save" />
                  {savingScripts ? "Saving..." : "Save Global Scripts"}
                </button>
              </form>
            </section>
          )}

          {/* === BOOKINGS & INQUIRIES === */}
          {section === "inquiries" && (
            <section className="fs-admin-panel">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "16px",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <h3 style={{ fontSize: "20px", color: "#003A30" }}>
                  Bookings &amp; Contact Inquiries ({filteredInquiries.length})
                </h3>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <input
                    type="search"
                    className="fs-admin-input"
                    style={{ width: "220px" }}
                    placeholder="Search leads..."
                    value={inquirySearch}
                    onChange={(e) => {
                      setInquirySearch(e.target.value);
                      setInquiryPage(1);
                    }}
                  />
                  <button
                    type="button"
                    className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                    onClick={loadAllData}
                  >
                    <i className="fas fa-sync" /> Refresh
                  </button>
                </div>
              </div>

              {filteredInquiries.length === 0 ? (
                <p style={{ color: "#556e68", fontSize: "14px" }}>
                  No matching booking or contact submissions found.
                </p>
              ) : (
                <>
                  <div className="fs-admin-table-wrap">
                    <table className="fs-admin-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Date</th>
                          <th>Source</th>
                          <th>Name</th>
                          <th>Contact</th>
                          <th>Treatment</th>
                          <th>Message</th>
                          <th>Email Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pagedInquiries.map((inq) => (
                          <tr key={inq.id}>
                            <td>#{inq.id}</td>
                            <td style={{ whiteSpace: "nowrap" }}>
                              {new Date(inq.created_at).toLocaleString()}
                            </td>
                            <td>{inq.source}</td>
                            <td>
                              <strong>{inq.name}</strong>
                            </td>
                            <td>
                              <div>{inq.email}</div>
                              <div>{inq.phone}</div>
                            </td>
                            <td>{inq.treatment || "—"}</td>
                            <td style={{ maxWidth: "240px" }}>{inq.message || "—"}</td>
                            <td>
                              {inq.email_sent === 1 ? (
                                <span
                                  style={{
                                    background: "#dcfce7",
                                    color: "#166534",
                                    padding: "3px 8px",
                                    borderRadius: "999px",
                                    fontSize: "12px",
                                    fontWeight: 700,
                                  }}
                                >
                                  Sent
                                </span>
                              ) : (
                                <span
                                  title={inq.email_error || ""}
                                  style={{
                                    background: "#fee2e2",
                                    color: "#991b1b",
                                    padding: "3px 8px",
                                    borderRadius: "999px",
                                    fontSize: "12px",
                                    fontWeight: 700,
                                  }}
                                >
                                  Failed
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card Layout */}
                  <div className="fs-admin-mobile-cards">
                    {pagedInquiries.map((inq) => (
                      <div key={inq.id} className="fs-admin-subcard">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: "6px",
                          }}
                        >
                          <strong>
                            #{inq.id} · {inq.name}
                          </strong>
                          <span
                            style={{
                              background: inq.email_sent === 1 ? "#dcfce7" : "#fee2e2",
                              color: inq.email_sent === 1 ? "#166534" : "#991b1b",
                              padding: "2px 8px",
                              borderRadius: "999px",
                              fontSize: "11.5px",
                              fontWeight: 700,
                            }}
                          >
                            {inq.email_sent === 1 ? "Email Sent" : "Email Failed"}
                          </span>
                        </div>
                        <div style={{ fontSize: "12.5px", color: "#557069", marginBottom: "6px" }}>
                          {new Date(inq.created_at).toLocaleString()} · {inq.source}
                        </div>
                        <div style={{ fontSize: "13px", marginBottom: "4px" }}>
                          {inq.email} · {inq.phone}
                        </div>
                        {inq.treatment && (
                          <div style={{ fontSize: "13px", marginBottom: "4px" }}>
                            <strong>Treatment:</strong> {inq.treatment}
                          </div>
                        )}
                        {inq.message && (
                          <div style={{ fontSize: "13px", color: "#2d4841" }}>
                            {inq.message}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <AdminPagination
                    currentPage={safeInquiryPage}
                    totalItems={filteredInquiries.length}
                    pageSize={INQUIRY_PAGE_SIZE}
                    onPageChange={setInquiryPage}
                  />
                </>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

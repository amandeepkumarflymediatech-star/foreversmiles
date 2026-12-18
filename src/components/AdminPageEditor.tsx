"use client";

import Link from "next/link";
import React, { useState } from "react";
import { AdminPagination } from "@/components/AdminPagination";
import { RichTextEditor } from "@/components/RichTextEditor";
import type { ManagedPageRecord } from "@/lib/cms";

interface FaqItem {
  question: string;
  answerHtml: string;
}

function FaqListEditor({
  faqs,
  onChange,
}: {
  faqs: FaqItem[];
  onChange: (next: FaqItem[]) => void;
}) {
  const [faqPage, setFaqPage] = useState(1);
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(faqs.length / pageSize));
  const safePage = Math.min(faqPage, totalPages);
  const sliceStart = (safePage - 1) * pageSize;
  const visibleFaqs = faqs.slice(sliceStart, sliceStart + pageSize);

  return (
    <div style={{ marginTop: "8px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <label style={{ marginBottom: 0, fontWeight: 700, color: "#003A30", fontSize: "13px" }}>
          FAQs ({faqs.length})
        </label>
        <button
          type="button"
          className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
          onClick={() => {
            const next = [
              ...faqs,
              { question: "New Question?", answerHtml: "<p>Answer here.</p>" },
            ];
            onChange(next);
            setFaqPage(Math.ceil(next.length / pageSize));
          }}
        >
          <i className="fas fa-plus" /> Add FAQ
        </button>
      </div>

      {visibleFaqs.map((faq, localIdx) => {
        const idx = sliceStart + localIdx;
        return (
          <div key={idx} className="fs-admin-subcard">
            <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "8px" }}>
              <strong style={{ fontSize: "12.5px", color: "#003A30" }}>FAQ #{idx + 1}</strong>
              <button
                type="button"
                className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                onClick={() => onChange(faqs.filter((_, i) => i !== idx))}
              >
                Remove
              </button>
            </div>
            <div className="fs-admin-field" style={{ marginBottom: "8px" }}>
              <label>Question</label>
              <input
                type="text"
                className="fs-admin-input"
                value={faq.question}
                onChange={(e) => {
                  const next = [...faqs];
                  next[idx] = { ...faq, question: e.target.value };
                  onChange(next);
                }}
              />
            </div>
            <div className="fs-admin-field" style={{ marginBottom: 0 }}>
              <label>Answer (Rich Editor / Source HTML)</label>
              <RichTextEditor
                editorId={`page-faq-${idx}-${faqs.length}`}
                value={faq.answerHtml}
                onChange={(html) => {
                  const next = [...faqs];
                  next[idx] = { ...faq, answerHtml: html };
                  onChange(next);
                }}
                compact
                placeholder="Write FAQ answer..."
              />
            </div>
          </div>
        );
      })}

      <AdminPagination
        currentPage={safePage}
        totalItems={faqs.length}
        pageSize={pageSize}
        onPageChange={setFaqPage}
      />
    </div>
  );
}

type EditorSubTab = "basics" | "details" | "faqs" | "json";

export function AdminPageEditor({
  page,
  isNewCustom,
  onSave,
  onDeleteCustom,
  onOpenSeo,
  onBackMobile,
  onNotify,
}: {
  page: ManagedPageRecord;
  isNewCustom: boolean;
  onSave: (payload: {
    slug: string;
    route: string;
    pageName: string;
    category: ManagedPageRecord["category"];
    content: Record<string, unknown>;
    isPublished: boolean;
  }) => Promise<void>;
  onDeleteCustom?: (slug: string) => Promise<void>;
  onOpenSeo: (slug: string) => void;
  onBackMobile: () => void;
  onNotify: (type: "success" | "error", text: string) => void;
}) {
  const [slug, setSlug] = useState(page.slug);
  const [route, setRoute] = useState(page.route);
  const [pageName, setPageName] = useState(page.pageName);
  const [isPublished, setIsPublished] = useState(page.isPublished);
  const [content, setContent] = useState<Record<string, unknown>>(page.content);
  const [subTab, setSubTab] = useState<EditorSubTab>("basics");
  const [rawJsonText, setRawJsonText] = useState(() =>
    JSON.stringify(page.content, null, 2)
  );
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  // Pagination states for nested arrays
  const [slidePage, setSlidePage] = useState(1);
  const [casePage, setCasePage] = useState(1);
  const [clinicPage, setClinicPage] = useState(1);

  const pageType = String(content.type || (page.category === "custom" ? "custom" : ""));
  const hasFaqs = page.category !== "system";
  const currentFaqs = (Array.isArray(content.faqs) ? content.faqs : []) as FaqItem[];

  const updateContent = (patch: Record<string, unknown>) => {
    setContent((prev) => {
      const next = { ...prev, ...patch };
      setRawJsonText(JSON.stringify(next, null, 2));
      return next;
    });
  };

  const switchSubTab = (nextTab: EditorSubTab) => {
    if (subTab === "json" && nextTab !== "json") {
      try {
        setContent(JSON.parse(rawJsonText));
      } catch {
        onNotify("error", "Fix JSON syntax before leaving JSON tab.");
        return;
      }
    }
    if (nextTab === "json") {
      setRawJsonText(JSON.stringify(content, null, 2));
    }
    setSubTab(nextTab);
  };

  const uploadImage = async (
    file: File,
    folder: "banners" | "services" | "gallery" | "blogs",
    onUrl: (url: string) => void,
    fieldKey: string
  ) => {
    setUploadingField(fieldKey);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.success) {
        onUrl(data.url);
        onNotify("success", `Uploaded: ${data.url}`);
      } else {
        onNotify("error", data.message || "Upload failed.");
      }
    } catch {
      onNotify("error", "Upload failed.");
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const finalContent =
        subTab === "json" ? JSON.parse(rawJsonText) : content;
      await onSave({
        slug,
        route,
        pageName,
        category: page.category,
        content: finalContent,
        isPublished,
      });
    } catch (err) {
      onNotify(
        "error",
        err instanceof SyntaxError ? "Invalid JSON in Raw JSON editor." : "Failed to save page."
      );
    } finally {
      setSaving(false);
    }
  };

  const renderImagePicker = (
    label: string,
    value: string,
    onChange: (val: string) => void,
    folder: "banners" | "services" | "gallery" | "blogs",
    fieldKey: string
  ) => (
    <div className="fs-admin-field">
      <label>{label}</label>
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <input
          type="text"
          className="fs-admin-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <label
          className="fs-admin-btn fs-admin-btn-primary fs-admin-btn-sm"
          style={{ marginBottom: 0, cursor: "pointer" }}
        >
          <i className="fas fa-upload" />
          {uploadingField === fieldKey ? "Uploading..." : "Upload Local"}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            style={{ display: "none" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) uploadImage(f, folder, onChange, fieldKey);
            }}
          />
        </label>
      </div>
      {value && (
        <div style={{ marginTop: "6px", display: "flex", alignItems: "center", gap: "8px" }}>
          <img
            src={value}
            alt={label}
            style={{
              width: "72px",
              height: "44px",
              objectFit: "cover",
              borderRadius: "6px",
              border: "1px solid #cbd7d2",
            }}
          />
          <span style={{ fontSize: "11.5px", color: "#557069", wordBreak: "break-all" }}>
            {value}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div className="fs-admin-panel">
      <button
        type="button"
        className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm fs-admin-mobile-back"
        onClick={onBackMobile}
      >
        <i className="fas fa-arrow-left" /> All Pages
      </button>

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
        <div>
          <span className="fs-admin-badge">{page.category}</span>
          <h2 style={{ fontSize: "20px", color: "#003A30", marginTop: "6px" }}>
            {isNewCustom ? "Create New Custom Page" : pageName}
          </h2>
          {!isNewCustom && (
            <div style={{ fontSize: "12.5px", color: "#557069" }}>
              Route: <code>{route}</code>
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
            onClick={onBackMobile}
          >
            <i className="fas fa-th-large" /> All Pages
          </button>

          {!isNewCustom && (
            <>
              <button
                type="button"
                className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                onClick={() => onOpenSeo(slug)}
              >
                <i className="fas fa-search" /> Edit SEO
              </button>
              <Link
                href={route}
                target="_blank"
                className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
              >
                <i className="fas fa-external-link-alt" /> View Live
              </Link>
            </>
          )}

          {!isNewCustom && page.category === "custom" && onDeleteCustom && (
            <button
              type="button"
              className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
              onClick={() => onDeleteCustom(slug)}
            >
              <i className="fas fa-trash" /> Delete
            </button>
          )}
        </div>
      </div>

      {/* Sub-tabs inside Page Editor so each tab fits cleanly without vertical scrolling */}
      <div className="fs-admin-pills" style={{ marginBottom: "16px" }}>
        <button
          type="button"
          className={`fs-admin-pill${subTab === "basics" ? " active" : ""}`}
          onClick={() => switchSubTab("basics")}
        >
          Hero &amp; Basics
        </button>
        <button
          type="button"
          className={`fs-admin-pill${subTab === "details" ? " active" : ""}`}
          onClick={() => switchSubTab("details")}
        >
          Body &amp; Items
        </button>
        {hasFaqs && (
          <button
            type="button"
            className={`fs-admin-pill${subTab === "faqs" ? " active" : ""}`}
            onClick={() => switchSubTab("faqs")}
          >
            FAQs ({currentFaqs.length})
          </button>
        )}
        <button
          type="button"
          className={`fs-admin-pill${subTab === "json" ? " active" : ""}`}
          onClick={() => switchSubTab("json")}
        >
          Raw JSON
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {subTab === "json" && (
          <div className="fs-admin-field">
            <label>Raw Page Content JSON</label>
            <textarea
              rows={14}
              className="fs-admin-textarea code"
              value={rawJsonText}
              onChange={(e) => setRawJsonText(e.target.value)}
            />
          </div>
        )}

        {subTab === "basics" && (
          <>
            <div className="fs-admin-grid-2">
              <div className="fs-admin-field">
                <label>Page Display Name *</label>
                <input
                  type="text"
                  className="fs-admin-input"
                  value={pageName}
                  onChange={(e) => {
                    const v = e.target.value;
                    setPageName(v);
                    if (isNewCustom) {
                      const s = v
                        .toLowerCase()
                        .trim()
                        .replace(/[^a-z0-9\s-]/g, "")
                        .replace(/\s+/g, "-");
                      setSlug(s);
                      setRoute(`/${s}`);
                    }
                  }}
                  required
                />
              </div>
              <div className="fs-admin-field">
                <label>Slug / Route *</label>
                <input
                  type="text"
                  className="fs-admin-input"
                  value={slug}
                  disabled={!isNewCustom}
                  onChange={(e) => {
                    const s = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-");
                    setSlug(s);
                    setRoute(`/${s}`);
                  }}
                  required
                />
              </div>
            </div>

            {pageType === "service" && (() => {
              const hero = (content.hero || {}) as Record<string, string>;
              return (
                <>
                  <div className="fs-admin-field">
                    <label>Hero H1 Title</label>
                    <input
                      type="text"
                      className="fs-admin-input"
                      value={hero.title || ""}
                      onChange={(e) =>
                        updateContent({ hero: { ...hero, title: e.target.value } })
                      }
                    />
                  </div>
                  <div className="fs-admin-field">
                    <label>Hero Description</label>
                    <textarea
                      rows={2}
                      className="fs-admin-textarea"
                      value={hero.description || ""}
                      onChange={(e) =>
                        updateContent({ hero: { ...hero, description: e.target.value } })
                      }
                    />
                  </div>
                  <div className="fs-admin-grid-2">
                    {renderImagePicker(
                      "Hero Image",
                      hero.image || "",
                      (val) => updateContent({ hero: { ...hero, image: val } }),
                      "services",
                      "service-hero"
                    )}
                    <div className="fs-admin-field">
                      <label>Hero Image Alt</label>
                      <input
                        type="text"
                        className="fs-admin-input"
                        value={hero.imageAlt || ""}
                        onChange={(e) =>
                          updateContent({ hero: { ...hero, imageAlt: e.target.value } })
                        }
                      />
                    </div>
                  </div>
                </>
              );
            })()}

            {pageType === "home" && (
              <>
                <div className="fs-admin-field">
                  <label>Hero Google Rating Badge Text</label>
                  <input
                    type="text"
                    className="fs-admin-input"
                    value={String(content.heroRatingText || "")}
                    onChange={(e) => updateContent({ heroRatingText: e.target.value })}
                  />
                </div>
                <div className="fs-admin-field">
                  <label>Stats Intro Paragraph (HTML)</label>
                  <textarea
                    rows={3}
                    className="fs-admin-textarea"
                    value={String(content.statsDescriptionHtml || "")}
                    onChange={(e) => updateContent({ statsDescriptionHtml: e.target.value })}
                  />
                </div>
                <div className="fs-admin-field">
                  <label>Consultation Title (HTML)</label>
                  <input
                    type="text"
                    className="fs-admin-input"
                    value={String(content.consultationTitleHtml || "")}
                    onChange={(e) => updateContent({ consultationTitleHtml: e.target.value })}
                  />
                </div>
                <div className="fs-admin-field">
                  <label>Consultation Description (HTML)</label>
                  <textarea
                    rows={3}
                    className="fs-admin-textarea"
                    value={String(content.consultationTextHtml || "")}
                    onChange={(e) => updateContent({ consultationTextHtml: e.target.value })}
                  />
                </div>
              </>
            )}

            {"bannerTitle" in content && (
              <div className="fs-admin-grid-2">
                <div className="fs-admin-field">
                  <label>Banner H1 Title</label>
                  <input
                    type="text"
                    className="fs-admin-input"
                    value={String(content.bannerTitle || "")}
                    onChange={(e) => updateContent({ bannerTitle: e.target.value })}
                  />
                </div>
                {renderImagePicker(
                  "Banner Image",
                  String(content.bannerImage || ""),
                  (val) => updateContent({ bannerImage: val }),
                  "banners",
                  "core-banner"
                )}
              </div>
            )}

            {"heroTitle" in content && (
              <div className="fs-admin-grid-2">
                <div className="fs-admin-field">
                  <label>Hero H1 Title</label>
                  <input
                    type="text"
                    className="fs-admin-input"
                    value={String(content.heroTitle || "")}
                    onChange={(e) => updateContent({ heroTitle: e.target.value })}
                  />
                </div>
                {renderImagePicker(
                  "Hero Image",
                  String(content.heroImage || ""),
                  (val) => updateContent({ heroImage: val }),
                  "banners",
                  "core-hero"
                )}
              </div>
            )}

            {"bannerDescription" in content && (
              <div className="fs-admin-field">
                <label>Banner Description</label>
                <textarea
                  rows={2}
                  className="fs-admin-textarea"
                  value={String(content.bannerDescription || "")}
                  onChange={(e) => updateContent({ bannerDescription: e.target.value })}
                />
              </div>
            )}

            {"heroDescription" in content && (
              <div className="fs-admin-field">
                <label>Hero Description</label>
                <textarea
                  rows={2}
                  className="fs-admin-textarea"
                  value={String(content.heroDescription || "")}
                  onChange={(e) => updateContent({ heroDescription: e.target.value })}
                />
              </div>
            )}

            {pageType === "thankyou" && (
              <>
                <div className="fs-admin-field">
                  <label>Thank You Title</label>
                  <input
                    type="text"
                    className="fs-admin-input"
                    value={String(content.title || "")}
                    onChange={(e) => updateContent({ title: e.target.value })}
                  />
                </div>
                <div className="fs-admin-field">
                  <label>Thank You Message</label>
                  <textarea
                    rows={3}
                    className="fs-admin-textarea"
                    value={String(content.message || "")}
                    onChange={(e) => updateContent({ message: e.target.value })}
                  />
                </div>
              </>
            )}
          </>
        )}

        {subTab === "details" && (
          <>
            {pageType === "service" && (
              <div className="fs-admin-field">
                <label>Service Page Body Sections (CKEditor / HTML)</label>
                <RichTextEditor
                  editorId={`service-body-${page.slug}`}
                  value={String(content.bodySectionsHtml || "")}
                  onChange={(html) => updateContent({ bodySectionsHtml: html })}
                  placeholder="Edit service page content..."
                />
              </div>
            )}

            {pageType === "custom" && (
              <div className="fs-admin-field">
                <label>Custom Page Body (CKEditor / HTML)</label>
                <RichTextEditor
                  editorId={`custom-page-body-${page.slug || "new"}`}
                  value={String(content.bodyHtml || "")}
                  onChange={(html) => updateContent({ bodyHtml: html })}
                  placeholder="Write custom page content..."
                />
              </div>
            )}

            {pageType === "home" && (() => {
              const slides = (Array.isArray(content.heroSlides) ? content.heroSlides : []) as Array<{
                desktop: string;
                mobile: string;
                title: string;
                description: string;
              }>;
              const pageSize = 2;
              const safeSlidePage = Math.min(slidePage, Math.max(1, Math.ceil(slides.length / pageSize)));
              const slideStart = (safeSlidePage - 1) * pageSize;
              const visibleSlides = slides.slice(slideStart, slideStart + pageSize);

              return (
                <div className="fs-admin-subcard">
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <strong style={{ color: "#003A30" }}>Hero Slider Slides ({slides.length})</strong>
                    <button
                      type="button"
                      className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                      onClick={() => {
                        const next = [
                          ...slides,
                          {
                            desktop: "/assets/images/homeslider/hero-bg.webp",
                            mobile: "/assets/images/homeslider/hero-bg-mobile.webp",
                            title: "Forever Smiles",
                            description: "Caring for your smile.",
                          },
                        ];
                        updateContent({ heroSlides: next });
                        setSlidePage(Math.ceil(next.length / pageSize));
                      }}
                    >
                      <i className="fas fa-plus" /> Add Slide
                    </button>
                  </div>
                  {visibleSlides.map((s, localIdx) => {
                    const idx = slideStart + localIdx;
                    return (
                      <div key={idx} className="fs-admin-subcard" style={{ background: "#fff" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                          <strong>Slide #{idx + 1}</strong>
                          <button
                            type="button"
                            className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                            onClick={() =>
                              updateContent({ heroSlides: slides.filter((_, i) => i !== idx) })
                            }
                          >
                            Remove
                          </button>
                        </div>
                        <div className="fs-admin-grid-2">
                          <input
                            type="text"
                            className="fs-admin-input"
                            placeholder="Desktop Image"
                            value={s.desktop}
                            onChange={(e) => {
                              const next = [...slides];
                              next[idx] = { ...s, desktop: e.target.value };
                              updateContent({ heroSlides: next });
                            }}
                          />
                          <input
                            type="text"
                            className="fs-admin-input"
                            placeholder="Mobile Image"
                            value={s.mobile}
                            onChange={(e) => {
                              const next = [...slides];
                              next[idx] = { ...s, mobile: e.target.value };
                              updateContent({ heroSlides: next });
                            }}
                          />
                        </div>
                        <div className="fs-admin-grid-2" style={{ marginTop: "8px" }}>
                          <input
                            type="text"
                            className="fs-admin-input"
                            placeholder="Title (HTML)"
                            value={s.title}
                            onChange={(e) => {
                              const next = [...slides];
                              next[idx] = { ...s, title: e.target.value };
                              updateContent({ heroSlides: next });
                            }}
                          />
                          <input
                            type="text"
                            className="fs-admin-input"
                            placeholder="Description (HTML)"
                            value={s.description}
                            onChange={(e) => {
                              const next = [...slides];
                              next[idx] = { ...s, description: e.target.value };
                              updateContent({ heroSlides: next });
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  <AdminPagination
                    currentPage={safeSlidePage}
                    totalItems={slides.length}
                    pageSize={pageSize}
                    onPageChange={setSlidePage}
                  />
                </div>
              );
            })()}

            {pageType === "contact" && (
              <>
                <div className="fs-admin-grid-2">
                  <div className="fs-admin-field">
                    <label>Phones (comma-separated)</label>
                    <input
                      type="text"
                      className="fs-admin-input"
                      value={((content.phones as string[]) || []).join(", ")}
                      onChange={(e) =>
                        updateContent({
                          phones: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <div className="fs-admin-field">
                    <label>Clinic Email</label>
                    <input
                      type="email"
                      className="fs-admin-input"
                      value={String(content.email || "")}
                      onChange={(e) => updateContent({ email: e.target.value })}
                    />
                  </div>
                </div>
                <div className="fs-admin-field">
                  <label>Clinic Address Lines (one per line)</label>
                  <textarea
                    rows={3}
                    className="fs-admin-textarea"
                    value={((content.addressLines as string[]) || []).join("\n")}
                    onChange={(e) =>
                      updateContent({
                        addressLines: e.target.value.split("\n").map((s) => s.trim()),
                      })
                    }
                  />
                </div>
                <div className="fs-admin-field">
                  <label>Google Maps Embed URL</label>
                  <input
                    type="text"
                    className="fs-admin-input"
                    value={String(content.mapEmbedUrl || "")}
                    onChange={(e) => updateContent({ mapEmbedUrl: e.target.value })}
                  />
                </div>
              </>
            )}

            {pageType === "gallery" && (() => {
              const cases = (Array.isArray(content.beforeAfterCases)
                ? content.beforeAfterCases
                : []) as Array<{ title: string; before: string; after: string }>;
              const clinic = (Array.isArray(content.clinicImages)
                ? content.clinicImages
                : []) as Array<{ src: string; alt: string }>;

              const caseSize = 3;
              const safeCasePage = Math.min(casePage, Math.max(1, Math.ceil(cases.length / caseSize)));
              const caseStart = (safeCasePage - 1) * caseSize;
              const visibleCases = cases.slice(caseStart, caseStart + caseSize);

              const clinicSize = 4;
              const safeClinicPage = Math.min(clinicPage, Math.max(1, Math.ceil(clinic.length / clinicSize)));
              const clinicStart = (safeClinicPage - 1) * clinicSize;
              const visibleClinic = clinic.slice(clinicStart, clinicStart + clinicSize);

              return (
                <>
                  <div className="fs-admin-subcard">
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <strong>Before &amp; After Cases ({cases.length})</strong>
                      <button
                        type="button"
                        className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                        onClick={() => {
                          const next = [...cases, { title: "New Case", before: "", after: "" }];
                          updateContent({ beforeAfterCases: next });
                          setCasePage(Math.ceil(next.length / caseSize));
                        }}
                      >
                        <i className="fas fa-plus" /> Add Case
                      </button>
                    </div>
                    {visibleCases.map((c, localIdx) => {
                      const idx = caseStart + localIdx;
                      return (
                        <div key={idx} className="fs-admin-subcard" style={{ background: "#fff" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                            <strong>Case #{idx + 1}</strong>
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                              onClick={() =>
                                updateContent({
                                  beforeAfterCases: cases.filter((_, i) => i !== idx),
                                })
                              }
                            >
                              Remove
                            </button>
                          </div>
                          <input
                            type="text"
                            className="fs-admin-input"
                            style={{ marginBottom: "8px" }}
                            value={c.title}
                            onChange={(e) => {
                              const next = [...cases];
                              next[idx] = { ...c, title: e.target.value };
                              updateContent({ beforeAfterCases: next });
                            }}
                          />
                          <div className="fs-admin-grid-2">
                            <input
                              type="text"
                              className="fs-admin-input"
                              placeholder="Before image URL"
                              value={c.before}
                              onChange={(e) => {
                                const next = [...cases];
                                next[idx] = { ...c, before: e.target.value };
                                updateContent({ beforeAfterCases: next });
                              }}
                            />
                            <input
                              type="text"
                              className="fs-admin-input"
                              placeholder="After image URL"
                              value={c.after}
                              onChange={(e) => {
                                const next = [...cases];
                                next[idx] = { ...c, after: e.target.value };
                                updateContent({ beforeAfterCases: next });
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                    <AdminPagination
                      currentPage={safeCasePage}
                      totalItems={cases.length}
                      pageSize={caseSize}
                      onPageChange={setCasePage}
                    />
                  </div>

                  <div className="fs-admin-subcard">
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <strong>Clinic Photos ({clinic.length})</strong>
                      <button
                        type="button"
                        className="fs-admin-btn fs-admin-btn-outline fs-admin-btn-sm"
                        onClick={() => {
                          const next = [...clinic, { src: "", alt: "Clinic Photo" }];
                          updateContent({ clinicImages: next });
                          setClinicPage(Math.ceil(next.length / clinicSize));
                        }}
                      >
                        <i className="fas fa-plus" /> Add Photo
                      </button>
                    </div>
                    {visibleClinic.map((img, localIdx) => {
                      const idx = clinicStart + localIdx;
                      return (
                        <div key={idx} className="fs-admin-grid-2" style={{ marginBottom: "8px" }}>
                          <input
                            type="text"
                            className="fs-admin-input"
                            placeholder="Image URL"
                            value={img.src}
                            onChange={(e) => {
                              const next = [...clinic];
                              next[idx] = { ...img, src: e.target.value };
                              updateContent({ clinicImages: next });
                            }}
                          />
                          <div style={{ display: "flex", gap: "8px" }}>
                            <input
                              type="text"
                              className="fs-admin-input"
                              placeholder="Alt text"
                              value={img.alt}
                              onChange={(e) => {
                                const next = [...clinic];
                                next[idx] = { ...img, alt: e.target.value };
                                updateContent({ clinicImages: next });
                              }}
                            />
                            <button
                              type="button"
                              className="fs-admin-btn fs-admin-btn-danger fs-admin-btn-sm"
                              onClick={() =>
                                updateContent({
                                  clinicImages: clinic.filter((_, i) => i !== idx),
                                })
                              }
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      );
                    })}
                    <AdminPagination
                      currentPage={safeClinicPage}
                      totalItems={clinic.length}
                      pageSize={clinicSize}
                      onPageChange={setClinicPage}
                    />
                  </div>
                </>
              );
            })()}

            {["about", "our-services", "technologies", "testimonial-videos", "blog-index", "thankyou"].includes(pageType) && (
              <p style={{ color: "#557069", fontSize: "13.5px" }}>
                Use <strong>Hero &amp; Basics</strong>, <strong>FAQs</strong>, or{" "}
                <strong>Raw JSON</strong> tabs above to customize all sections of this page.
              </p>
            )}
          </>
        )}

        {subTab === "faqs" && hasFaqs && (
          <>
            <div className="fs-admin-grid-2">
              <div className="fs-admin-field">
                <label>FAQ Heading</label>
                <input
                  type="text"
                  className="fs-admin-input"
                  value={String(content.faqTitle || "FAQ")}
                  onChange={(e) => updateContent({ faqTitle: e.target.value })}
                />
              </div>
              <div className="fs-admin-field">
                <label>FAQ Subtitle</label>
                <input
                  type="text"
                  className="fs-admin-input"
                  value={String(content.faqSubtitle || "")}
                  onChange={(e) => updateContent({ faqSubtitle: e.target.value })}
                />
              </div>
            </div>
            <FaqListEditor
              faqs={currentFaqs}
              onChange={(nextFaqs) => updateContent({ faqs: nextFaqs })}
            />
          </>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "18px",
            flexWrap: "wrap",
            gap: "12px",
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
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            Published
          </label>

          <button
            type="submit"
            className="fs-admin-btn fs-admin-btn-primary"
            disabled={saving}
          >
            <i className="fas fa-save" />
            {saving ? "Saving..." : "Save Page Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

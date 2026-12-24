import type { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Website Audit & Update Status | Forever Smiles",
  description:
    "Implementation status of the Forever Smiles website audit: completed technical/SEO fixes and pending business or compliance items.",
  robots: {
    index: false,
    follow: false,
  },
};

type AuditItem = {
  id: string;
  priority: string;
  area: "Technical" | "SEO" | "Content" | "Security" | "Compliance" | "Operations";
  title: string;
  details: string;
  targetPath?: string;
};

const DONE_ITEMS: AuditItem[] = [
  {
    id: "priority-1",
    priority: "Priority 1",
    area: "SEO",
    title: "308 Permanent Redirects for Legacy & Search Console 404 URLs (20+ Mapped)",
    details:
      "Redirected /best-dental-clinic-in-ludhiana/ → /, /best-dental-clinic-in-raikot/ → /, /dental-aligners/ → /dental-aligners-invisalign, /book-appointment/ → /contact-us, /a-guide-to-teeth-cleaning-equipment/ → /general-dentistry, /category/smile/ → /blog, plus all Google Search Console 404s (.php/.html legacy pages, old articles, and /tag/* archives).",
  },
  {
    id: "priority-3-figures",
    priority: "Priority 3",
    area: "Content",
    title: "Unified Review Count, Experience & Clinic Name",
    details:
      "Standardized Google reviews to 671 across Hero, stats, testimonials, and About (replacing conflicting 481), aligned years of experience to 15+ (replacing conflicting 25+ in About stats), and corrected 'Forever Smile' → 'Forever Smiles'.",
  },
  {
    id: "priority-3-copy",
    priority: "Priority 3",
    area: "Content",
    title: "Fixed Service Typo & Raw Contact Form Labels",
    details:
      "Corrected 'Invisaligners' → 'Invisalign clear aligners' on Our Services and replaced raw dropdown labels ('-adult' / '-kids') with readable labels ('— Adults' / '— Kids').",
  },
  {
    id: "priority-4",
    priority: "Priority 4",
    area: "Content",
    title: "Fixed Wrong City in Homepage FAQ",
    details:
      "Replaced 'best Clinic in Jalandhar' in the Homepage FAQ with 'Forever Smiles in Mullanpur Dakha, Ludhiana'.",
  },
  {
    id: "priority-5-schema",
    priority: "Priority 5",
    area: "SEO",
    title: "Corrected Homepage Structured Data & Local Listing Details",
    details:
      "Updated MedicalOrganization/Dentist clinic name, single primary telephone (+919888855333), address wording, Instagram sameAs URLs matching the footer, and aligned geo coordinates (30.8495303, 75.6823554) to the Contact map pin. Removed the erroneous About Us BreadcrumbList on /.",
  },
  {
    id: "priority-5-hours",
    priority: "Priority 5",
    area: "Content",
    title: "Added Opening Hours to Contact Page",
    details:
      "Added a visible Opening Hours card (Monday – Saturday: 10:00 AM – 6:00 PM, Sunday: Closed) on /contact-us so it matches structured data.",
    targetPath: "/contact-us",
  },
  {
    id: "priority-6-privacy",
    priority: "Priority 6",
    area: "Technical",
    title: "Added Privacy Policy Page & Form Consent Checkboxes",
    details:
      "Created /privacy-policy (indexed in sitemap.xml and linked in the footer) and added a required Privacy Policy notice + consent checkbox across Homepage, Contact, and Blog consultation forms.",
    targetPath: "/privacy-policy",
  },
  {
    id: "priority-7-meta",
    priority: "Priority 7",
    area: "SEO",
    title: "Fixed Missing, Duplicated & Oversized Meta Tags",
    details:
      "Shortened Homepage title (56 chars) and description (140 chars), added missing meta description on /technologies, and replaced the duplicated root-canal description on /2026-dental-technology-trends-patients-should-know-about.",
    targetPath: "/technologies",
  },
  {
    id: "priority-7-og",
    priority: "Priority 7",
    area: "SEO",
    title: "Added og:image Across All Public Pages",
    details:
      "Populated og:image metadata for all 33 SEO routes with automatic fallback to blog hero images and default clinic hero imagery for social & WhatsApp previews.",
  },
  {
    id: "priority-7-hindi",
    priority: "Priority 7",
    area: "SEO",
    title: "Fixed Hindi Post HTML Language Attribute (lang='hi')",
    details:
      "Added dynamic language detection in root layout so the Hindi gum-bleeding article serves <html lang='hi'> instead of 'en'.",
    targetPath:
      "/are-you-troubled-by-the-problem-of-bleeding-and-pain-in-gums-know-the-ways-to-get-rid-of-it-from-the-doctor",
  },
  {
    id: "priority-7-article-schema",
    priority: "Priority 7",
    area: "SEO",
    title: "Added BlogPosting JSON-LD Schema & Named Dentist Authors",
    details:
      "Replaced generic 'Foreversmiles' author labels with reviewing specialists (Dr. Itanshu Goel / Dr. Shifali Goel, BDS, MDS) and added dynamic BlogPosting schema in <head> for every blog article.",
    targetPath: "/blog",
  },
  {
    id: "priority-8-webp",
    priority: "Priority 8",
    area: "Technical",
    title: "Compressed Largest PNG Banners to WebP",
    details:
      "Converted blogbanner.png (1.0 MB → 58 KB .webp) and 8-ways-to-maintain-dentures.png (561 KB → 52 KB .webp) and updated all page & blog references.",
  },
  {
    id: "priority-8-dots",
    priority: "Priority 8",
    area: "Technical",
    title: "Enlarged Carousel Dot Tap Targets to 24px",
    details:
      "Updated .fs-carousel-dot interactive button bounds to 24px × 24px minimum for comfortable mobile tapping while preserving visual dot styling.",
  },
  {
    id: "priority-8-headers",
    priority: "Priority 8",
    area: "Security",
    title: "Added HSTS, CSP & Security Headers; Removed Next.js Banner",
    details:
      "Configured Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and poweredByHeader: false (removes X-Powered-By).",
  },
  {
    id: "baseline-good",
    priority: "Baseline Verified",
    area: "SEO",
    title: "Sitemap, Canonicals, Single H1s, Lighthouse Speed & Dynamic FAQ Schema",
    details:
      "Verified already passing in audit: dynamic /sitemap.xml, /robots.txt, /llms.txt, canonical tags, one H1 per page, zero broken internal links, dynamic <head> FAQPage schema, and 95–99 Lighthouse scores.",
    targetPath: "/sitemap.xml",
  },
];

const PENDING_ITEMS: AuditItem[] = [
  {
    id: "pending-compliance",
    priority: "Priority 2",
    area: "Compliance",
    title: "Dental Advertising Rules & Ethics Review (NDC Advisory Oct 2026)",
    details:
      "Legal / State Dental Council decision required before removing, rewording, or keeping patient testimonial videos (/testimonial-videos), before-and-after photos (/gallery), and 'best dental clinic' superiority claims (including regional city phrasing such as Jagraon / Raikot on About & blog copy).",
    targetPath: "/testimonial-videos",
  },
  {
    id: "pending-email",
    priority: "Priority 6",
    area: "Operations",
    title: "Switch From Personal Gmail to Clinic Domain Email",
    details:
      "Provision a clinic-domain mailbox (for example care@foreversmiles.in), then update Footer, Contact page (/admin), and SMTP MAIL_TO in server environment config from dritanshu@gmail.com.",
    targetPath: "/contact-us",
  },
  {
    id: "pending-verify-claims",
    priority: "Priority 3 & 5",
    area: "Operations",
    title: "Confirm Final GBP Map Pin, Review Count & Years of Experience",
    details:
      "Verify against your live Google Business Profile that coordinates (30.8495303, 75.6823554), 671 reviews, and 15+ years of experience match your official clinic records (editable anytime via /admin).",
  },
  {
    id: "pending-form-test",
    priority: "Scope Check",
    area: "Operations",
    title: "Submit a Live Production Test Enquiry",
    details:
      "Submit one end-to-end appointment enquiry on the live domain (with Cloudflare Turnstile active) to confirm email delivery reaches the clinic inbox.",
    targetPath: "/contact-us",
  },
  {
    id: "pending-gsc",
    priority: "Priority 1 Follow-up",
    area: "SEO",
    title: "Verify Search Console Validation & Check Remaining 16th URL",
    details:
      "Re-run URL Inspection / Validate Fix in Google Search Console for the 15 reported 404s (now permanently redirected) and confirm the remaining item out of 16 on page 2.",
  },
];

const SEO_CHECKLIST = [
  { label: "Audit & Search Console 404 URLs redirected (308)", status: "Done" },
  { label: "Homepage title (56 chars) & meta description (140 chars) trimmed", status: "Done" },
  { label: "/technologies meta description added", status: "Done" },
  { label: "2026 Tech Trends post duplicated description replaced", status: "Done" },
  { label: "og:image sharing tags configured across all 33 routes", status: "Done" },
  { label: "Hindi bleeding-gums post marked lang='hi'", status: "Done" },
  { label: "BlogPosting JSON-LD + named dentist authors added", status: "Done" },
  { label: "Homepage Dentist geo, address, single phone, Instagram & BreadcrumbList fixed", status: "Done" },
  { label: "Dynamic sitemap.xml, robots.txt, llms.txt & FAQPage schema", status: "Done" },
  { label: "Google Search Console check for any remaining old 404s", status: "Pending" },
] as const;

export default function AuditUpdateStatusPage() {
  return (
    <main style={{ background: "#F5F7F6", paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "1140px" }}>
        {/* Header Hero Card */}
        <section
          style={{
            background: "linear-gradient(135deg, #001F1A 0%, #003A30 65%, #1E463A 100%)",
            color: "#FFFFFF",
            borderRadius: "20px",
            padding: "36px 32px",
            marginBottom: "28px",
            boxShadow: "0 18px 40px rgba(0, 31, 26, 0.14)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: "#C7E738",
              color: "#003A30",
              fontWeight: 700,
              fontSize: "12px",
              letterSpacing: "1px",
              textTransform: "uppercase",
              padding: "5px 12px",
              borderRadius: "999px",
              marginBottom: "14px",
            }}
          >
            Audit Tracker · Dec 23–24, 2026
          </span>
          <h1
            className="heading white nocenter"
            style={{ marginBottom: "12px", fontSize: "clamp(28px, 3.6vw, 40px)" }}
          >
            Website Audit &amp; Implementation Status
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.88)",
              fontSize: "16px",
              lineHeight: 1.6,
              maxWidth: "780px",
              marginBottom: "24px",
            }}
          >
            Live checklist tracking every technical, SEO, security, content, and
            compliance pointer from the Forever Smiles Website Audit.
          </p>

          {/* Summary KPI Row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "14px",
            }}
          >
            <a
              href="#done-section"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(199,231,56,0.45)",
                borderRadius: "14px",
                padding: "16px 18px",
                textDecoration: "none",
                color: "#FFFFFF",
              }}
            >
              <div style={{ fontSize: "12px", opacity: 0.85, textTransform: "uppercase" }}>
                Done (Fixed)
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, color: "#C7E738" }}>
                {DONE_ITEMS.length}
              </div>
            </a>

            <a
              href="#pending-section"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(251,191,36,0.5)",
                borderRadius: "14px",
                padding: "16px 18px",
                textDecoration: "none",
                color: "#FFFFFF",
              }}
            >
              <div style={{ fontSize: "12px", opacity: 0.85, textTransform: "uppercase" }}>
                Pending Actions
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, color: "#FBBF24" }}>
                {PENDING_ITEMS.length}
              </div>
            </a>

            <a
              href="#seo-section"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.22)",
                borderRadius: "14px",
                padding: "16px 18px",
                textDecoration: "none",
                color: "#FFFFFF",
              }}
            >
              <div style={{ fontSize: "12px", opacity: 0.85, textTransform: "uppercase" }}>
                SEO Items Done
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, color: "#FFFFFF" }}>
                9 / {SEO_CHECKLIST.length}
              </div>
            </a>
          </div>
        </section>

        {/* SEO Section */}
        <section
          id="seo-section"
          style={{
            background: "#FFFFFF",
            borderRadius: "18px",
            padding: "28px 26px",
            marginBottom: "28px",
            border: "1px solid #DCE5E1",
            boxShadow: "0 8px 24px rgba(0, 31, 26, 0.05)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "18px",
            }}
          >
            <h2 className="heading nocenter" style={{ margin: 0, fontSize: "28px" }}>
              SEO Section Status
            </h2>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 700,
                background: "#ECFDF5",
                color: "#065F46",
                padding: "6px 12px",
                borderRadius: "999px",
              }}
            >
              9 Done · 1 External Check Pending
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "12px",
            }}
          >
            {SEO_CHECKLIST.map((item) => {
              const isDone = item.status === "Done";
              return (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    background: isDone ? "#F8FBF9" : "#FFFBEB",
                    border: `1px solid ${isDone ? "#D4E8DC" : "#FDE68A"}`,
                    fontSize: "14px",
                    lineHeight: 1.45,
                  }}
                >
                  <span style={{ color: "#003A30", fontWeight: 600 }}>{item.label}</span>
                  <span
                    style={{
                      flexShrink: 0,
                      fontSize: "12px",
                      fontWeight: 700,
                      padding: "3px 10px",
                      borderRadius: "999px",
                      background: isDone ? "#C7E738" : "#FEF3C7",
                      color: isDone ? "#003A30" : "#92400E",
                    }}
                  >
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Completed / Done Section */}
        <section id="done-section" style={{ marginBottom: "34px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "16px",
            }}
          >
            <h2 className="heading nocenter" style={{ margin: 0, fontSize: "28px" }}>
              Completed Pointers ({DONE_ITEMS.length})
            </h2>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 700,
                background: "#C7E738",
                color: "#003A30",
                padding: "6px 12px",
                borderRadius: "999px",
              }}
            >
              Implemented &amp; Verified
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "16px",
            }}
          >
            {DONE_ITEMS.map((item) => (
              <article
                key={item.id}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "20px",
                  border: "1px solid #DCE5E1",
                  boxShadow: "0 6px 18px rgba(0, 31, 26, 0.04)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        padding: "3px 9px",
                        borderRadius: "999px",
                        background: "#EEF5F1",
                        color: "#003A30",
                      }}
                    >
                      {item.priority}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "3px 9px",
                        borderRadius: "999px",
                        background: "#F1F5F9",
                        color: "#334155",
                      }}
                    >
                      {item.area}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      padding: "3px 10px",
                      borderRadius: "999px",
                      background: "#DCFCE7",
                      color: "#166534",
                    }}
                  >
                    Done
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--ff-heading)",
                    fontSize: "19px",
                    lineHeight: 1.3,
                    color: "#003A30",
                    margin: 0,
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.6,
                    color: "#334E47",
                    margin: 0,
                  }}
                >
                  {item.details}
                </p>

                {item.targetPath && (
                  <div style={{ marginTop: "auto", paddingTop: "6px" }}>
                    <Link
                      href={item.targetPath}
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#003A30",
                        textDecoration: "underline",
                      }}
                    >
                      View Page →
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Pending Section */}
        <section id="pending-section">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "16px",
            }}
          >
            <h2 className="heading nocenter" style={{ margin: 0, fontSize: "28px" }}>
              Pending Section — Clinic &amp; Legal Actions ({PENDING_ITEMS.length})
            </h2>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 700,
                background: "#FEF3C7",
                color: "#92400E",
                padding: "6px 12px",
                borderRadius: "999px",
              }}
            >
              Needs Confirmation / External Setup
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "16px",
            }}
          >
            {PENDING_ITEMS.map((item) => (
              <article
                key={item.id}
                style={{
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "20px",
                  border: "1px solid #FDE68A",
                  boxShadow: "0 6px 18px rgba(0, 31, 26, 0.04)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        padding: "3px 9px",
                        borderRadius: "999px",
                        background: "#FEF3C7",
                        color: "#92400E",
                      }}
                    >
                      {item.priority}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "3px 9px",
                        borderRadius: "999px",
                        background: "#F1F5F9",
                        color: "#334155",
                      }}
                    >
                      {item.area}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      padding: "3px 10px",
                      borderRadius: "999px",
                      background: "#FFEDD5",
                      color: "#9A3412",
                    }}
                  >
                    Pending
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--ff-heading)",
                    fontSize: "19px",
                    lineHeight: 1.3,
                    color: "#003A30",
                    margin: 0,
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.6,
                    color: "#334E47",
                    margin: 0,
                  }}
                >
                  {item.details}
                </p>

                {item.targetPath && (
                  <div style={{ marginTop: "auto", paddingTop: "6px" }}>
                    <Link
                      href={item.targetPath}
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#003A30",
                        textDecoration: "underline",
                      }}
                    >
                      Inspect Related Page →
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

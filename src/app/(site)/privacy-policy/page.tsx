import "@/styles/pages/blog-details.css";
import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HtmlContent } from "@/components/HtmlContent";
import { DEFAULT_PRIVACY_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("privacy-policy");
}

export default async function PrivacyPolicyPage() {
  const content = await getPageContent("privacy-policy", DEFAULT_PRIVACY_CONTENT);

  return (
    <>
      <section className="about-banner">
        <img
          src={content.bannerImage}
          alt={content.bannerTitle}
          className="about-banner-img"
        />
        <div className="bannerContent">
          <h1 className="about-banner-title">{content.bannerTitle}</h1>
          {content.bannerDescription && (
            <p className="about-banner-para">{content.bannerDescription}</p>
          )}
        </div>
      </section>

      <main className="main-container">
        <section style={{ padding: "var(--section-padding) 0" }}>
          <div className="container" style={{ maxWidth: "920px" }}>
            {content.lastUpdated && (
              <p
                style={{
                  fontSize: "14px",
                  color: "#4a635d",
                  marginBottom: "22px",
                  fontWeight: 600,
                }}
              >
                Last Updated: {content.lastUpdated}
              </p>
            )}
            <HtmlContent className="blog-detail-body" html={content.bodyHtml} />
          </div>
        </section>

        {(content.faqs?.length || 0) > 0 && (
          <section className="faq-section about" id="faq">
            <div className="container">
              <h2 className="heading">{content.faqTitle || "FAQ"}</h2>
              {content.faqSubtitle && (
                <p
                  className="faq-subtitle"
                  style={{ textAlign: "center", marginBottom: "24px" }}
                >
                  {content.faqSubtitle}
                </p>
              )}
              <FaqAccordion items={content.faqs || []} />
            </div>
          </section>
        )}
      </main>
    </>
  );
}

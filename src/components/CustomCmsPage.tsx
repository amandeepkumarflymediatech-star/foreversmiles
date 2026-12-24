import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/styles/pages/about.css";
import "@/styles/pages/blog-details.css";
import React from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HtmlContent } from "@/components/HtmlContent";
import { JsonLd } from "@/components/JsonLd";
import type { CustomPageContent } from "@/data/corePagesDefaults";

export function CustomCmsPage({
  content,
  jsonLd = [],
}: {
  content: CustomPageContent;
  jsonLd?: unknown[];
}) {
  return (
    <>
      <JsonLd schemas={jsonLd} />

      <section className="about-banner">
        <img
          src={content.bannerImage || "/assets/images/about-page-bg.webp"}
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

      <main className="about-main">
        {content.bodyHtml && (
          <section className="about-results-section">
            <div className="container about-results-wrap">
              <HtmlContent className="blog-detail-body" html={content.bodyHtml} />
            </div>
          </section>
        )}

        {content.faqs.length > 0 && (
          <section className="faq-section about" id="faq">
            <div className="container">
              <h2 className="heading">{content.faqTitle || "FAQ"}</h2>
              {content.faqSubtitle && (
                <p className="faq-subtitle" style={{ textAlign: "center", marginBottom: "24px" }}>
                  {content.faqSubtitle}
                </p>
              )}
              <FaqAccordion items={content.faqs} />
            </div>
          </section>
        )}
      </main>
    </>
  );
}

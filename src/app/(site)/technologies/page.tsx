import "@/styles/pages/technologies.css";
import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { DEFAULT_TECHNOLOGIES_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("technologies");
}

export default async function TechnologiesPage() {
  const content = await getPageContent("technologies", DEFAULT_TECHNOLOGIES_CONTENT);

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
          <p className="about-banner-para">{content.bannerDescription}</p>
        </div>
      </section>

      <main className="tech-main">
        <section className="technology-showcase" id="technology-showcase">
          <div className="container">
            <div className="technology-showcase-grid">
              {content.cards.map((card, idx) => (
                <article key={idx} className="technology-showcase-card">
                  <h2 className="technology-showcase-title">{card.title}</h2>
                  {card.badge && (
                    <span className="technology-showcase-badge">{card.badge}</span>
                  )}
                  <p className="technology-showcase-text">{card.description}</p>
                  {card.badgeExtra && (
                    <span
                      className="technology-showcase-badge"
                      style={{ marginTop: "20px" }}
                    >
                      {card.badgeExtra}
                    </span>
                  )}
                  {card.descriptionExtra && (
                    <p className="technology-showcase-text">
                      {card.descriptionExtra}
                    </p>
                  )}
                  <div className="technology-showcase-visual">
                    <img
                      src={card.image}
                      alt={card.alt}
                      className="technology-showcase-image"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section>
          <svg
            className="service-curve"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            <path d="M0,180 C300,0 900,0 1200,180 Z" fill="#fff" />
          </svg>
        </section>

        <TestimonialsSection variantClass="tech" />

        {content.faqs.length > 0 && (
          <section className="faq-section tech" id="faq">
            <div className="container">
              <h2 className="faq-title">{content.faqTitle || "FAQ"}</h2>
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

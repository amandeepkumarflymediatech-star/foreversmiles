import "@/styles/pages/services.css";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServicesExperienceTabs } from "@/components/ServicesExperienceTabs";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { DEFAULT_OUR_SERVICES_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("our-services");
}

export default async function OurServicesPage() {
  const content = await getPageContent("our-services", DEFAULT_OUR_SERVICES_CONTENT);

  return (
    <>
      <section className="service-hero-split">
        <div className="container">
          <div className="service-hero-grid">
            <div className="service-hero-text">
              <h1 className="service-hero-title">{content.heroTitle}</h1>
              <p className="service-hero-para">{content.heroDescription}</p>
              <div className="service-hero-actions">
                <Link href="/contact-us" className="btn btn-primary">
                  Book An Appointment
                </Link>
              </div>
            </div>
            <div className="service-hero-media">
              <div className="service-hero-image-wrap">
                <img
                  src={content.heroImage}
                  alt={content.heroTitle}
                  className="service-hero-img"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="service-main">
        <ServicesExperienceTabs />

        <section>
          <svg
            className="service-curve"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            <path d="M0,180 C300,0 900,0 1200,180 Z" fill="#fff" />
          </svg>
        </section>

        <TestimonialsSection variantClass="service" />

        {content.faqs.length > 0 && (
          <section className="faq-section" id="faq">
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

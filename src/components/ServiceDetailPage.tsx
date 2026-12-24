import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/styles/pages/service-detail.css";
import Link from "next/link";
import React from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HtmlContent } from "@/components/HtmlContent";
import { JsonLd } from "@/components/JsonLd";
import type { ServicePageData } from "@/data/servicesData";

export function ServiceDetailPage({
  service,
  jsonLd = [],
}: {
  service: ServicePageData;
  jsonLd?: unknown[];
}) {
  return (
    <>
      <JsonLd schemas={jsonLd} />

      <section className="service-hero-split">
        <div className="container">
          <div className="service-hero-grid">
            <div className="service-hero-text">
              <h1 className="service-hero-title">{service.hero.title}</h1>
              <p className="service-hero-para">{service.hero.description}</p>
              <div className="service-hero-actions">
                {service.hero.actions.map((act, idx) => (
                  <Link key={idx} href={act.href} className={act.className}>
                    {act.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="service-hero-media">
              <div className="service-hero-image-wrap">
                <img
                  src={service.hero.image}
                  alt={service.hero.imageAlt}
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

      <main className="about-main">
        <HtmlContent html={service.bodySectionsHtml} />

        {service.faqs.length > 0 && (
          <section className="faq-section about" id="faq">
            <div className="container">
              <div
                className="faq-header"
                style={{ textAlign: "center", marginBottom: "36px" }}
              >
                <h2 className="heading" style={{ marginBottom: "12px" }}>
                  {service.faqTitle}
                </h2>
                {service.faqSubtitle && (
                  <p className="faq-subtitle">{service.faqSubtitle}</p>
                )}
              </div>

              <FaqAccordion items={service.faqs} />
            </div>
          </section>
        )}
      </main>
    </>
  );
}

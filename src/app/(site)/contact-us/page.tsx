import "@/styles/pages/contact.css";
import type { Metadata } from "next";
import React from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  ClockIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";
import { InquiryForm } from "@/components/InquiryForm";
import { DEFAULT_CONTACT_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("contact-us");
}

export default async function ContactUsPage() {
  const content = await getPageContent("contact-us", DEFAULT_CONTACT_CONTENT);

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

      <main>
        <section className="contact-info-section" id="contact-connect">
          <div className="container contact-info-wrap">
            <div className="contact-connect-cards">
              <article className="contact-connect-card">
                <span className="contact-connect-icon" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <div className="contact-connect-card-body">
                  <h3 className="contact-connect-card-title">Contact No.</h3>
                  <p className="contact-connect-card-text">Feel free to contact us</p>
                  {content.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="contact-connect-card-link"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </article>

              <article className="contact-connect-card">
                <span className="contact-connect-icon" aria-hidden="true">
                  <EnvelopeIcon />
                </span>
                <div className="contact-connect-card-body">
                  <h3 className="contact-connect-card-title">Email Id</h3>
                  <a href={`mailto:${content.email}`} className="contact-connect-card-link">
                    {content.email}
                  </a>
                </div>
              </article>

              <article className="contact-connect-card">
                <span className="contact-connect-icon" aria-hidden="true">
                  <MapPinIcon />
                </span>
                <div className="contact-connect-card-body">
                  <h3 className="contact-connect-card-title">Address Info.</h3>
                  <p className="contact-connect-card-text">
                    {content.addressLines.map((line, idx) => (
                      <React.Fragment key={idx}>
                        {line}
                        {idx < content.addressLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </article>

              <article className="contact-connect-card">
                <span className="contact-connect-icon" aria-hidden="true">
                  <ClockIcon />
                </span>
                <div className="contact-connect-card-body">
                  <h3 className="contact-connect-card-title">Opening Hours</h3>
                  <p className="contact-connect-card-text">
                    {(
                      content.hoursLines && content.hoursLines.length > 0
                        ? content.hoursLines
                        : [
                            "Monday – Saturday: 10:00 AM – 6:00 PM",
                            "Sunday: Closed",
                          ]
                    ).map((line, idx, arr) => (
                      <React.Fragment key={idx}>
                        {line}
                        {idx < arr.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-form-section">
          <div className="container">
            <div className="contact-connect-form-wrap">
              <h2 className="heading">{content.formHeading}</h2>
              <p className="contact-connect-description">{content.formDescription}</p>

              <InquiryForm variant="contact" />
            </div>
          </div>
        </section>

        <section
          className="contact-map-section"
          style={{ background: "#F5F5F5", padding: "0 0 var(--section-padding)" }}
        >
          <div className="container">
            <div
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid #CCCCCCB2",
                boxShadow: "0px 20px 40px 0px #00000014",
                background: "#fff",
              }}
            >
              <iframe
                src={content.mapEmbedUrl}
                width="100%"
                height="450"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Forever Smiles Dental Clinic Location Map"
              />
            </div>
          </div>
        </section>

        {(content.faqs?.length || 0) > 0 && (
          <section className="faq-section about" id="faq">
            <div className="container">
              <h2 className="heading">{content.faqTitle || "FAQ"}</h2>
              {content.faqSubtitle && (
                <p className="faq-subtitle" style={{ textAlign: "center", marginBottom: "24px" }}>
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

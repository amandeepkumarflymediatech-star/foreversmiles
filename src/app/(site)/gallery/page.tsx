import "@/styles/pages/gallery.css";
import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GalleryClient } from "@/components/GalleryClient";
import { DEFAULT_GALLERY_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("gallery");
}

export default async function GalleryPage() {
  const content = await getPageContent("gallery", DEFAULT_GALLERY_CONTENT);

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
        </div>
      </section>

      <main>
        <GalleryClient
          beforeAfterCases={content.beforeAfterCases}
          clinicImages={content.clinicImages}
        />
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

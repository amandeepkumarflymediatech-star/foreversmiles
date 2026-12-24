import "@/styles/pages/gallery.css";
import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TestimonialVideosClient } from "@/components/TestimonialVideosClient";
import { DEFAULT_TESTIMONIAL_VIDEOS_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("testimonial-videos");
}

export default async function TestimonialVideosPage() {
  const content = await getPageContent("testimonial-videos", DEFAULT_TESTIMONIAL_VIDEOS_CONTENT);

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
        <section className="gallery-section" id="testimonial-videos-section">
          <div className="container">
            <TestimonialVideosClient videos={content.videos} />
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

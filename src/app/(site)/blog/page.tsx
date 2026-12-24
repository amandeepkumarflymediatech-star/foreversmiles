import "@/styles/pages/blogs.css";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EnvelopeIcon, EyeIcon } from "@/components/Icons";
import { DEFAULT_BLOG_INDEX_CONTENT } from "@/data/corePagesDefaults";
import {
  getAllPublishedBlogs,
  getDynamicPageMetadata,
  getPageContent,
} from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("blog");
}

export default async function BlogIndexPage() {
  const [blogs, content] = await Promise.all([
    getAllPublishedBlogs(),
    getPageContent("blog", DEFAULT_BLOG_INDEX_CONTENT),
  ]);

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
        <section className="blogs-feature" id="blogs-feature">
          <div className="container">
            <div className="blogs-feature-grid">
              {blogs.map((card) => (
                <article key={card.slug} className="blogs-feature-card">
                  <div className="blogs-feature-image-wrap">
                    <img
                      src={card.heroImage || "/assets/images/blogbanner.webp"}
                      alt={card.heroAlt || card.title}
                      className="blogs-feature-image"
                    />
                    <span className="blogs-feature-date">
                      <EnvelopeIcon /> {card.dateText}
                    </span>
                  </div>
                  <div className="blogs-feature-content">
                    <h2 className="blogs-feature-title">{card.title}</h2>
                    <p className="blogs-feature-text">{card.excerpt}</p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        width: "100%",
                        flexWrap: "wrap",
                        marginTop: "10px",
                      }}
                    >
                      <Link
                        href={`/${card.slug}`}
                        className="blogs-feature-btn"
                        style={{ marginTop: 0 }}
                      >
                        Read More
                      </Link>
                      <span className="blogs-feature-views">
                        <EyeIcon />
                        <span>
                          {`${(card.viewCount || 0).toLocaleString()} ${(card.viewCount || 0) === 1 ? "View" : "Views"}`}
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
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

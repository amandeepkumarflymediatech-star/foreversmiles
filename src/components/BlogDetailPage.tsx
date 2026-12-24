import "@/styles/pages/blog-details.css";
import Link from "next/link";
import React from "react";
import { BlogShareButton } from "@/components/BlogShareButton";
import { BlogViewTracker } from "@/components/BlogViewTracker";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HtmlContent } from "@/components/HtmlContent";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import type { BlogPostData } from "@/data/blogsData";

export function BlogDetailPage({
  post,
  jsonLd = [],
}: {
  post: BlogPostData;
  jsonLd?: unknown[];
}) {
  return (
    <>
      <JsonLd schemas={jsonLd} />

      <main className="main-container">
        <section className="blog-detail-page" id="blog-detail">
          <div className="container">
            <div className="blog-detail-layout">
              <article className="blog-detail-content">
                <h1 className="heading nocenter">{post.title}</h1>

                <div className="blog-detail-meta">
                  <div className="blog-author">
                    <img
                      src={post.authorAvatar}
                      alt="Author"
                      className="blog-author-avatar"
                    />
                    <span>{post.authorName}</span>
                  </div>
                  <span className="blog-meta-divider" aria-hidden="true" />
                  <time dateTime={post.datetime}>{post.dateText}</time>
                  <span className="blog-meta-divider" aria-hidden="true" />
                  <BlogViewTracker slug={post.slug} initialViews={post.viewCount || 0} />
                  <BlogShareButton title={post.title} />
                </div>

                {post.heroImage && (
                  <figure className="blog-detail-hero">
                    <img src={post.heroImage} alt={post.heroAlt} />
                  </figure>
                )}

                <HtmlContent className="blog-detail-body" html={post.bodyHtml} />

                {(post.faqs?.length || 0) > 0 && (
                  <section
                    className="faq-section about"
                    id="faq"
                    style={{ marginTop: "36px", padding: "28px 0 8px" }}
                  >
                    <h2 className="heading nocenter" style={{ marginBottom: "10px" }}>
                      {post.faqTitle || "Frequently Asked Questions"}
                    </h2>
                    {post.faqSubtitle && (
                      <p className="faq-subtitle" style={{ marginBottom: "20px" }}>
                        {post.faqSubtitle}
                      </p>
                    )}
                    <FaqAccordion items={post.faqs || []} />
                  </section>
                )}
              </article>

              <aside className="blog-detail-sidebar">
                {post.toc.length > 0 && (
                  <section className="blog-sidebar-card">
                    <div className="blog-sidebar-title-row">
                      <h4>TABLE OF CONTENT</h4>
                    </div>
                    <ul className="blog-toc-list">
                      {post.toc.map((item) => (
                        <li key={item.href}>
                          <a href={item.href}>{item.text}</a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {post.recentBlogs.length > 0 && (
                  <section className="blog-sidebar-card">
                    <h4 className="blog-sidebar-heading">RECENT BLOGS</h4>
                    {post.recentBlogs.map((rb) => (
                      <article key={rb.href} className="recent-blog-item">
                        <img src={rb.image} alt={rb.imageAlt} />
                        <div>
                          <h5>{rb.title}</h5>
                          <Link href={rb.href} className="recent-blog-btn">
                            Read More
                          </Link>
                        </div>
                      </article>
                    ))}
                  </section>
                )}

                <section className="blog-contact-card">
                  <h4>Contact Us for Expert Dental Solutions</h4>
                  <InquiryForm variant="blog" />
                </section>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

import Link from "next/link";
import React from "react";
import { Carousel } from "@/components/Carousel";
import { StarIcon } from "@/components/Icons";

const TESTIMONIALS = [
  {
    initial: "K",
    name: "Karanjot Singh",
    text: `"Best in town.... Excellent service. Phenomenal customer service. You won't regret coming here."`,
  },
  {
    initial: "M",
    name: "Monu Goyal",
    text: `"Best treatment in whole region."`,
  },
  {
    initial: "M",
    name: "Meenu Thaman",
    text: `"I have been a patient at Forever Smiles Dental Clinic for a while now and I can confidently say it's the best dental clinic in Ludhiana. Must visit."`,
  },
  {
    initial: "A",
    name: "Anmol Saini",
    text: `"I had an amazing experience at Forever Smiles. Everyone is very cooperative and I'm happy and satisfied with my smile makeover treatment in Ludhiana."`,
  },
  {
    initial: "P",
    name: "Pardeep Goyal",
    text: `"Best dental clinic in Ludhiana region. Services are best and so are doctors."`,
  },
];

export function TestimonialsSection({
  variantClass = "",
  viewMoreHref = "/testimonial-videos",
}: {
  variantClass?: "" | "service" | "tech";
  viewMoreHref?: string;
}) {
  const cards = TESTIMONIALS.map((t, idx) => (
    <div key={idx} className="testimonial-card" style={{ width: "100%" }}>
      <div className="testimonial-header">
        <div className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
          <StarIcon />
          <StarIcon />
          <StarIcon />
          <StarIcon />
          <StarIcon />
        </div>
        <img
          src="/assets/images/google.png"
          alt="Google"
          width={103}
          height={35}
          className="testimonial-google-icon"
          loading="lazy"
          decoding="async"
        />
      </div>
      <p className="testimonial-text">{t.text}</p>
      <div className="testimonial-author">
        <span className="testimonial-avatar testimonial-avatar-initial" aria-hidden="true">
          {t.initial}
        </span>
        <span className="testimonial-name">{t.name}</span>
      </div>
    </div>
  ));

  return (
    <section
      className={`testimonials${variantClass ? ` ${variantClass}` : ""}`}
      id="testimonials"
    >
      <div className="container">
        <h2 className="testimonials-title">
          Testimonial – Creating One
          <br />
          Smile at a Time
        </h2>
        <div className="testimonials-google">
          <img
            src="/assets/images/google.png"
            alt="Google"
            width={103}
            height={35}
            className="testimonials-google-logo"
            loading="lazy"
            decoding="async"
          />
          <div className="testimonials-google-stars" role="img" aria-label="5 out of 5 stars">
            <StarIcon />
            <StarIcon />
            <StarIcon />
            <StarIcon />
            <StarIcon />
          </div>
          <span className="testimonials-google-text">
            Based on <strong>671 reviews</strong>
          </span>
        </div>
      </div>

      <div className="testimonials-carousel-wrapper">
        <Carousel
          className="testimonials-carousel"
          items={cards}
          itemsDesktop={3.2}
          itemsTablet={2.1}
          itemsMobile={1.3}
          gap={24}
          autoplayMs={5000}
        />
      </div>

      <div className="container">
        <div className="testimonials-action">
          <Link href={viewMoreHref} className="btn btn-primary testimonials-btn">
            Watch Patient Testimonials
          </Link>
        </div>
      </div>
    </section>
  );
}

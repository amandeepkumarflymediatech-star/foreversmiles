"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { StarIcon } from "@/components/Icons";
import { HERO_SLIDES, type HeroSlide } from "@/data/homeData";

function normalizeSlideBreaks(html: string): string {
  return html
    .replace(/([^\s>])(<br\s*\/?>)/gi, "$1 $2")
    .replace(/(<br\s*\/?>)([^\s<])/gi, "$1 $2")
    .replace(/,\s*([A-Za-z])/g, ", $1");
}

export function HeroSlider({
  slides = HERO_SLIDES,
  ratingText = "4.8 STAR | 671 REVIEWS",
}: {
  slides?: HeroSlide[];
  ratingText?: string;
}) {
  const activeSlides = slides.length > 0 ? slides : HERO_SLIDES;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (activeSlides.length <= 1) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const nextSlide = activeSlides[(currentIndex + 1) % activeSlides.length];
    if (nextSlide) {
      const preloadTimer = window.setTimeout(() => {
        const img = new Image();
        img.src = isMobile ? nextSlide.mobile : nextSlide.desktop;
      }, 3800);
      return () => window.clearTimeout(preloadTimer);
    }
  }, [activeSlides, currentIndex]);

  useEffect(() => {
    if (activeSlides.length <= 1) return;

    const interval = window.setInterval(() => {
      setFadingOut(true);
      window.setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
        setFadingOut(false);
      }, 450);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [activeSlides]);

  const currentSlide = activeSlides[currentIndex] || activeSlides[0];

  return (
    <section className="hero">
      <picture className="hero-bg-picture">
        <source
          media="(max-width: 768px)"
          srcSet={currentSlide.mobile}
          data-hero-source
        />
        <img
          className={`hero-bg-img${fadingOut ? " hero-bg-fade-out" : ""}`}
          src={currentSlide.desktop}
          alt=""
          width={1440}
          height={859}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="hero-background">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1
                className="hero-title"
                dangerouslySetInnerHTML={{
                  __html: normalizeSlideBreaks(currentSlide.title),
                }}
              />
              <p
                className="hero-description"
                dangerouslySetInnerHTML={{
                  __html: normalizeSlideBreaks(currentSlide.description),
                }}
              />
              <Link href="/contact-us" className="btn btn-primary">
                Book An Appointment
              </Link>

              <div className="google-reviews">
                <div className="reviews-badge">
                  <div className="google-logo">
                    <img
                      src="/assets/images/google.png"
                      alt="Google"
                      width={103}
                      height={35}
                    />
                  </div>
                  <div className="stars" role="img" aria-label="5 out of 5 stars">
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                  </div>
                  <div className="reviews-text">{ratingText}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

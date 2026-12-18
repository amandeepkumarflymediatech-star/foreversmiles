"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { HERO_SLIDES, type HeroSlide } from "@/data/homeData";

export function HeroSlider({
  slides = HERO_SLIDES,
  ratingText = "4.8 STAR | 481 REVIEWS",
}: {
  slides?: HeroSlide[];
  ratingText?: string;
}) {
  const activeSlides = slides.length > 0 ? slides : HERO_SLIDES;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    activeSlides.slice(1).forEach((slide) => {
      const desktopImg = new Image();
      desktopImg.src = slide.desktop;
      const mobileImg = new Image();
      mobileImg.src = slide.mobile;
    });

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
                dangerouslySetInnerHTML={{ __html: currentSlide.title }}
              />
              <p
                className="hero-description"
                dangerouslySetInnerHTML={{ __html: currentSlide.description }}
              />
              <Link href="/contact-us" className="btn btn-primary">
                Book An Appointment
              </Link>

              <div className="google-reviews">
                <div className="reviews-badge">
                  <div className="google-logo">
                    <img src="/assets/images/google.png" alt="Google" />
                  </div>
                  <div className="stars">
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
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

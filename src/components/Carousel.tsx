"use client";

import React, { useCallback, useEffect, useState } from "react";

interface CarouselProps {
  items: React.ReactNode[];
  className?: string;
  itemsDesktop?: number;
  itemsTablet?: number;
  itemsMobile?: number;
  gap?: number;
  autoplayMs?: number;
  showNav?: boolean;
  showDots?: boolean;
  externalNavClassName?: string;
  navIconStyle?: "arrow" | "chevron";
}

export function Carousel({
  items,
  className = "",
  itemsDesktop = 3,
  itemsTablet = 2,
  itemsMobile = 1,
  gap = 24,
  autoplayMs = 4500,
  showNav = false,
  showDots = false,
  externalNavClassName,
  navIconStyle = "arrow",
}: CarouselProps) {
  const [visibleCount, setVisibleCount] = useState(itemsDesktop);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w < 640) setVisibleCount(itemsMobile);
      else if (w < 1024) setVisibleCount(itemsTablet);
      else setVisibleCount(itemsDesktop);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, [itemsDesktop, itemsTablet, itemsMobile]);

  const maxIndex = Math.max(0, items.length - Math.floor(visibleCount));

  const next = useCallback(() => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (index > maxIndex) setIndex(0);
  }, [index, maxIndex]);

  useEffect(() => {
    if (!autoplayMs || paused || maxIndex === 0) return;
    const timer = window.setInterval(next, autoplayMs);
    return () => window.clearInterval(timer);
  }, [autoplayMs, paused, maxIndex, next]);

  const slideWidthExpr = `calc((100% - ${(visibleCount - 1) * gap}px) / ${visibleCount})`;
  const stepWidthPx = `calc(${index} * ((100% + ${gap}px) / ${visibleCount}))`;

  const prevIcon = navIconStyle === "chevron" ? "fa-chevron-left" : "fa-arrow-left";
  const nextIcon = navIconStyle === "chevron" ? "fa-chevron-right" : "fa-arrow-right";

  const navButtons = (
    <div className={externalNavClassName || "fs-carousel-nav"}>
      <button
        type="button"
        className="owl-prev"
        aria-label="Previous slide"
        onClick={prev}
      >
        <i className={`fas ${prevIcon}`} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="owl-next"
        aria-label="Next slide"
        onClick={next}
      >
        <i className={`fas ${nextIcon}`} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <div
      className={`fs-carousel-wrap ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="fs-carousel-viewport">
        <div
          className="fs-carousel-track"
          style={{
            gap: `${gap}px`,
            transform: `translateX(calc(-1 * ${stepWidthPx}))`,
          }}
        >
          {items.map((child, idx) => (
            <div
              key={idx}
              className="fs-carousel-slide"
              style={{ width: slideWidthExpr }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {showNav && navButtons}

      {showDots && maxIndex > 0 && (
        <div className="fs-carousel-dots" role="tablist" aria-label="Carousel slides">
          {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              className={`fs-carousel-dot${index === dotIdx ? " active" : ""}`}
              aria-label={`Go to slide ${dotIdx + 1}`}
              aria-selected={index === dotIdx}
              onClick={() => setIndex(dotIdx)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

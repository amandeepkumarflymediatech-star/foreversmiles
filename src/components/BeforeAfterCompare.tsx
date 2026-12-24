"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AngleLeftIcon,
  AngleRightIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@/components/Icons";
import { BEFORE_AFTER_PATIENTS } from "@/data/homeData";

export function BeforeAfterCompare() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [sliderValue, setSliderValue] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const compareRootRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const thumbDragRef = useRef({ active: false, startX: 0, startScrollLeft: 0 });

  const activePatient =
    BEFORE_AFTER_PATIENTS[activeIndex] || BEFORE_AFTER_PATIENTS[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const root = compareRootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(Math.max(raw, 0), 100);
    setSliderValue(clamped);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (e: MouseEvent | TouchEvent) => {
      const clientX =
        "touches" in e && e.touches[0]
          ? e.touches[0].clientX
          : "changedTouches" in e && e.changedTouches[0]
          ? e.changedTouches[0].clientX
          : (e as MouseEvent).clientX;
      updateFromClientX(clientX);
    };

    const handleStop = () => setIsDragging(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleMove, { passive: true });
    window.addEventListener("mouseup", handleStop);
    window.addEventListener("touchend", handleStop);
    window.addEventListener("touchcancel", handleStop);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("mouseup", handleStop);
      window.removeEventListener("touchend", handleStop);
      window.removeEventListener("touchcancel", handleStop);
    };
  }, [isDragging, updateFromClientX]);

  const handleThumbMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!thumbsRef.current) return;
    thumbDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: thumbsRef.current.scrollLeft,
    };
  };

  const handleThumbMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!thumbDragRef.current.active || !thumbsRef.current) return;
    const walk = e.clientX - thumbDragRef.current.startX;
    thumbsRef.current.scrollLeft = thumbDragRef.current.startScrollLeft - walk;
  };

  const stopThumbDrag = () => {
    thumbDragRef.current.active = false;
  };

  return (
    <div className="smile-compare-visual">
      <div
        ref={compareRootRef}
        className={`before-after${isDragging ? " is-dragging" : ""}`}
        data-before-after
      >
        <img
          src={activePatient.afterSrc}
          alt={`${activePatient.label || "Patient"} after treatment`}
          width={700}
          height={400}
          className="before-after-image before-after-after"
          draggable={false}
          loading="lazy"
          decoding="async"
        />

        <div
          className="before-after-before"
          style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
        >
          <img
            src={activePatient.beforeSrc}
            alt={`${activePatient.label || "Patient"} before treatment`}
            width={700}
            height={400}
            className="before-after-image"
            draggable={false}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div
          className="before-after-divider"
          style={{ left: `${sliderValue}%` }}
        >
          <button
            type="button"
            className="before-after-handle"
            aria-label="Drag to compare before and after"
            onMouseDown={(e) => {
              e.preventDefault();
              setIsDragging(true);
              updateFromClientX(e.clientX);
            }}
            onTouchStart={(e) => {
              setIsDragging(true);
              if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
            }}
          >
            <AngleLeftIcon />
            <AngleRightIcon />
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={sliderValue}
          onChange={(e) => setSliderValue(Number(e.target.value))}
          className="before-after-range"
          aria-label="Before after comparison slider"
        />
      </div>

      <div className="smile-compare-bottom">
        <div className="smile-compare-arrows">
          <button
            type="button"
            className="compare-arrow compare-arrow-next"
            aria-label="Next patient"
            onClick={() =>
              setActiveIndex(
                (prev) => (prev + 1) % BEFORE_AFTER_PATIENTS.length
              )
            }
          >
            <ArrowRightIcon />
          </button>
          <button
            type="button"
            className="compare-arrow compare-arrow-prev"
            aria-label="Previous patient"
            onClick={() =>
              setActiveIndex(
                (prev) =>
                  (prev - 1 + BEFORE_AFTER_PATIENTS.length) %
                  BEFORE_AFTER_PATIENTS.length
              )
            }
          >
            <ArrowLeftIcon />
          </button>
        </div>

        <div
          ref={thumbsRef}
          className="smile-compare-thumbs"
          role="group"
          aria-label="Patient images"
          onMouseDown={handleThumbMouseDown}
          onMouseMove={handleThumbMouseMove}
          onMouseUp={stopThumbDrag}
          onMouseLeave={stopThumbDrag}
        >
          {BEFORE_AFTER_PATIENTS.map((patient, idx) => (
            <button
              key={patient.thumbSrc + idx}
              type="button"
              className={`compare-thumb${
                idx === activeIndex ? " compare-thumb-active" : ""
              }`}
              aria-label={patient.label || `Patient ${idx + 1}`}
              aria-pressed={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
            >
              <img
                src={patient.thumbSrc}
                alt={patient.thumbAlt || `Patient thumbnail ${idx + 1}`}
                width={120}
                height={120}
                draggable={false}
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

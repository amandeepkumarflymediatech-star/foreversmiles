"use client";

import React, { useEffect, useState } from "react";
import { SearchPlusIcon, TimesIcon } from "@/components/Icons";
import {
  BEFORE_AFTER_CASES,
  CLINIC_IMAGES,
  type BeforeAfterCase,
  type ClinicImage,
} from "@/data/galleryData";

type GalleryFilter = "all" | "case-studies" | "clinic";

export function GalleryClient({
  beforeAfterCases = BEFORE_AFTER_CASES,
  clinicImages = CLINIC_IMAGES,
}: {
  beforeAfterCases?: BeforeAfterCase[];
  clinicImages?: ClinicImage[];
}) {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(
    null
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "case-studies" || hash === "clinic") {
        setFilter(hash);
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        setFilter("all");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalImage(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalImage ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalImage]);

  const showCaseStudies = filter === "all" || filter === "case-studies";
  const showClinic = filter === "all" || filter === "clinic";

  return (
    <section className="gallery-section">
      <div className="container">
        <div
          className="gallery-filter-tabs"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "40px",
            flexWrap: "wrap",
          }}
        >
          {(
            [
              { id: "all", label: "All" },
              { id: "case-studies", label: "Case Studies" },
              { id: "clinic", label: "Clinic" },
            ] as const
          ).map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`gallery-tab-btn${isActive ? " active" : ""}`}
                onClick={() => setFilter(tab.id)}
                style={{
                  padding: "10px 22px",
                  borderRadius: "999px",
                  border: "1px solid #003A30",
                  background: isActive ? "#003A30" : "#fff",
                  color: isActive ? "#fff" : "#003A30",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {showCaseStudies && (
          <div
            className="gallery-category-block"
            id="case-studies"
            style={{ marginBottom: "56px", scrollMarginTop: "120px" }}
          >
            <h2
              className="heading"
              style={{ textAlign: "center", marginBottom: "28px" }}
            >
              Case Studies (Before &amp; After)
            </h2>
            <div
              className="gallery-before-after-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: "24px",
              }}
            >
              {beforeAfterCases.map((item) => (
                <div
                  key={item.title}
                  style={{
                    background: "#fff",
                    borderRadius: "16px",
                    padding: "16px",
                    border: "1px solid #e2e2e2",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{ position: "relative", cursor: "pointer" }}
                      onClick={() =>
                        setModalImage({
                          src: item.before,
                          alt: `${item.title} - Before`,
                        })
                      }
                    >
                      <img
                        src={item.before}
                        alt={`${item.title} - Before`}
                        style={{
                          width: "100%",
                          height: "200px",
                          objectFit: "cover",
                          borderRadius: "10px",
                          display: "block",
                        }}
                        loading="lazy"
                      />
                      <span
                        style={{
                          position: "absolute",
                          top: "8px",
                          left: "8px",
                          background: "rgba(0,0,0,0.72)",
                          color: "#fff",
                          fontSize: "11px",
                          fontWeight: 700,
                          padding: "3px 8px",
                          borderRadius: "6px",
                        }}
                      >
                        BEFORE
                      </span>
                    </div>
                    <div
                      style={{ position: "relative", cursor: "pointer" }}
                      onClick={() =>
                        setModalImage({
                          src: item.after,
                          alt: `${item.title} - After`,
                        })
                      }
                    >
                      <img
                        src={item.after}
                        alt={`${item.title} - After`}
                        style={{
                          width: "100%",
                          height: "200px",
                          objectFit: "cover",
                          borderRadius: "10px",
                          display: "block",
                        }}
                        loading="lazy"
                      />
                      <span
                        style={{
                          position: "absolute",
                          top: "8px",
                          left: "8px",
                          background: "#003A30",
                          color: "#C7E738",
                          fontSize: "11px",
                          fontWeight: 700,
                          padding: "3px 8px",
                          borderRadius: "6px",
                        }}
                      >
                        AFTER
                      </span>
                    </div>
                  </div>
                  <h3
                    style={{
                      margin: "14px 0 0",
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "#003A30",
                      textAlign: "center",
                    }}
                  >
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        )}

        {showClinic && (
          <div
            className="gallery-category-block"
            id="clinic"
            style={{ scrollMarginTop: "120px" }}
          >
            <h2
              className="heading"
              style={{ textAlign: "center", marginBottom: "28px" }}
            >
              Our Clinic
            </h2>
            <div className="gallery-grid">
              {clinicImages.map((img) => (
                <div
                  key={img.src}
                  className="gallery-item"
                  onClick={() => setModalImage({ src: img.src, alt: img.alt })}
                >
                  <div className="gallery-image-wrap">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="gallery-image"
                      loading="lazy"
                    />
                    <div className="gallery-overlay">
                      <SearchPlusIcon />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div
        className={`gallery-modal${modalImage ? " active" : ""}`}
        id="galleryModal"
      >
        <div
          className="modal-overlay"
          onClick={() => setModalImage(null)}
        />
        <div className="modal-content">
          <button
            type="button"
            className="modal-close"
            aria-label="Close modal"
            onClick={() => setModalImage(null)}
          >
            <TimesIcon />
          </button>
          {modalImage && (
            <img
              src={modalImage.src}
              alt={modalImage.alt}
              className="modal-image"
            />
          )}
        </div>
      </div>
    </section>
  );
}

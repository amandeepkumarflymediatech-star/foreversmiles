"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

const ADULT_SERVICES = [
  { href: "/dental-aligners-invisalign", label: "Dental Aligners (Invisalign)" },
  { href: "/smile-makeover", label: "Smile Makeover" },
  { href: "/laser-dentistry", label: "Laser Dentistry" },
  { href: "/dental-implants", label: "Dental Implants" },
  { href: "/root-canal-treatment", label: "Root Canal Treatment" },
  { href: "/dentures-rpds", label: "Dentures / RPDs" },
  { href: "/general-dentistry", label: "General Dentistry" },
  { href: "/full-mouth-rehabilitation", label: "Full Mouth Rehabilitation" },
  { href: "/tmj-and-headache-treatment", label: "TMJ And Headache Treatment" },
];

const KIDS_SERVICES = [
  { href: "/preventive-dentistry", label: "Preventive Dentistry" },
  { href: "/fluoride-application", label: "Fluoride Application" },
  { href: "/pit-and-fissure-sealants", label: "Pit & Fissure Sealants" },
  { href: "/kids-root-canal-treatment", label: "Root Canal Treatment" },
  { href: "/kids-dental-aligners", label: "Dental Aligners" },
];

const ALL_SERVICE_HREFS = new Set([
  "/our-services",
  ...ADULT_SERVICES.map((s) => s.href),
  ...KIDS_SERVICES.map((s) => s.href),
]);

const GALLERY_HREFS = new Set(["/gallery", "/testimonial-videos"]);

export function Header() {
  const pathname = usePathname() || "/";
  const [navOpen, setNavOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "gallery" | null>(null);
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 200);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (navOpen) {
      document.body.classList.add("nav-open");
    } else {
      document.body.classList.remove("nav-open");
    }
    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [navOpen]);

  useEffect(() => {
    setNavOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNavOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeAll = () => {
    setNavOpen(false);
    setOpenDropdown(null);
  };

  const handleDropdownLinkClick = (
    e: React.MouseEvent,
    key: "services" | "gallery"
  ) => {
    if (typeof window !== "undefined" && window.innerWidth <= 1024) {
      if (openDropdown !== key) {
        e.preventDefault();
        setOpenDropdown(key);
        return;
      }
    }
    closeAll();
  };

  const isServicesActive = ALL_SERVICE_HREFS.has(pathname);
  const isGalleryActive = GALLERY_HREFS.has(pathname);
  const isBlogActive =
    pathname === "/blog" ||
    (!ALL_SERVICE_HREFS.has(pathname) &&
      !GALLERY_HREFS.has(pathname) &&
      pathname !== "/" &&
      pathname !== "/about-us" &&
      pathname !== "/technologies" &&
      pathname !== "/contact-us");

  return (
    <header className={`header${isFixed ? " header-fixed" : ""}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link href="/" onClick={closeAll}>
              <img
                src="/assets/images/smilezone-logo.webp"
                alt="Forever Smiles Logo"
                width={195}
                height={50}
              />
            </Link>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-controls="primary-navigation"
            aria-expanded={navOpen}
            aria-label={navOpen ? "Close menu" : "Open menu"}
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span className="sr-only">{navOpen ? "Close menu" : "Open menu"}</span>
            {navOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>

          <div
            className={`nav-overlay${navOpen ? " visible" : ""}`}
            onClick={closeAll}
          />

          <nav className="nav" id="primary-navigation" aria-label="Primary">
            <button
              type="button"
              className="nav-close"
              aria-label="Close menu"
              onClick={closeAll}
            >
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <ul className="nav-menu">
              <li>
                <Link
                  href="/"
                  className={`nav-link${pathname === "/" ? " active" : ""}`}
                  onClick={closeAll}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className={`nav-link${pathname === "/about-us" ? " active" : ""}`}
                  onClick={closeAll}
                >
                  About Us
                </Link>
              </li>
              <li className={`has-dropdown${openDropdown === "services" ? " open" : ""}`}>
                <Link
                  href="/our-services"
                  className={`nav-link${isServicesActive ? " active" : ""}`}
                  onClick={(e) => handleDropdownLinkClick(e, "services")}
                >
                  <span>Our Services</span>
                  <svg
                    className="nav-chevron"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </Link>
                <div className="dropdown-menu services-dropdown">
                  <div className="services-dropdown-grid">
                    <div className="services-dropdown-col">
                      <span className="services-dropdown-heading">For Adults</span>
                      <ul className="services-dropdown-list">
                        {ADULT_SERVICES.map((item) => (
                          <li key={item.href}>
                            <Link href={item.href} onClick={closeAll}>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="services-dropdown-col">
                      <span className="services-dropdown-heading">For Kids</span>
                      <ul className="services-dropdown-list">
                        {KIDS_SERVICES.map((item) => (
                          <li key={item.href}>
                            <Link href={item.href} onClick={closeAll}>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>

              <li>
                <Link
                  href="/technologies"
                  className={`nav-link${pathname === "/technologies" ? " active" : ""}`}
                  onClick={closeAll}
                >
                  Technologies
                </Link>
              </li>
              <li className={`has-dropdown${openDropdown === "gallery" ? " open" : ""}`}>
                <Link
                  href="/gallery"
                  className={`nav-link${isGalleryActive ? " active" : ""}`}
                  onClick={(e) => handleDropdownLinkClick(e, "gallery")}
                >
                  <span>Gallery</span>
                  <svg
                    className="nav-chevron"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </Link>
                <div className="dropdown-menu gallery-dropdown">
                  <ul className="services-dropdown-list">
                    <li>
                      <Link href="/testimonial-videos" onClick={closeAll}>
                        Testimonial Videos
                      </Link>
                    </li>
                    <li>
                      <Link href="/gallery#case-studies" onClick={closeAll}>
                        Case Studies
                      </Link>
                    </li>
                    <li>
                      <Link href="/gallery#clinic" onClick={closeAll}>
                        Clinic
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <Link
                  href="/blog"
                  className={`nav-link${isBlogActive ? " active" : ""}`}
                  onClick={closeAll}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className={`nav-link${pathname === "/contact-us" ? " active" : ""}`}
                  onClick={closeAll}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          <div className="header-cta">
            <Link href="/contact-us" className="btn btn-primary">
              Book An Appointment
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

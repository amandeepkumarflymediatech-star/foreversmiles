"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/Icons";
import {
  TurnstileWidget,
  type TurnstileWidgetHandle,
} from "@/components/TurnstileWidget";

const TREATMENTS = [
  { value: "dental-aligners-invisalign-adult", label: "Dental Aligners (Invisalign) — Adults" },
  { value: "smile-makeover-adult", label: "Smile Makeover — Adults" },
  { value: "laser-dentistry-adult", label: "Laser Dentistry — Adults" },
  { value: "dental-implants-adult", label: "Dental Implants — Adults" },
  { value: "root-canal-treatment-adult", label: "Root Canal Treatment — Adults" },
  { value: "dentures-rpds-adult", label: "Dentures / RPDs — Adults" },
  { value: "general-dentistry-adult", label: "General Dentistry — Adults" },
  { value: "full-mouth-rehabilitation-adult", label: "Full Mouth Rehabilitation — Adults" },
  { value: "tmj-and-headache-treatment-adult", label: "TMJ & Headache Treatment — Adults" },
  { value: "preventive-dentistry-kids", label: "Preventive Dentistry — Kids" },
  { value: "fluoride-application-kids", label: "Fluoride Application — Kids" },
  { value: "pit-fissure-sealants-kids", label: "Pit & Fissure Sealants — Kids" },
  { value: "root-canal-treatment-kids", label: "Root Canal Treatment — Kids" },
  { value: "dental-aligners-kids", label: "Dental Aligners — Kids" },
];

interface InquiryFormProps {
  variant: "home" | "contact" | "blog";
  formId?: string;
}

export function InquiryForm({ variant, formId }: InquiryFormProps) {
  const router = useRouter();
  const baseId = useId();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState(
    () => (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "").trim()
  );
  const [turnstileActive, setTurnstileActive] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [consentChecked, setConsentChecked] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);

  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl) return;

    const activate = () => setTurnstileActive(true);

    if (!("IntersectionObserver" in window)) {
      activate();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activate();
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(formEl);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!turnstileActive) return;
    let active = true;
    fetch("/api/contact", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { enabled?: boolean; siteKey?: string | null } | null) => {
        if (!active || !data) return;
        setTurnstileSiteKey(data.enabled && data.siteKey ? data.siteKey : "");
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [turnstileActive]);

  const resetCaptcha = () => {
    setTurnstileToken("");
    turnstileRef.current?.reset();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!consentChecked) {
      setErrorMsg("Please agree to our Privacy Policy to submit your enquiry.");
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setErrorMsg("Please complete the security verification below.");
      return;
    }

    setSubmitting(true);
    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          form_source: formData.get("form_source") || variant,
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone") || formData.get("mobile"),
          treatment: formData.get("treatment"),
          message: formData.get("message"),
          consent: consentChecked,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        router.push("/thankyou");
      } else {
        setErrorMsg(data.message || "Something went wrong. Please try again.");
        if (turnstileSiteKey) {
          resetCaptcha();
        }
      }
    } catch {
      setErrorMsg("Unable to send right now. Please try again in a moment.");
      if (turnstileSiteKey) {
        resetCaptcha();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const renderTurnstile = (wrapperStyle?: React.CSSProperties) => {
    if (!turnstileSiteKey || !turnstileActive) return null;
    return (
      <div style={wrapperStyle}>
        <TurnstileWidget
          ref={turnstileRef}
          siteKey={turnstileSiteKey}
          theme="light"
          size="flexible"
          onVerify={(token) => {
            setTurnstileToken(token);
            setErrorMsg(null);
          }}
          onExpire={() => setTurnstileToken("")}
          onError={() => {
            setTurnstileToken("");
            setErrorMsg("Security verification encountered an issue. Please retry.");
          }}
        />
      </div>
    );
  };

  const renderConsent = (tone: "light" | "dark", extraStyle?: React.CSSProperties) => (
    <label
      htmlFor={`${baseId}-consent`}
      className={`fs-form-consent fs-form-consent-${tone}`}
      style={extraStyle}
    >
      <input
        id={`${baseId}-consent`}
        type="checkbox"
        name="consent"
        checked={consentChecked}
        onChange={(e) => {
          setConsentChecked(e.target.checked);
          if (e.target.checked) setErrorMsg(null);
        }}
        required
        style={{
          width: "18px",
          height: "18px",
          minWidth: "18px",
          padding: 0,
          border: "none",
          margin: "2px 0 0",
          background: "transparent",
        }}
      />
      <span>
        I consent to Forever Smiles collecting my name, phone, email, and treatment
        interest to respond to my enquiry per the{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </span>
    </label>
  );

  if (variant === "contact") {
    return (
      <form
        ref={formRef}
        className="contact-connect-form"
        onFocus={() => setTurnstileActive(true)}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form_source" value="contact-page" />
        <div className="contact-connect-grid">
          <div className="contact-connect-field">
            <label htmlFor={`${baseId}-name`} className="sr-only">
              Full Name
            </label>
            <input
              id={`${baseId}-name`}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Full Name"
              required
            />
          </div>
          <div className="contact-connect-field">
            <label htmlFor={`${baseId}-email`} className="sr-only">
              Email Address
            </label>
            <input
              id={`${baseId}-email`}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Email Id"
              required
            />
          </div>
          <div className="contact-connect-field">
            <label htmlFor={`${baseId}-phone`} className="sr-only">
              Phone Number
            </label>
            <input
              id={`${baseId}-phone`}
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="Phone No."
              required
            />
          </div>
          <div className="contact-connect-field contact-connect-select-field">
            <label htmlFor={`${baseId}-treatment`} className="sr-only">
              Select Treatment
            </label>
            <select
              id={`${baseId}-treatment`}
              name="treatment"
              aria-label="Select Treatment"
              defaultValue=""
            >
              <option value="" disabled>
                Select Treatment
              </option>
              {TREATMENTS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon />
          </div>
          <div className="contact-connect-field contact-connect-field-full">
            <label htmlFor={`${baseId}-message`} className="sr-only">
              Message
            </label>
            <textarea
              id={`${baseId}-message`}
              name="message"
              rows={1}
              placeholder="Type Message"
              required
            />
          </div>
        </div>
        {renderConsent("light")}
        {renderTurnstile({ marginTop: "18px", display: "flex", justifyContent: "center" })}
        {errorMsg && (
          <p role="alert" style={{ color: "#b91c1c", marginTop: "10px", fontSize: "14px" }}>
            {errorMsg}
          </p>
        )}
        <button type="submit" className="contact-connect-submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    );
  }

  if (variant === "blog") {
    return (
      <form
        ref={formRef}
        onFocus={() => setTurnstileActive(true)}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form_source" value="blog-details-page" />
        <label htmlFor={`${baseId}-name`} className="sr-only">
          Full Name
        </label>
        <input
          id={`${baseId}-name`}
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Full Name"
          required
        />
        <label htmlFor={`${baseId}-email`} className="sr-only">
          Email Address
        </label>
        <input
          id={`${baseId}-email`}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Email Id"
          required
        />
        <label htmlFor={`${baseId}-phone`} className="sr-only">
          Phone Number
        </label>
        <input
          id={`${baseId}-phone`}
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder="Phone No."
          required
        />
        <label htmlFor={`${baseId}-treatment`} className="sr-only">
          Select Treatment
        </label>
        <select
          id={`${baseId}-treatment`}
          name="treatment"
          aria-label="Select Treatment"
          defaultValue=""
        >
          <option value="" disabled>
            Select Treatment
          </option>
          {TREATMENTS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <label htmlFor={`${baseId}-message`} className="sr-only">
          Message
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={3}
          placeholder="Type Message"
          required
        />
        {renderConsent("dark", { marginTop: "4px" })}
        {renderTurnstile({ margin: "10px 0 12px" })}
        {errorMsg && (
          <p role="alert" style={{ color: "#b91c1c", marginBottom: "10px", fontSize: "14px" }}>
            {errorMsg}
          </p>
        )}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    );
  }

  return (
    <form
      ref={formRef}
      className="consultation-form"
      id={formId || "consultation-form"}
      onFocus={() => setTurnstileActive(true)}
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form_source" value="homepage-consultation" />
      <label htmlFor={`${baseId}-name`} className="sr-only">
        Full Name
      </label>
      <input
        id={`${baseId}-name`}
        type="text"
        name="name"
        autoComplete="name"
        placeholder="Enter Name *"
        required
      />
      <label htmlFor={`${baseId}-email`} className="sr-only">
        Email Address
      </label>
      <input
        id={`${baseId}-email`}
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Enter Email Address *"
        required
      />
      <label htmlFor={`${baseId}-mobile`} className="sr-only">
        Mobile Number
      </label>
      <input
        id={`${baseId}-mobile`}
        type="tel"
        name="mobile"
        autoComplete="tel"
        placeholder="Enter Mobile No. *"
        required
      />
      <label htmlFor={`${baseId}-treatment`} className="sr-only">
        Select Treatment
      </label>
      <select
        id={`${baseId}-treatment`}
        name="treatment"
        aria-label="Select Treatment"
        required
        defaultValue=""
      >
        <option value="" disabled>
          Select Treatment
        </option>
        {TREATMENTS.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
      <label htmlFor={`${baseId}-message`} className="sr-only">
        Message
      </label>
      <textarea
        id={`${baseId}-message`}
        name="message"
        rows={4}
        placeholder="Enter Message Here..."
      />
      {renderConsent("dark", { gridColumn: "1 / -1", marginTop: "4px" })}
      {renderTurnstile({ gridColumn: "1 / -1", marginTop: "4px" })}
      {errorMsg && (
        <p role="alert" style={{ color: "#fecaca", gridColumn: "1 / -1", fontSize: "14px" }}>
          {errorMsg}
        </p>
      )}
    </form>
  );
}

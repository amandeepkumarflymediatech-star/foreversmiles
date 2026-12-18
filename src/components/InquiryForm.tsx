"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import {
  TurnstileWidget,
  type TurnstileWidgetHandle,
} from "@/components/TurnstileWidget";

const TREATMENTS = [
  { value: "dental-aligners-invisalign-adult", label: "Dental Aligners (Invisalign)-adult" },
  { value: "smile-makeover-adult", label: "Smile Makeover-adult" },
  { value: "laser-dentistry-adult", label: "Laser Dentistry-adult" },
  { value: "dental-implants-adult", label: "Dental Implants-adult" },
  { value: "root-canal-treatment-adult", label: "Root Canal Treatment-adult" },
  { value: "dentures-rpds-adult", label: "Dentures / RPDs-adult" },
  { value: "general-dentistry-adult", label: "General Dentistry-adult" },
  { value: "full-mouth-rehabilitation-adult", label: "Full Mouth Rehabilitation-adult" },
  { value: "tmj-and-headache-treatment-adult", label: "TMJ And Headache Treatment-adult" },
  { value: "preventive-dentistry-kids", label: "Preventive Dentistry-kids" },
  { value: "fluoride-application-kids", label: "Fluoride Application-kids" },
  { value: "pit-fissure-sealants-kids", label: "Pit & Fissure Sealants-kids" },
  { value: "root-canal-treatment-kids", label: "Root Canal Treatment-kids" },
  { value: "dental-aligners-kids", label: "Dental Aligners-kids" },
];

interface InquiryFormProps {
  variant: "home" | "contact" | "blog";
  formId?: string;
}

export function InquiryForm({ variant, formId }: InquiryFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState(
    () => (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "").trim()
  );
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);

  useEffect(() => {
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
  }, []);

  const resetCaptcha = () => {
    setTurnstileToken("");
    turnstileRef.current?.reset();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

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
    if (!turnstileSiteKey) return null;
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

  if (variant === "contact") {
    return (
      <form className="contact-connect-form" onSubmit={handleSubmit}>
        <input type="hidden" name="form_source" value="contact-page" />
        <div className="contact-connect-grid">
          <div className="contact-connect-field">
            <input type="text" name="name" placeholder="Full Name" required />
          </div>
          <div className="contact-connect-field">
            <input type="email" name="email" placeholder="Email Id" required />
          </div>
          <div className="contact-connect-field">
            <input type="tel" name="phone" placeholder="Phone No." required />
          </div>
          <div className="contact-connect-field contact-connect-select-field">
            <select name="treatment" aria-label="Select Treatment" defaultValue="">
              <option value="" disabled>
                Select Treatment
              </option>
              {TREATMENTS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
            <i className="fas fa-chevron-down" aria-hidden="true" />
          </div>
          <div className="contact-connect-field contact-connect-field-full">
            <textarea name="message" rows={1} placeholder="Type Message" required />
          </div>
        </div>
        {renderTurnstile({ marginTop: "18px", display: "flex", justifyContent: "center" })}
        {errorMsg && (
          <p style={{ color: "#b91c1c", marginTop: "10px", fontSize: "14px" }}>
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
      <form onSubmit={handleSubmit}>
        <input type="hidden" name="form_source" value="blog-details-page" />
        <input type="text" name="name" placeholder="Full Name" required />
        <input type="email" name="email" placeholder="Email Id" required />
        <input type="tel" name="phone" placeholder="Phone No." required />
        <select name="treatment" defaultValue="">
          <option value="" disabled>
            Select Treatment
          </option>
          {TREATMENTS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <textarea name="message" rows={3} placeholder="Type Message" required />
        {renderTurnstile({ margin: "10px 0 12px" })}
        {errorMsg && (
          <p style={{ color: "#b91c1c", marginBottom: "10px", fontSize: "14px" }}>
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
    <form className="consultation-form" id={formId || "consultation-form"} onSubmit={handleSubmit}>
      <input type="hidden" name="form_source" value="homepage-consultation" />
      <input type="text" name="name" placeholder="Enter Name *" required />
      <input type="email" name="email" placeholder="Enter Email Address *" required />
      <input type="tel" name="mobile" placeholder="Enter Mobile No. *" required />
      <select name="treatment" required defaultValue="">
        <option value="" disabled>
          Select Treatment
        </option>
        {TREATMENTS.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
      <textarea name="message" rows={4} placeholder="Enter Message Here..." />
      {renderTurnstile({ gridColumn: "1 / -1", marginTop: "4px" })}
      {errorMsg && (
        <p style={{ color: "#b91c1c", gridColumn: "1 / -1", fontSize: "14px" }}>
          {errorMsg}
        </p>
      )}
    </form>
  );
}

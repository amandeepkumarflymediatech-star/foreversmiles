"use client";

import React, { useState } from "react";

export function BlogShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: "Check out this blog from Forever Smiles.",
          url,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
        return;
      } catch {
        // fallback below
      }
    }
    window.prompt("Copy this blog link:", url);
  };

  return (
    <button
      type="button"
      className="blog-share-btn"
      aria-label="Share blog post"
      onClick={handleShare}
      title={copied ? "Link copied!" : "Share blog post"}
      style={{ border: "none", cursor: "pointer" }}
    >
      <i className={`fas ${copied ? "fa-check" : "fa-share"}`} aria-hidden="true" />
    </button>
  );
}

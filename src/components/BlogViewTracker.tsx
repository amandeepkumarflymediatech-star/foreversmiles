"use client";

import React, { useEffect, useState } from "react";
import { EyeIcon } from "@/components/Icons";

export function BlogViewTracker({
  slug,
  initialViews,
}: {
  slug: string;
  initialViews: number;
}) {
  const [views, setViews] = useState(initialViews);

  useEffect(() => {
    setViews(initialViews);
  }, [slug, initialViews]);

  useEffect(() => {
    if (!slug) return;
    const storageKey = `fs_blog_viewed_${slug}`;
    try {
      if (window.sessionStorage.getItem(storageKey)) {
        return;
      }
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // sessionStorage may be unavailable; continue cleanly
    }

    let active = true;
    fetch("/api/blogs/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { success?: boolean; viewCount?: number } | null) => {
        if (active && data?.success && typeof data.viewCount === "number") {
          setViews(data.viewCount);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <span className="blog-view-count" title="Total blog viewers">
      <EyeIcon />
      <span>{`${views.toLocaleString()} ${views === 1 ? "View" : "Views"}`}</span>
    </span>
  );
}

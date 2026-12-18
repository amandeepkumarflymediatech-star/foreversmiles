"use client";

import { useRouter } from "next/navigation";
import React from "react";

export function HtmlContent({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href) return;
    if (
      href.startsWith("/") &&
      !href.startsWith("//") &&
      !anchor.hasAttribute("download") &&
      anchor.getAttribute("target") !== "_blank"
    ) {
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <div
      className={className}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

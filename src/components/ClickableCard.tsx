"use client";

import { useRouter } from "next/navigation";
import React from "react";

export function ClickableCard({
  href,
  className,
  as = "div",
  children,
}: {
  href: string;
  className: string;
  as?: "div" | "article";
  children: React.ReactNode;
}) {
  const router = useRouter();
  const Tag = as;

  return (
    <Tag
      className={className}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        router.push(href);
      }}
    >
      {children}
    </Tag>
  );
}

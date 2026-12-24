"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function GlobalScripts({
  html,
  target,
}: {
  html: string;
  target: "head" | "body";
}) {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const trimmed = html.trim();
    if (!trimmed) return;

    // Head scripts are SSR-rendered directly inside <head> via GlobalHeadScripts.
    // Only inject via DOM fallback if SSR did not render them (e.g. SPA transition from /admin).
    if (target === "head" && document.head.querySelector("[data-fs-global-head]")) {
      return;
    }

    const attrName = `data-fs-global-${target}`;
    const container = target === "head" ? document.head : document.body;

    // Remove any prior injected nodes for this target before re-injecting
    container.querySelectorAll(`[${attrName}]`).forEach((el) => el.remove());

    const template = document.createElement("template");
    template.innerHTML = trimmed;
    const inserted: Node[] = [];

    Array.from(template.content.childNodes).forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        if (el.tagName.toLowerCase() === "script") {
          const script = document.createElement("script");
          Array.from(el.attributes).forEach((attr) => {
            script.setAttribute(attr.name, attr.value);
          });
          script.setAttribute(attrName, "true");
          if (el.textContent) {
            script.textContent = el.textContent;
          }
          container.appendChild(script);
          inserted.push(script);
          return;
        }
        const cloned = el.cloneNode(true) as HTMLElement;
        cloned.setAttribute(attrName, "true");
        container.appendChild(cloned);
        inserted.push(cloned);
      }
    });

    return () => {
      inserted.forEach((n) => {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    };
  }, [html, target, pathname]);

  return null;
}

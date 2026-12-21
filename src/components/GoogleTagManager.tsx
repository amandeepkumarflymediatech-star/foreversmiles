"use client";

import { useEffect } from "react";

const GTM_ID = "GTM-PR93BQ6R";

declare global {
  interface Window {
    dataLayer?: unknown[];
    __fsGtmLoaded?: boolean;
  }
}

export function GoogleTagManager() {
  useEffect(() => {
    if (window.__fsGtmLoaded) return;

    let fallbackTimer: ReturnType<typeof globalThis.setTimeout> | undefined;
    let idleId: number | undefined;

    const loadGtm = () => {
      if (window.__fsGtmLoaded) return;
      window.__fsGtmLoaded = true;
      cleanup();

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        "gtm.start": Date.now(),
        event: "gtm.js",
      });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
    };

    const scheduleFallback = () => {
      const start = () => {
        if (typeof window.requestIdleCallback === "function") {
          idleId = window.requestIdleCallback(loadGtm, { timeout: 2500 });
        } else {
          fallbackTimer = globalThis.setTimeout(loadGtm, 2500);
        }
      };

      if (document.readyState === "complete") {
        fallbackTimer = globalThis.setTimeout(start, 1500);
      } else {
        window.addEventListener(
          "load",
          () => {
            fallbackTimer = globalThis.setTimeout(start, 1500);
          },
          { once: true }
        );
      }
    };

    const interactionEvents = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
    ] as const;

    const onInteraction = () => loadGtm();

    const cleanup = () => {
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, onInteraction)
      );
      if (fallbackTimer !== undefined) globalThis.clearTimeout(fallbackTimer);
      if (
        idleId !== undefined &&
        typeof window.cancelIdleCallback === "function"
      ) {
        window.cancelIdleCallback(idleId);
      }
    };

    interactionEvents.forEach((evt) =>
      window.addEventListener(evt, onInteraction, { once: true, passive: true })
    );
    scheduleFallback();

    return cleanup;
  }, []);

  return (
    <noscript>
      <iframe
        title="Google Tag Manager"
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}

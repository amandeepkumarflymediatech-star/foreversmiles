import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/styles/globals.css";
import "@/styles/admin.css";
import type { Metadata } from "next";
import { Mulish, Playfair_Display } from "next/font/google";
import { headers } from "next/headers";
import React from "react";
import { GlobalScripts } from "@/components/GlobalScripts";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { JsonLd } from "@/components/JsonLd";
import { getGlobalScripts, getPageJsonLd, pathnameToSlug } from "@/lib/cms";

export const dynamic = "force-dynamic";

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-mulish",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://foreversmiles.in"),
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hdrs = await headers();
  const pathname = hdrs.get("x-pathname") || "/";
  const isAdminRoute = pathname.startsWith("/admin");
  const isNotFoundRoute = pathname === "/404";

  const [scripts, headJsonLd] = await Promise.all([
    getGlobalScripts(),
    isAdminRoute || isNotFoundRoute
      ? Promise.resolve([])
      : getPageJsonLd(pathnameToSlug(pathname)),
  ]);

  return (
    <html lang="en" className={`${mulish.variable} ${playfair.variable}`}>
      {!isAdminRoute && headJsonLd.length > 0 && (
        <head>
          <JsonLd schemas={headJsonLd} />
        </head>
      )}
      <body>
        <GoogleTagManager />
        <GlobalScripts html={scripts.headerScripts} target="head" />
        {children}
        <GlobalScripts html={scripts.footerScripts} target="body" />
      </body>
    </html>
  );
}

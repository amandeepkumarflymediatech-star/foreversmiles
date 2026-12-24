import type { NextConfig } from "next";

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://challenges.cloudflare.com https://connect.facebook.net https://www.clarity.ms https://*.clarity.ms",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' data: blob: https:",
  "frame-src 'self' https://www.google.com https://challenges.cloudflare.com https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com",
  "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.googletagmanager.com https://challenges.cloudflare.com https://www.clarity.ms https://*.clarity.ms https://www.facebook.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/best-dental-clinic-in-ludhiana",
        destination: "/",
        permanent: true,
      },
      {
        source: "/best-dental-clinic-in-raikot",
        destination: "/",
        permanent: true,
      },
      {
        source: "/dental-aligners",
        destination: "/dental-aligners-invisalign",
        permanent: true,
      },
      {
        source: "/book-appointment",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/a-guide-to-teeth-cleaning-equipment",
        destination: "/general-dentistry",
        permanent: true,
      },
      {
        source: "/category/smile",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/services.php",
        destination: "/our-services",
        permanent: true,
      },
      {
        source: "/kids-pit-fissure-sealants.php",
        destination: "/pit-and-fissure-sealants",
        permanent: true,
      },
      {
        source: "/general-dentistry.php",
        destination: "/general-dentistry",
        permanent: true,
      },
      {
        source: "/pediatric-dentistry.php",
        destination: "/preventive-dentistry",
        permanent: true,
      },
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/5-dental-treatments-to-get-the-perfect-smile",
        destination: "/smile-makeover",
        permanent: true,
      },
      {
        source: "/know-about-the-amazing-benefits-of-permanent-fixed-teeth",
        destination: "/dental-implants",
        permanent: true,
      },
      {
        source: "/what-to-do-during-a-dental-emergency",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/tag/dental-crown-in-india",
        destination: "/understanding-the-difference-between-crowns-vs-veneers",
        permanent: true,
      },
      {
        source: "/tag/oral-cancer",
        destination: "/why-do-dentists-recommend-wisdom-tooth-removal",
        permanent: true,
      },
      {
        source: "/tag/tooth-removal",
        destination: "/why-do-dentists-recommend-wisdom-tooth-removal",
        permanent: true,
      },
      {
        source: "/tag/tooth-care",
        destination: "/general-dentistry",
        permanent: true,
      },
      {
        source: "/tag/best-dental-clinic-in-sudhar",
        destination: "/",
        permanent: true,
      },
      {
        source: "/tag/:path*",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/category/:path*",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          {
            key: "Content-Security-Policy",
            value: CONTENT_SECURITY_POLICY,
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/css/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/js/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

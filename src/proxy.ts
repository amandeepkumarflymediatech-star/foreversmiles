import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  extractRawPathAndSearch,
  hasInvalidPathEncodingOrSlashes,
  isValidQueryString,
  validateRequestPathAndQuery,
} from "@/lib/urlValidation";

const LEGACY_PERMANENT_REDIRECTS: Record<string, string> = {
  // Audit PDF legacy 404s
  "/best-dental-clinic-in-ludhiana": "/",
  "/best-dental-clinic-in-raikot": "/",
  "/dental-aligners": "/dental-aligners-invisalign",
  "/book-appointment": "/contact-us",
  "/a-guide-to-teeth-cleaning-equipment": "/general-dentistry",
  "/category/smile": "/blog",
  // Google Search Console 404s
  "/services.php": "/our-services",
  "/kids-pit-fissure-sealants.php": "/pit-and-fissure-sealants",
  "/general-dentistry.php": "/general-dentistry",
  "/pediatric-dentistry.php": "/preventive-dentistry",
  "/index.php": "/",
  "/about.html": "/about-us",
  "/5-dental-treatments-to-get-the-perfect-smile": "/smile-makeover",
  "/know-about-the-amazing-benefits-of-permanent-fixed-teeth": "/dental-implants",
  "/what-to-do-during-a-dental-emergency": "/contact-us",
  "/tag/dental-crown-in-india": "/understanding-the-difference-between-crowns-vs-veneers",
  "/tag/oral-cancer": "/why-do-dentists-recommend-wisdom-tooth-removal",
  "/tag/tooth-removal": "/why-do-dentists-recommend-wisdom-tooth-removal",
  "/tag/tooth-care": "/general-dentistry",
  "/tag/best-dental-clinic-in-sudhar": "/",
};

function resolveLegacyRedirect(pathname: string): string | undefined {
  const normalized = (
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname
  ).toLowerCase();

  if (LEGACY_PERMANENT_REDIRECTS[normalized]) {
    return LEGACY_PERMANENT_REDIRECTS[normalized];
  }
  if (normalized === "/tag" || normalized.startsWith("/tag/")) {
    return "/blog";
  }
  if (normalized === "/category" || normalized.startsWith("/category/")) {
    return "/blog";
  }
  return undefined;
}

function buildRedirectUrl(
  request: NextRequest,
  targetPath: string,
  preserveSearch = ""
): URL {
  const targetWithSearch = preserveSearch
    ? `${targetPath}${preserveSearch}`
    : targetPath;
  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const host = forwardedHost || request.headers.get("host");
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const proto =
    forwardedProto || request.nextUrl.protocol.replace(":", "") || "https";

  if (host) {
    return new URL(targetWithSearch, `${proto}://${host}`);
  }

  const fallback = request.nextUrl.clone();
  fallback.pathname = targetPath;
  fallback.search = preserveSearch;
  return fallback;
}

export function proxy(request: NextRequest) {
  const { pathname: rawPathname, search: rawSearch } = extractRawPathAndSearch(
    request.url
  );

  let parsedPathname = rawPathname;
  let parsedSearch = rawSearch;
  try {
    const parsed = new URL(request.url);
    parsedPathname = parsed.pathname || "/";
    parsedSearch = parsed.search || "";
  } catch {
    return NextResponse.redirect(buildRedirectUrl(request, "/404"), 302);
  }

  const nextPathname = request.nextUrl.pathname || "/";
  const nextSearch = request.nextUrl.search || "";

  // Always block path traversal / encoding tampering and bad query strings first.
  if (
    hasInvalidPathEncodingOrSlashes(rawPathname) ||
    hasInvalidPathEncodingOrSlashes(parsedPathname) ||
    hasInvalidPathEncodingOrSlashes(nextPathname) ||
    !isValidQueryString(rawSearch) ||
    !isValidQueryString(parsedSearch) ||
    !isValidQueryString(nextSearch)
  ) {
    return NextResponse.redirect(buildRedirectUrl(request, "/404"), 302);
  }

  // Handle legacy (.php, .html, /tag/*, /category/*, moved slugs) before extension filtering.
  const legacyTarget = resolveLegacyRedirect(nextPathname);
  if (legacyTarget) {
    return NextResponse.redirect(
      buildRedirectUrl(request, legacyTarget, nextSearch),
      308
    );
  }

  const rawCheck = validateRequestPathAndQuery(rawPathname, rawSearch);
  const parsedCheck = validateRequestPathAndQuery(parsedPathname, parsedSearch);
  const nextCheck = validateRequestPathAndQuery(nextPathname, nextSearch);

  if (!rawCheck.valid || !parsedCheck.valid || !nextCheck.valid) {
    const isApiRequest =
      rawCheck.isApi || parsedCheck.isApi || nextCheck.isApi;
    const acceptsHtml = (request.headers.get("accept") || "").includes(
      "text/html"
    );

    if (isApiRequest && !acceptsHtml) {
      return NextResponse.json(
        { success: false, message: "Not found." },
        { status: 404 }
      );
    }

    return NextResponse.redirect(buildRedirectUrl(request, "/404"), 302);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", nextPathname);
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};

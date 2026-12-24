const SAFE_PAGE_SEGMENT_REGEX = /^[a-zA-Z0-9-]+$/;
const SAFE_STATIC_PATH_REGEX = /^\/(?:assets|css|js)\/[a-zA-Z0-9._\/-]+$/;
const SAFE_API_PATH_REGEX = /^\/api(?:\/[a-z0-9-]+)+$/;
const SAFE_NEXT_INTERNAL_REGEX = /^\/_next\/[a-zA-Z0-9._\/-]+$/;

const EXACT_SYSTEM_PATHS = new Set([
  "/favicon.ico",
  "/favicon.png",
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/llms.text",
]);

const SAFE_WELL_KNOWN_PATH_REGEX = /^\/\.well-known\/[a-zA-Z0-9._\/-]+$/;

// Allow normal query strings (e.g. utm_*, gclid, fbclid, _rsc, admin slug params)
// while blocking bare "?" and special characters (raw or percent-encoded) used in URL tampering.
const SAFE_RAW_QUERY_REGEX = /^[a-zA-Z0-9_=&.+%-]+$/;
const FORBIDDEN_DECODED_QUERY_REGEX = /[<>"'`;:(){}[\]\\|^~!@#$*?,\x00-\x1f\x7f]/;

export function extractRawPathAndSearch(rawUrl: string): {
  pathname: string;
  search: string;
} {
  const withoutOrigin = rawUrl.replace(
    /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^/?#]*/,
    ""
  );
  const withoutHash = (withoutOrigin.split("#")[0] || "").trim();
  const qIndex = withoutHash.indexOf("?");
  if (qIndex === -1) {
    return { pathname: withoutHash || "/", search: "" };
  }
  return {
    pathname: withoutHash.slice(0, qIndex) || "/",
    search: withoutHash.slice(qIndex),
  };
}

export function isValidSlugSegment(slug: string): boolean {
  return SAFE_PAGE_SEGMENT_REGEX.test(slug);
}

export function hasInvalidPathEncodingOrSlashes(rawPathname: string): boolean {
  if (!rawPathname || !rawPathname.startsWith("/")) {
    return true;
  }
  if (
    rawPathname.includes("//") ||
    rawPathname.includes("\\") ||
    /%2f|%5c|%00/i.test(rawPathname)
  ) {
    return true;
  }

  let decoded: string;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    return true;
  }

  if (
    decoded.includes("//") ||
    decoded.includes("\\") ||
    decoded.includes("..") ||
    /[\x00-\x1f\x7f]/.test(decoded)
  ) {
    return true;
  }

  return false;
}

export function isValidQueryString(rawSearch: string): boolean {
  if (!rawSearch) {
    return true;
  }
  if (!rawSearch.startsWith("?")) {
    return false;
  }

  const query = rawSearch.slice(1);
  if (!SAFE_RAW_QUERY_REGEX.test(query)) {
    return false;
  }

  let decoded: string;
  try {
    decoded = decodeURIComponent(query);
  } catch {
    return false;
  }

  return !FORBIDDEN_DECODED_QUERY_REGEX.test(decoded);
}

export type UrlValidationResult = {
  valid: boolean;
  isApi: boolean;
};

export function validateRequestPathAndQuery(
  rawPathname: string,
  rawSearch: string
): UrlValidationResult {
  const isApi =
    rawPathname === "/api" || rawPathname.startsWith("/api/");

  if (hasInvalidPathEncodingOrSlashes(rawPathname)) {
    return { valid: false, isApi };
  }

  if (!isValidQueryString(rawSearch)) {
    return { valid: false, isApi };
  }

  if (rawPathname === "/") {
    return { valid: true, isApi: false };
  }

  if (EXACT_SYSTEM_PATHS.has(rawPathname)) {
    return { valid: true, isApi: false };
  }

  if (rawPathname.startsWith("/.well-known/")) {
    return {
      valid: SAFE_WELL_KNOWN_PATH_REGEX.test(rawPathname),
      isApi: false,
    };
  }

  if (rawPathname.startsWith("/_next/")) {
    return {
      valid: SAFE_NEXT_INTERNAL_REGEX.test(rawPathname),
      isApi: false,
    };
  }

  if (
    rawPathname.startsWith("/assets/") ||
    rawPathname.startsWith("/css/") ||
    rawPathname.startsWith("/js/")
  ) {
    return {
      valid: SAFE_STATIC_PATH_REGEX.test(rawPathname),
      isApi: false,
    };
  }

  if (isApi) {
    return {
      valid: SAFE_API_PATH_REGEX.test(rawPathname),
      isApi: true,
    };
  }

  // Page routes: allow at most one trailing slash; every segment must only contain [a-zA-Z0-9-].
  const normalized =
    rawPathname.length > 1 && rawPathname.endsWith("/")
      ? rawPathname.slice(0, -1)
      : rawPathname;

  const segments = normalized.slice(1).split("/");
  const allSegmentsValid =
    segments.length > 0 && segments.every((seg) => isValidSlugSegment(seg));

  return { valid: allSegmentsValid, isApi: false };
}

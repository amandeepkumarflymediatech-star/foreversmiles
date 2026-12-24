import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  extractRawPathAndSearch,
  validateRequestPathAndQuery,
} from "@/lib/urlValidation";

const LEGACY_PERMANENT_REDIRECTS: Record<string, string> = {
  "/best-dental-clinic-in-ludhiana": "/",
  "/best-dental-clinic-in-raikot": "/",
  "/dental-aligners": "/dental-aligners-invisalign",
  "/book-appointment": "/contact-us",
  "/a-guide-to-teeth-cleaning-equipment": "/general-dentistry",
  "/category/smile": "/blog",
};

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

  const rawCheck = validateRequestPathAndQuery(rawPathname, rawSearch);
  const parsedCheck = validateRequestPathAndQuery(parsedPathname, parsedSearch);
  const nextCheck = validateRequestPathAndQuery(
    request.nextUrl.pathname || "/",
    request.nextUrl.search || ""
  );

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

  const currentPath = request.nextUrl.pathname || "/";
  const normalizedLegacyPath = (
    currentPath.length > 1 && currentPath.endsWith("/")
      ? currentPath.slice(0, -1)
      : currentPath
  ).toLowerCase();
  const legacyTarget = LEGACY_PERMANENT_REDIRECTS[normalizedLegacyPath];
  if (legacyTarget) {
    return NextResponse.redirect(
      buildRedirectUrl(request, legacyTarget, request.nextUrl.search || ""),
      308
    );
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", currentPath);
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};

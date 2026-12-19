import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  extractRawPathAndSearch,
  validateRequestPathAndQuery,
} from "@/lib/urlValidation";

function buildRedirectUrl(request: NextRequest, targetPath: string): URL {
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
    return new URL(targetPath, `${proto}://${host}`);
  }

  const fallback = request.nextUrl.clone();
  fallback.pathname = targetPath;
  fallback.search = "";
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

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname || "/");
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};

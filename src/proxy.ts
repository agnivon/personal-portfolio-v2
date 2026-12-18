import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const TRAILING_MALFORMED_PATH_RE = /[&$]+$/;

function hasMalformedPathEnding(pathname: string): boolean {
  if (TRAILING_MALFORMED_PATH_RE.test(pathname)) {
    return true;
  }

  try {
    const decoded = decodeURIComponent(pathname);
    return TRAILING_MALFORMED_PATH_RE.test(decoded);
  } catch {
    return false;
  }
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Googlebot's JS link extractor picks up React 19's "/$" and "/&" hydration
  // boundary markers from client chunks and attempts to crawl them.
  // Return 410 Gone + noindex so search engines permanently drop these URLs.
  if (hasMalformedPathEnding(pathname)) {
    return new NextResponse("Gone", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }

  // Redirect bare ?$ or ?& query artifacts (e.g. /?$) to the clean path
  if (
    searchParams.size === 1 &&
    ((searchParams.has("$") && searchParams.get("$") === "") ||
      (searchParams.has("&") && searchParams.get("&") === ""))
  ) {
    const cleanedUrl = request.nextUrl.clone();
    cleanedUrl.search = "";
    return NextResponse.redirect(cleanedUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except Next.js internals, static assets, studio, and API routes.
     */
    "/((?!_next/static|_next/image|favicon\\.ico|studio|api).*)",
  ],
};

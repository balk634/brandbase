import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prefersMarkdown } from "@/lib/agentMarkdown";

const LINK_HEADER =
  '</.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown"';

export function proxy(request: NextRequest) {
  const acceptHeader = request.headers.get("accept") || "";

  // 1. Content negotiation: only rewrite to markdown when the client explicitly prefers it over HTML
  if (prefersMarkdown(acceptHeader)) {
    const url = request.nextUrl.clone();
    url.pathname = "/api/agent-markdown";
    url.searchParams.set("path", request.nextUrl.pathname);

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-agent-path", request.nextUrl.pathname);

    const response = NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders,
      },
    });
    response.headers.set("Vary", "Accept");
    response.headers.set("Link", LINK_HEADER);
    return response;
  }

  // 2. Default browser/crawler traffic: serve standard HTML with discovery Link headers
  // Always include Vary: Accept so shared CDNs never serve cached markdown to HTML clients.
  const response = NextResponse.next();
  response.headers.set("Vary", "Accept");
  response.headers.set("Link", LINK_HEADER);
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes
     * - _next/static, _next/image
     * - static assets (.svg, .png, .jpg, .ico, .txt, .xml, etc.)
     */
    "/((?!api|_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|bmp|woff|woff2|txt|xml|json|md)$).*)",
  ],
};


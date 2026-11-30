import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest } from "next/server";

const handleI18nRouting = createMiddleware({
  ...routing,
  localeDetection: true, // Optional, enable this to use full detection stack
  defaultLocale: "fa",
});

// Renamed from 'middleware' to 'proxy' for Next.js 16
export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // If request is to `/`, force redirect to `/fa`
  if (pathname === "/") {
    request.nextUrl.pathname = "/fa";
    return Response.redirect(request.nextUrl);
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};

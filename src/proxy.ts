import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "es"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    "/((?!_next|api|media|cv|recursos|cotizador|favicon.ico|icon|apple-icon|robots.txt|sitemap.xml|opengraph-image).*)",
  ],
};

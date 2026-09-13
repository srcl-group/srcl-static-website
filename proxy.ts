import { NextRequest, NextResponse } from "next/server";
import { LOCALES } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = LOCALES.some(
    (l) => pathname.startsWith(`/${l}/`) || pathname === `/${l}`
  );

  if (hasLocale) return;

  const acceptLang = request.headers.get("accept-language") ?? "";
  const locale = acceptLang.toLowerCase().includes("bn") ? "bn" : "en";

  return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url));
}

export const config = {
  matcher: [
    "/((?!_next|api|assets|favicon\\.ico|icon\\.png|apple-icon\\.png|robots\\.txt|sitemap\\.xml|llms\\.txt).*)",
  ],
};

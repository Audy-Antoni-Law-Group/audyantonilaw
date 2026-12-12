import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LOCALES, DEFAULT_LOCALE } from "@/utils/i18n";

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Guard against redirect loops if the matcher is ever broadened
    const pathnameHasLocale = LOCALES.some(
        (locale) =>
            pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
    );

    if (pathnameHasLocale) return;

    request.nextUrl.pathname =
        pathname === "/" ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${pathname}`;

    return NextResponse.redirect(request.nextUrl);
}

export const config = {
    matcher: [
        // Bypass static localized pages (/en, /id), internal Next paths, API routes, OG images, and static files
        "/((?!en(?:/|$)|id(?:/|$)|api|_next/static|_next/image|opengraph-image|twitter-image|favicon.ico|.*\\..*).*)",
    ],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LOCALES, DEFAULT_LOCALE } from "@/utils/i18n";
import { SITE_URL } from "@/utils/canonical";

const CANONICAL_URL = new URL(SITE_URL);
const APEX_HOST = CANONICAL_URL.hostname.replace(/^www\./, "");

export function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const rawHost =
        request.headers.get("x-forwarded-host") ??
        request.headers.get("host") ??
        request.nextUrl.hostname;
    const requestHost = rawHost.split(":")[0].toLowerCase();
    const isApexHost = requestHost === APEX_HOST;

    const pathnameHasLocale = LOCALES.some(
        (locale) =>
            pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
    );

    if (pathnameHasLocale && !isApexHost) return;

    const localizedPath = pathnameHasLocale
        ? pathname
        : pathname === "/"
          ? `/${DEFAULT_LOCALE}`
          : `/${DEFAULT_LOCALE}${pathname}`;

    if (isApexHost) {
        return NextResponse.redirect(
            `${SITE_URL}${localizedPath}${search}`,
            301,
        );
    }

    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = localizedPath;
    return NextResponse.redirect(targetUrl, 301);
}

export const config = {
    matcher: [
        // Bypass static localized pages (/en, /id), internal Next paths, API routes, OG images, and static files
        "/((?!en(?:/|$)|id(?:/|$)|api|_next/static|_next/image|opengraph-image|twitter-image|favicon.ico|.*\\..*).*)",
    ],
};

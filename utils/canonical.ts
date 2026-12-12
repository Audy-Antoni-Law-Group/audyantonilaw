import type { Metadata } from "next";
import type { Locale } from "@/utils/i18n";

export const SITE_URL = "https://www.audyantonilaw.com";
const SITE_NAME = "A&A Counsellors at Law";
function getDefaultOgImage(lang: Locale) {
    return {
        url: `/${lang}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "AUDY & ANTONI Counsellors at Law — Indonesian Law Firm",
    };
}

/**
 * Generates the canonical URL for a page
 * @param lang - The language code (en or id)
 * @param pathname - The pathname of the page
 * @returns The full canonical URL
 */
export function getCanonicalUrl(lang: Locale, pathname: string): string {
    const cleanPathname = pathname.startsWith("/")
        ? pathname.slice(1)
        : pathname;

    if (!cleanPathname) {
        return `${SITE_URL}/${lang}`;
    }

    return `${SITE_URL}/${lang}/${cleanPathname}`;
}

export function getPageAlternates(
    lang: Locale,
    pathname: string,
): NonNullable<Metadata["alternates"]> {
    const enUrl = getCanonicalUrl("en", pathname);
    const idUrl = getCanonicalUrl("id", pathname);

    return {
        canonical: getCanonicalUrl(lang, pathname),
        languages: {
            en: enUrl,
            id: idUrl,
            "x-default": enUrl,
        },
    };
}

export function buildPageMetadata({
    lang,
    pathname,
    title,
    description,
}: {
    lang: Locale;
    pathname: string;
    title: string;
    description: string;
}): Metadata {
    const fullTitle = `${title} | ${SITE_NAME}`;
    const url = getCanonicalUrl(lang, pathname);

    const ogImage = getDefaultOgImage(lang);

    return {
        title,
        description,
        alternates: getPageAlternates(lang, pathname),
        openGraph: {
            type: "website",
            locale: lang === "id" ? "id_ID" : "en_US",
            alternateLocale: lang === "id" ? "en_US" : "id_ID",
            url,
            siteName: SITE_NAME,
            title: fullTitle,
            description,
            images: [ogImage],
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [ogImage.url],
        },
    };
}

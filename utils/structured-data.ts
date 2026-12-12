import type { Dictionary, Partner, PracticeArea } from "@/dictionaries/types";
import { SITE_URL, getCanonicalUrl } from "@/utils/canonical";
import type { Locale } from "@/utils/i18n";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function buildLegalServiceJsonLd(lang: Locale, dict: Dictionary) {
    return {
        "@context": "https://schema.org",
        "@type": "LegalService",
        "@id": ORGANIZATION_ID,
        name: "AUDY & ANTONI Counsellors at Law",
        alternateName: "A&A Counsellors at Law",
        url: getCanonicalUrl(lang, ""),
        logo: `${SITE_URL}/images/logo.png`,
        image: `${SITE_URL}/${lang}/opengraph-image`,
        description: dict.meta.home,
        telephone: dict.contact.phone,
        email: dict.contact.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: dict.contact.address,
            addressLocality: "Jakarta Selatan",
            addressRegion: "DKI Jakarta",
            postalCode: "12130",
            addressCountry: "ID",
        },
        areaServed: {
            "@type": "Country",
            name: "Indonesia",
        },
        availableLanguage: ["English", "Indonesian"],
        inLanguage: lang,
    };
}

export function buildBreadcrumbJsonLd(
    items: Array<{ name: string; url: string }>,
) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };
}

export function buildPartnerPersonJsonLd(
    lang: Locale,
    partner: Partner,
    imageUrl?: string,
) {
    return {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${getCanonicalUrl(lang, `our-people/${partner.id}`)}#person`,
        name: partner.name,
        jobTitle: partner.title,
        description: partner.bio[0],
        url: getCanonicalUrl(lang, `our-people/${partner.id}`),
        ...(imageUrl ? { image: `${SITE_URL}${imageUrl}` } : {}),
        ...(partner.email ? { email: `mailto:${partner.email}` } : {}),
        ...(partner.languages ? { knowsLanguage: partner.languages } : {}),
        ...(partner.education
            ? {
                  alumniOf: partner.education.map((edu) => ({
                      "@type": "EducationalOrganization",
                      name: edu,
                  })),
              }
            : {}),
        worksFor: {
            "@id": ORGANIZATION_ID,
        },
    };
}

export function buildPracticeServiceJsonLd(
    lang: Locale,
    area: PracticeArea,
    categoryTitle: string,
) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: area.name,
        serviceType: categoryTitle,
        description: area.description,
        url: getCanonicalUrl(lang, `practice-area/${area.slug}`),
        provider: {
            "@id": ORGANIZATION_ID,
        },
        areaServed: {
            "@type": "Country",
            name: "Indonesia",
        },
        inLanguage: lang,
    };
}

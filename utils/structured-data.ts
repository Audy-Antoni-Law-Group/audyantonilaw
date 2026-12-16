import type { Dictionary, Partner, PracticeArea } from "@/dictionaries/types";
import { SITE_URL, getCanonicalUrl } from "@/utils/canonical";
import type { Locale } from "@/utils/i18n";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const CORE_KNOWS_ABOUT: Record<Locale, string[]> = {
    en: [
        "Debt Restructuring and Debt Recovery",
        "Suspension of Debt Payment Obligations (PKPU) and Bankruptcy",
        "Corporate Criminal Law and White-Collar Crime",
        "Fraud, Embezzlement, and Anti-Corruption Defense (KPK)",
        "Commercial Litigation and Breach of Contract",
        "Commercial Arbitration (BANI and SIAC)",
        "Energy, Mining, Oil, and Gas Law in Indonesia",
    ],
    id: [
        "Restrukturisasi Utang dan Penagihan Utang",
        "Penundaan Kewajiban Pembayaran Utang (PKPU) dan Kepailitan",
        "Pidana Korporasi dan Kejahatan Kerah Putih",
        "Tindak Pidana Penipuan, Penggelapan, Korupsi, dan TPPU",
        "Litigasi Komersial, Wanprestasi, dan Perbuatan Melawan Hukum",
        "Arbitrase Komersial (BANI dan SIAC)",
        "Hukum Energi, Pertambangan, Minyak, dan Gas Bumi (Migas)",
    ],
};

export function buildLegalServiceJsonLd(lang: Locale, dict: Dictionary) {
    const allAreas = [
        ...dict.practices.litigation.areas,
        ...dict.practices.corporate.areas,
    ];

    const partnerNodes = dict.partners.list.map((partner) => ({
        "@type": "Person",
        "@id": `${getCanonicalUrl(lang, `our-people/${partner.id}`)}#person`,
        name: partner.name,
        jobTitle: partner.title,
        url: getCanonicalUrl(lang, `our-people/${partner.id}`),
    }));

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": WEBSITE_ID,
                url: getCanonicalUrl(lang, ""),
                name: "AUDY & ANTONI Counsellors at Law",
                alternateName: "A&A Counsellors at Law",
                inLanguage: lang,
                publisher: {
                    "@id": ORGANIZATION_ID,
                },
            },
            {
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
                    addressCountry: "ID",
                },
                areaServed: {
                    "@type": "Country",
                    name: "Indonesia",
                },
                availableLanguage: ["English", "Indonesian"],
                inLanguage: lang,
                knowsAbout: CORE_KNOWS_ABOUT[lang],
                founder: partnerNodes,
                employee: partnerNodes,
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: dict.practices.title,
                    itemListElement: allAreas.map((area) => ({
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            "@id": `${getCanonicalUrl(lang, `practice-area/${area.slug}`)}#service`,
                            name: area.name,
                            url: getCanonicalUrl(
                                lang,
                                `practice-area/${area.slug}`,
                            ),
                        },
                    })),
                },
            },
        ],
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
        ...(partner.knowsAbout ? { knowsAbout: partner.knowsAbout } : {}),
        ...(partner.membership
            ? {
                  memberOf: partner.membership.map((org) => ({
                      "@type": "Organization",
                      name: org,
                  })),
              }
            : {}),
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
    const url = getCanonicalUrl(lang, `practice-area/${area.slug}`);
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${url}#service`,
        name: area.name,
        serviceType: area.name,
        category: categoryTitle,
        description: area.metaDescription ?? area.description,
        url,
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

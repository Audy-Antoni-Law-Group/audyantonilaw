import type { MetadataRoute } from "next";
import enDict from "@/dictionaries/en.json";
import idDict from "@/dictionaries/id.json";
import { LOCALES } from "@/utils/i18n";
import { getCanonicalUrl } from "@/utils/canonical";

const STATIC_ROUTES = [
    "",
    "/about-the-firm",
    "/our-people",
    "/practice-area",
    "/career",
    "/contact-us",
] as const;

const FLAGSHIP_PRACTICE_SLUGS = new Set([
    "debt-restructuring-and-recovery",
    "white-collar-criminal-litigation",
    "civil-and-commercial-litigation",
    "arbitration-and-alternative-dispute-resolution",
    "project-infrastructure-and-construction",
]);

export default function sitemap(): MetadataRoute.Sitemap {
    const partnerIds = Array.from(
        new Set([
            ...enDict.partners.list.map((partner) => partner.id),
            ...idDict.partners.list.map((partner) => partner.id),
        ]),
    );

    const practiceSlugs = Array.from(
        new Set([
            ...enDict.practices.corporate.areas.map((a) => a.slug),
            ...enDict.practices.litigation.areas.map((a) => a.slug),
            ...idDict.practices.corporate.areas.map((a) => a.slug),
            ...idDict.practices.litigation.areas.map((a) => a.slug),
        ]),
    );

    const entries: MetadataRoute.Sitemap = [];

    for (const lang of LOCALES) {
        for (const route of STATIC_ROUTES) {
            const enUrl = getCanonicalUrl("en", route);
            entries.push({
                url: getCanonicalUrl(lang, route),
                changeFrequency: route === "" ? "weekly" : "monthly",
                priority: route === "" ? 1.0 : 0.8,
                alternates: {
                    languages: {
                        en: enUrl,
                        id: getCanonicalUrl("id", route),
                        "x-default": enUrl,
                    },
                },
            });
        }

        for (const partnerId of partnerIds) {
            const partnerPath = `our-people/${partnerId}`;
            const enUrl = getCanonicalUrl("en", partnerPath);
            entries.push({
                url: getCanonicalUrl(lang, partnerPath),
                changeFrequency: "monthly",
                priority: 0.75,
                alternates: {
                    languages: {
                        en: enUrl,
                        id: getCanonicalUrl("id", partnerPath),
                        "x-default": enUrl,
                    },
                },
            });
        }

        for (const practiceSlug of practiceSlugs) {
            const practicePath = `practice-area/${practiceSlug}`;
            const enUrl = getCanonicalUrl("en", practicePath);
            entries.push({
                url: getCanonicalUrl(lang, practicePath),
                changeFrequency: "monthly",
                priority: FLAGSHIP_PRACTICE_SLUGS.has(practiceSlug) ? 0.9 : 0.75,
                alternates: {
                    languages: {
                        en: enUrl,
                        id: getCanonicalUrl("id", practicePath),
                        "x-default": enUrl,
                    },
                },
            });
        }
    }

    return entries;
}

import { getDictionary } from "@/utils/get-dictionary";
import {
    buildPageMetadata,
    getCanonicalUrl,
    getPageAlternates,
} from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { getPartnerImage } from "@/utils/partner-images";
import {
    buildBreadcrumbJsonLd,
    buildPartnerPersonJsonLd,
} from "@/utils/structured-data";
import enDict from "@/dictionaries/en.json";
import idDict from "@/dictionaries/id.json";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import BatikFooter from "@/components/layout/BatikFooter";
import PartnerBanner from "@/components/hero/PartnerBanner";
import PartnerDetailContent from "@/components/our-people/PartnerDetailContent";
import type { Metadata } from "next";

type PageProps = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
    const slugs = new Set([
        ...enDict.partners.list.map((partner) => partner.id),
        ...idDict.partners.list.map((partner) => partner.id),
    ]);
    return Array.from(slugs, (slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang: rawLang, slug } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    const partner = dict.partners.list.find((p) => p.id === slug);

    if (!partner) {
        return {
            alternates: getPageAlternates(lang, `our-people/${slug}`),
        };
    }

    return buildPageMetadata({
        lang,
        pathname: `our-people/${slug}`,
        title: `${partner.name} — ${partner.title}`,
        description: partner.metaDescription ?? partner.bio[0].slice(0, 152),
    });
}

export default async function PartnerDetail({ params }: PageProps) {
    const { lang: rawLang, slug } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);

    const partner = dict.partners.list.find((p) => p.id === slug);
    if (!partner) notFound();

    const partnerImg = getPartnerImage(partner.id);
    const breadcrumbData = buildBreadcrumbJsonLd([
        { name: dict.navigation.home, url: getCanonicalUrl(lang, "") },
        { name: dict.partners.title, url: getCanonicalUrl(lang, "our-people") },
        {
            name: partner.name,
            url: getCanonicalUrl(lang, `our-people/${partner.id}`),
        },
    ]);
    const personData = buildPartnerPersonJsonLd(
        lang,
        partner,
        partnerImg ? `/images/profiles/${partner.id}.webp` : undefined,
    );

    return (
        <div className="min-h-screen">
            <JsonLd data={breadcrumbData} />
            <JsonLd data={personData} />
            <PartnerBanner title={partner.title} name={partner.name} />
            <PartnerDetailContent partner={partner} dict={dict} lang={lang} />
            <BatikFooter />
        </div>
    );
}

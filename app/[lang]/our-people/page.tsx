import { getDictionary } from "@/utils/get-dictionary";
import { buildPageMetadata, getCanonicalUrl } from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { heroImages } from "@/utils/hero-images";
import { buildBreadcrumbJsonLd } from "@/utils/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import BatikFooter from "@/components/layout/BatikFooter";
import PageHero from "@/components/hero/PageHero";
import PartnersList from "@/components/our-people/PartnersList";
import CtaBanner from "@/components/shared/CtaBanner";
import type { Metadata } from "next";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    return buildPageMetadata({
        lang,
        pathname: "our-people",
        title: dict.partners.title,
        description: dict.meta.partners,
    });
}

export default async function Partners({ params }: PageProps) {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);

    const breadcrumbData = buildBreadcrumbJsonLd([
        { name: dict.navigation.home, url: getCanonicalUrl(lang, "") },
        { name: dict.partners.title, url: getCanonicalUrl(lang, "our-people") },
    ]);

    return (
        <div className="min-h-screen">
            <JsonLd data={breadcrumbData} />
            <PageHero
                backgroundImage={heroImages.team}
                title={dict.partners.title}
                subtitle={dict.partners.subtitle}
            />
            <PartnersList dict={dict} lang={lang} />
            <CtaBanner lang={lang} dict={dict} />
            <BatikFooter />
        </div>
    );
}

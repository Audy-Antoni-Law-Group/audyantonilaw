import { getDictionary } from "@/utils/get-dictionary";
import { buildPageMetadata } from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { heroImages } from "@/utils/hero-images";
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
        description: dict.partners.subtitle,
    });
}

export default async function Partners({ params }: PageProps) {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);

    return (
        <div className="min-h-screen">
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

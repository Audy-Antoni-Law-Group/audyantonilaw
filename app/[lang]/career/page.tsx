import { getDictionary } from "@/utils/get-dictionary";
import { buildPageMetadata } from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { heroImages } from "@/utils/hero-images";
import BatikFooter from "@/components/layout/BatikFooter";
import PageHero from "@/components/hero/PageHero";
import CareerContent from "@/components/career/CareerContent";
import CareerHeroEmail from "@/components/career/CareerHeroEmail";
import type { Metadata } from "next";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    return buildPageMetadata({
        lang,
        pathname: "career",
        title: dict.career.title,
        description: dict.career.description,
    });
}

export default async function Career({ params }: PageProps) {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);

    return (
        <div className="min-h-screen">
            <PageHero
                backgroundImage={heroImages.career}
                title={dict.career.title}
                subtitle={dict.career.subtitle}
            >
                <CareerHeroEmail dict={dict} />
            </PageHero>
            <CareerContent dict={dict} />
            <BatikFooter />
        </div>
    );
}

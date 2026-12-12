import { getDictionary } from "@/utils/get-dictionary";
import { buildPageMetadata } from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { heroImages } from "@/utils/hero-images";
import BatikFooter from "@/components/layout/BatikFooter";
import PageHero from "@/components/hero/PageHero";
import AboutContent from "@/components/about/AboutContent";
import type { Metadata } from "next";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    return buildPageMetadata({
        lang,
        pathname: "about-the-firm",
        title: dict.about.title,
        description: dict.about.subtitle,
    });
}

export default async function About({ params }: PageProps) {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);

    return (
        <div className="min-h-screen">
            <PageHero
                backgroundImage={heroImages.about}
                title={dict.about.title}
                subtitle={dict.about.subtitle}
            />
            <AboutContent dict={dict} />
            <BatikFooter />
        </div>
    );
}

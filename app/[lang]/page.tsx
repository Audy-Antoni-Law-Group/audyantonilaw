import { getDictionary } from "@/utils/get-dictionary";
import { buildPageMetadata } from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { heroImages } from "@/utils/hero-images";
import Link from "next/link";
import { FadeInHero } from "@/components/shared/FadeInHero";
import { ArrowRightIcon } from "@/components/icons";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/hero/PageHero";
import type { Metadata } from "next";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    return buildPageMetadata({
        lang,
        pathname: "",
        title: dict.home.seoTitle,
        description: dict.meta.home,
        absoluteTitle: true,
    });
}

export default async function Home({ params }: PageProps) {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);

    return (
        <PageHero
            backgroundImage={heroImages.main}
            title={dict.home.title}
            subtitle={dict.home.description}
            variant="home"
            footer={
                <FadeInHero delay={0.25}>
                    <Footer variant="transparent" />
                </FadeInHero>
            }
        >
            <FadeInHero delay={0.18}>
                <div className="mt-8 flex flex-row flex-wrap gap-3 sm:gap-4 md:mt-14">
                    <Link
                        className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-gray-900 transition-transform hover:scale-105 active:scale-95 sm:h-14 sm:px-10 sm:text-base"
                        href={`/${lang}/contact-us`}
                    >
                        {dict.navigation.contact}
                    </Link>
                    <Link
                        className="group inline-flex h-11 items-center justify-center px-4 text-sm font-medium text-white transition-all sm:h-14 sm:px-6 sm:text-base"
                        href={`/${lang}/practice-area`}
                    >
                        <span className="border-b border-white/40 pb-0.5 transition-colors group-hover:border-white">
                            {dict.navigation.practices}
                        </span>
                        <ArrowRightIcon className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
                    </Link>
                </div>
            </FadeInHero>
        </PageHero>
    );
}

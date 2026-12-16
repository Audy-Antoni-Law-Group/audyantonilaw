import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import enDict from "@/dictionaries/en.json";
import idDict from "@/dictionaries/id.json";
import type { Dictionary, PracticeArea } from "@/dictionaries/types";
import { getDictionary } from "@/utils/get-dictionary";
import { buildPageMetadata, getCanonicalUrl, getPageAlternates } from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { heroImages } from "@/utils/hero-images";
import {
    buildBreadcrumbJsonLd,
    buildPracticeServiceJsonLd,
} from "@/utils/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { FadeInHero } from "@/components/shared/FadeInHero";
import CtaBanner from "@/components/shared/CtaBanner";
import BatikFooter from "@/components/layout/BatikFooter";
import { ArrowRightIcon } from "@/components/icons";

type PageProps = { params: Promise<{ lang: string; slug: string }> };

function findPracticeArea(
    dict: Dictionary,
    slug: string,
): {
    area: PracticeArea;
    categoryTitle: string;
    siblings: PracticeArea[];
} | null {
    const corp = dict.practices.corporate.areas.find((a) => a.slug === slug);
    if (corp) {
        return {
            area: corp,
            categoryTitle: dict.practices.corporate.title,
            siblings: dict.practices.corporate.areas.filter((a) => a.slug !== slug),
        };
    }

    const lit = dict.practices.litigation.areas.find((a) => a.slug === slug);
    if (lit) {
        return {
            area: lit,
            categoryTitle: dict.practices.litigation.title,
            siblings: dict.practices.litigation.areas.filter((a) => a.slug !== slug),
        };
    }

    return null;
}

function truncateDescription(text: string, maxLength = 158): string {
    if (text.length <= maxLength) return text;
    const trimmed = text.slice(0, maxLength - 1);
    const lastSpace = trimmed.lastIndexOf(" ");
    return `${trimmed.slice(0, lastSpace > 80 ? lastSpace : trimmed.length)}…`;
}

export function generateStaticParams() {
    const slugs = new Set([
        ...enDict.practices.corporate.areas.map((a) => a.slug),
        ...enDict.practices.litigation.areas.map((a) => a.slug),
        ...idDict.practices.corporate.areas.map((a) => a.slug),
        ...idDict.practices.litigation.areas.map((a) => a.slug),
    ]);
    return Array.from(slugs, (slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang: rawLang, slug } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    const match = findPracticeArea(dict, slug);

    if (!match) {
        return {
            alternates: getPageAlternates(lang, `practice-area/${slug}`),
        };
    }

    return buildPageMetadata({
        lang,
        pathname: `practice-area/${slug}`,
        title: match.area.seoTitle ?? match.area.name,
        description:
            match.area.metaDescription ??
            truncateDescription(match.area.description),
    });
}

export default async function PracticeAreaDetail({ params }: PageProps) {
    const { lang: rawLang, slug } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    const match = findPracticeArea(dict, slug);

    if (!match) notFound();

    const { area, categoryTitle, siblings } = match;

    const breadcrumbData = buildBreadcrumbJsonLd([
        { name: dict.navigation.home, url: getCanonicalUrl(lang, "") },
        {
            name: dict.practices.title,
            url: getCanonicalUrl(lang, "practice-area"),
        },
        {
            name: area.name,
            url: getCanonicalUrl(lang, `practice-area/${area.slug}`),
        },
    ]);
    const serviceData = buildPracticeServiceJsonLd(lang, area, categoryTitle);

    return (
        <div className="min-h-screen">
            <JsonLd data={breadcrumbData} />
            <JsonLd data={serviceData} />

            {/* Compact Hero Banner */}
            <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden">
                <div className="absolute inset-0 -z-10 bg-black">
                    <Image
                        src={heroImages.practices}
                        alt=""
                        fill
                        sizes="100vw"
                        placeholder="blur"
                        preload
                        className="object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
                </div>
                <div className="relative z-10 mx-auto max-w-4xl px-6 pt-24 pb-16 text-center text-white md:pt-28">
                    <FadeInHero delay={0} duration={0.5}>
                        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#C8A97E] md:text-sm">
                            {categoryTitle}
                        </p>
                    </FadeInHero>
                    <FadeInHero delay={0.08} duration={0.55}>
                        <h1 className="font-serif text-3xl font-light leading-tight tracking-tight drop-shadow-2xl sm:text-5xl md:text-6xl">
                            {area.name}
                        </h1>
                    </FadeInHero>
                </div>
            </section>

            {/* Detail Content */}
            <section className="relative bg-white [clip-path:inset(0)]">
                <div
                    className="fixed inset-0 pointer-events-none z-0"
                    aria-hidden="true"
                >
                    <Image
                        src="/images/backgrounds/CONTENT-BG-3.webp"
                        alt=""
                        fill
                        sizes="100vw"
                        quality={60}
                        className="object-cover opacity-[0.06]"
                    />
                </div>

                <div className="container relative z-10 mx-auto max-w-7xl px-6 pt-10 md:px-12 md:pt-14">
                    <Link
                        href={`/${lang}/practice-area`}
                        className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-gray-400 transition-colors hover:text-gray-900"
                    >
                        {dict.practices.backLabel}
                    </Link>
                </div>

                <div className="container relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-20">
                    <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
                        <article className="lg:col-span-8">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
                                {dict.practices.overviewLabel}
                            </p>
                            <div className="mb-8 h-px w-20 bg-gray-900" />
                            <p className="font-serif text-xl font-light leading-[1.9] text-gray-700 md:text-2xl md:leading-[1.85]">
                                {area.description}
                            </p>
                        </article>

                        <aside className="lg:col-span-4">
                            <div className="border border-gray-200/80 bg-white/90 p-8 shadow-sm">
                                <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                                    {dict.practices.relatedTitle}
                                </h2>
                                <ul className="divide-y divide-gray-100">
                                    {siblings.map((sibling) => (
                                        <li key={sibling.slug}>
                                            <Link
                                                href={`/${lang}/practice-area/${sibling.slug}`}
                                                className="group flex items-center justify-between gap-4 py-3.5 text-sm text-gray-700 transition-colors hover:text-gray-900"
                                            >
                                                <span className="font-serif text-base font-light">
                                                    {sibling.name}
                                                </span>
                                                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-[#C8A97E]" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <CtaBanner lang={lang} dict={dict} />
            <BatikFooter />
        </div>
    );
}

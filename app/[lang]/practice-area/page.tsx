import { getDictionary } from "@/utils/get-dictionary";
import { buildPageMetadata, getCanonicalUrl } from "@/utils/canonical";
import { resolveLocale } from "@/utils/i18n";
import { heroImages } from "@/utils/hero-images";
import { buildBreadcrumbJsonLd } from "@/utils/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import Image from "next/image";
import BatikFooter from "@/components/layout/BatikFooter";
import PageHero from "@/components/hero/PageHero";
import PracticeAreaList from "@/components/practice-area/PracticeAreaList";
import BusinessSectors from "@/components/shared/BusinessSectors";
import type { Metadata } from "next";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);
    return buildPageMetadata({
        lang,
        pathname: "practice-area",
        title: dict.practices.title,
        description: dict.meta.practices,
    });
}

export default async function PracticeArea({ params }: PageProps) {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const dict = await getDictionary(lang);

    const breadcrumbData = buildBreadcrumbJsonLd([
        { name: dict.navigation.home, url: getCanonicalUrl(lang, "") },
        {
            name: dict.practices.title,
            url: getCanonicalUrl(lang, "practice-area"),
        },
    ]);

    return (
        <div className="min-h-screen">
            <JsonLd data={breadcrumbData} />
            <PageHero
                backgroundImage={heroImages.practices}
                title={dict.practices.title}
                subtitle={dict.practices.subtitle}
            />

            <div className="relative" style={{ clipPath: "inset(0)" }}>
                <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
                    <Image
                        src="/images/backgrounds/CONTENT-BG-3.webp"
                        alt=""
                        fill
                        sizes="100vw"
                        quality={60}
                        className="object-cover opacity-[0.07]"
                    />
                </div>

                <PracticeAreaList
                    lang={lang}
                    headerText={dict.practices.headerText}
                    corporateTitle={dict.practices.corporate.title}
                    corporateAreas={dict.practices.corporate.areas}
                    litigationTitle={dict.practices.litigation.title}
                    litigationAreas={dict.practices.litigation.areas}
                    learnMoreText={dict.practices.learnMore}
                    sidebarLabel={dict.practices.sidebarLabel}
                    sidebarCloseLabel={dict.practices.sidebarClose}
                />
            </div>

            <BusinessSectors
                label={dict.practices.sectors.label}
                title={dict.practices.sectors.title}
                description={dict.practices.sectors.description}
                sectors={dict.practices.sectors.list}
            />

            <BatikFooter />
        </div>
    );
}

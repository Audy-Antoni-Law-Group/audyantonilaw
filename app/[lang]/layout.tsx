import type { Metadata, Viewport } from "next";
import { Lora } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/components/layout/Navbar";
import MotionProvider from "@/components/providers/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { getDictionary } from "@/utils/get-dictionary";
import { LOCALES, isLocale, resolveLocale } from "@/utils/i18n";
import {
    SITE_URL,
    getCanonicalUrl,
    getDefaultOgImage,
    getPageAlternates,
} from "@/utils/canonical";
import { buildLegalServiceJsonLd } from "@/utils/structured-data";

const lora = Lora({
    variable: "--font-lora",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    display: "swap",
});

export function generateStaticParams() {
    return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
    themeColor: "#000000",
};

type LayoutProps = Readonly<{
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}>;

const DEFAULT_TITLES = {
    en: "Audy & Antoni | Jakarta Corporate, Litigation & Energy Law Firm",
    id: "Audy & Antoni | Firma Hukum Litigasi, PKPU & Korporasi Jakarta",
} as const;

const DEFAULT_DESCRIPTIONS = {
    en: "Jakarta law firm for debt restructuring (PKPU) & recovery, white-collar crime defense, commercial litigation, arbitration, and energy, mining, oil & gas.",
    id: "Firma hukum Jakarta untuk restrukturisasi utang (PKPU) & penagihan, pidana korporasi & kerah putih, litigasi komersial, wanprestasi, arbitrase, dan migas.",
} as const;

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const defaultTitle = DEFAULT_TITLES[lang];
    const description = DEFAULT_DESCRIPTIONS[lang];
    const ogImage = getDefaultOgImage(lang);

    return {
        metadataBase: new URL(SITE_URL),
        title: {
            default: defaultTitle,
            template: "%s | Audy & Antoni",
        },
        description,
        authors: [{ name: "AUDY & ANTONI Counsellors at Law" }],
        creator: "AUDY & ANTONI Counsellors at Law",
        publisher: "AUDY & ANTONI Counsellors at Law",
        formatDetection: { email: false, address: false, telephone: false },
        icons: {
            apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
        },
        openGraph: {
            type: "website",
            locale: lang === "id" ? "id_ID" : "en_US",
            alternateLocale: lang === "id" ? "en_US" : "id_ID",
            url: getCanonicalUrl(lang, ""),
            siteName: "A&A Counsellors at Law",
            title: defaultTitle,
            description,
            images: [ogImage],
        },
        twitter: {
            card: "summary_large_image",
            title: defaultTitle,
            description,
            images: [ogImage.url],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        alternates: getPageAlternates(lang, ""),
    };
}

export default async function RootLayout({ children, params }: LayoutProps) {
    const { lang: rawLang } = await params;
    if (!isLocale(rawLang)) {
        notFound();
    }

    const dict = await getDictionary(rawLang);
    const legalServiceData = buildLegalServiceJsonLd(rawLang, dict);

    return (
        <html lang={rawLang}>
            <body className={`${lora.variable} antialiased`}>
                <JsonLd data={legalServiceData} />
                <MotionProvider>
                    <Navbar lang={rawLang} navigation={dict.navigation} />
                    {children}
                </MotionProvider>
            </body>
        </html>
    );
}

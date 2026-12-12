import type { Metadata, Viewport } from "next";
import { Lora } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/components/layout/Navbar";
import MotionProvider from "@/components/providers/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { getDictionary } from "@/utils/get-dictionary";
import { LOCALES, isLocale, resolveLocale } from "@/utils/i18n";
import { SITE_URL, getCanonicalUrl, getPageAlternates } from "@/utils/canonical";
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

const DEFAULT_DESCRIPTIONS = {
    en: "AUDY & ANTONI Counsellors at Law — a Jakarta law firm specializing in corporate law, M&A, commercial litigation, arbitration, and PKPU restructuring in Indonesia.",
    id: "AUDY & ANTONI Counsellors at Law — firma hukum di Jakarta yang berfokus pada hukum korporasi, M&A, litigasi komersial, arbitrase, dan restrukturisasi PKPU.",
} as const;

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);
    const description = DEFAULT_DESCRIPTIONS[lang];

    return {
        metadataBase: new URL(SITE_URL),
        title: {
            default: "A&A Counsellors at Law | Audy & Antoni",
            template: "%s | A&A Counsellors at Law",
        },
        description,
        keywords: [
            "Indonesian law firm",
            "corporate law",
            "litigation",
            "dispute resolution",
            "commercial law",
            "Jakarta law firm",
            "Audy & Antoni",
            "A&A Counsellors",
            "legal services Indonesia",
            "business law",
            "arbitration",
            "bankruptcy law",
            "M&A Indonesia",
        ],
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
            title: "A&A Counsellors at Law | Audy & Antoni",
            description,
            images: [
                {
                    url: `/${lang}/opengraph-image`,
                    width: 1200,
                    height: 630,
                    alt: "AUDY & ANTONI Counsellors at Law — Indonesian Law Firm",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: "A&A Counsellors at Law | Audy & Antoni",
            description,
            images: [`/${lang}/opengraph-image`],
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

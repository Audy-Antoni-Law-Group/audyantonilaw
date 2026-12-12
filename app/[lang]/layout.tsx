import type { Metadata, Viewport } from "next";
import { Lora } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/components/layout/Navbar";
import MotionProvider from "@/components/providers/MotionProvider";
import { getDictionary } from "@/utils/get-dictionary";
import { LOCALES, isLocale, resolveLocale } from "@/utils/i18n";
import { SITE_URL, getCanonicalUrl, getPageAlternates } from "@/utils/canonical";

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
    en: "AUDY & ANTONI Counsellors at Law - A trusted Indonesian law firm specializing in corporate law, litigation, dispute resolution, and commercial legal services. Unlocking potential, safeguarding success.",
    id: "AUDY & ANTONI Counsellors at Law - Firma hukum Indonesia terpercaya yang mengkhususkan diri dalam hukum korporasi, litigasi, penyelesaian sengketa, dan layanan hukum komersial.",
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
                    url: "/images/backgrounds/batik-main-bg.webp",
                    width: 1200,
                    height: 630,
                    alt: "A&A Counsellors at Law - Indonesian Law Firm",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: "A&A Counsellors at Law | Audy & Antoni",
            description,
            images: ["/images/backgrounds/batik-main-bg.webp"],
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

    return (
        <html lang={rawLang}>
            <body className={`${lora.variable} antialiased`}>
                <MotionProvider>
                    <Navbar lang={rawLang} navigation={dict.navigation} />
                    {children}
                </MotionProvider>
            </body>
        </html>
    );
}

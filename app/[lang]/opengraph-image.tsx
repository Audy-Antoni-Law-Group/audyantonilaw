import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LOCALES, resolveLocale } from "@/utils/i18n";

export const alt = "AUDY & ANTONI Counsellors at Law — Indonesian Law Firm";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
    return LOCALES.map((lang) => ({ lang }));
}

const TAGLINE = {
    en: "Unlocking potential, safeguarding success.",
    id: "Membuka potensi, menjaga keberhasilan.",
} as const;

const SUBTITLE = {
    en: "Commercial Litigation · Debt Restructuring · White-Collar Crime · Energy & Mining",
    id: "Litigasi Komersial · Restrukturisasi Utang · Pidana Korporasi · Energi & Pertambangan",
} as const;

export default async function OpenGraphImage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang: rawLang } = await params;
    const lang = resolveLocale(rawLang);

    const logoBuffer = await readFile(
        join(process.cwd(), "public/images/logo.png"),
    );
    const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#0A0A0A",
                    color: "#FFFFFF",
                    padding: "64px 80px",
                    fontFamily: "Georgia, serif",
                    border: "1px solid rgba(200, 169, 126, 0.25)",
                }}
            >
                {/* Header */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "20px",
                    }}
                >
                    <img
                        src={logoDataUri}
                        alt=""
                        width={76}
                        height={76}
                        style={{ objectFit: "contain" }}
                    />
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <span
                            style={{
                                fontSize: "26px",
                                fontWeight: 600,
                                letterSpacing: "0.08em",
                                color: "#FFFFFF",
                            }}
                        >
                            AUDY &amp; ANTONI
                        </span>
                        <span
                            style={{
                                fontSize: "13px",
                                letterSpacing: "0.28em",
                                color: "rgba(255, 255, 255, 0.65)",
                                marginTop: "4px",
                            }}
                        >
                            COUNSELLORS AT LAW
                        </span>
                    </div>
                </div>

                {/* Main Tagline */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        maxWidth: "900px",
                    }}
                >
                    <div
                        style={{
                            width: "96px",
                            height: "2px",
                            backgroundColor: "#C8A97E",
                            marginBottom: "32px",
                        }}
                    />
                    <div
                        style={{
                            fontSize: "58px",
                            fontWeight: 400,
                            lineHeight: 1.15,
                            letterSpacing: "-0.01em",
                            color: "#FFFFFF",
                        }}
                    >
                        {TAGLINE[lang]}
                    </div>
                    <div
                        style={{
                            fontSize: "24px",
                            fontStyle: "italic",
                            color: "rgba(255, 255, 255, 0.78)",
                            marginTop: "20px",
                        }}
                    >
                        {SUBTITLE[lang]}
                    </div>
                </div>

                {/* Footer */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderTop: "1px solid rgba(255, 255, 255, 0.14)",
                        paddingTop: "24px",
                        fontSize: "16px",
                        letterSpacing: "0.2em",
                        color: "#C8A97E",
                    }}
                >
                    <span>JAKARTA, INDONESIA</span>
                    <span
                        style={{
                            color: "rgba(255, 255, 255, 0.6)",
                            letterSpacing: "0.08em",
                        }}
                    >
                        www.audyantonilaw.com
                    </span>
                </div>
            </div>
        ),
        { ...size },
    );
}

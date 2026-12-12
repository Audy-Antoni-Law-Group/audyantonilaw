import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "AUDY & ANTONI Counsellors at Law",
        short_name: "A&A Law",
        description:
            "A trusted Indonesian law firm in Jakarta specializing in corporate law, M&A, commercial litigation, arbitration, and restructuring.",
        start_url: "/en",
        display: "standalone",
        background_color: "#0A0A0A",
        theme_color: "#000000",
        icons: [
            {
                src: "/android-chrome-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/android-chrome-512x512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}

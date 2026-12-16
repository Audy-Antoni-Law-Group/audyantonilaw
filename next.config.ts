import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    poweredByHeader: false,
    images: {
        formats: ["image/avif", "image/webp"],
        qualities: [60, 75],
    },
    async redirects() {
        return [
            {
                source: "/:path*",
                has: [{ type: "host", value: "audyantonilaw.com" }],
                destination: "https://www.audyantonilaw.com/:path*",
                statusCode: 301,
            },
            {
                source: "/en/practice-area/bankruptcy-insolvency-and-restructuring",
                destination: "/en/practice-area/debt-restructuring-and-recovery",
                statusCode: 301,
            },
            {
                source: "/id/practice-area/bankruptcy-insolvency-and-restructuring",
                destination: "/id/practice-area/debt-restructuring-and-recovery",
                statusCode: 301,
            },
            {
                source: "/practice-area/bankruptcy-insolvency-and-restructuring",
                destination: "/en/practice-area/debt-restructuring-and-recovery",
                statusCode: 301,
            },
        ];
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "X-Frame-Options", value: "SAMEORIGIN" },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=()",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;

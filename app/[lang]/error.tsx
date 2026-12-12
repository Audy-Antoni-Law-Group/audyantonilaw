"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BatikFooter from "@/components/layout/BatikFooter";

const COPY = {
    en: {
        label: "Error",
        title: "Something went wrong",
        description: "An unexpected error occurred while loading this page.",
        retry: "Try Again",
        home: "Return Home",
    },
    id: {
        label: "Kesalahan",
        title: "Terjadi kesalahan",
        description: "Terjadi kesalahan tak terduga saat memuat halaman ini.",
        retry: "Coba Lagi",
        home: "Kembali ke Beranda",
    },
} as const;

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const pathname = usePathname();
    const lang = pathname?.startsWith("/id") ? "id" : "en";
    const copy = COPY[lang];

    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex flex-1 items-center justify-center bg-[#0A0A0A] px-6 py-32 text-center text-white">
                <div className="max-w-lg">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#C8A97E]">
                        {copy.label}
                    </p>
                    <h1 className="font-serif text-4xl font-light tracking-tight sm:text-5xl">
                        {copy.title}
                    </h1>
                    <p className="mt-6 text-base leading-relaxed text-neutral-400">
                        {copy.description}
                    </p>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        <button
                            type="button"
                            onClick={reset}
                            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-gray-900 transition-transform hover:scale-105 active:scale-95"
                        >
                            {copy.retry}
                        </button>
                        <Link
                            href={`/${lang}`}
                            className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-8 text-sm font-medium text-white transition-colors hover:border-white"
                        >
                            {copy.home}
                        </Link>
                    </div>
                </div>
            </main>
            <BatikFooter />
        </div>
    );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BatikFooter from "@/components/layout/BatikFooter";

const COPY = {
    en: {
        title: "Page Not Found",
        description:
            "The page you are looking for could not be found or has been moved.",
        cta: "Return Home",
    },
    id: {
        title: "Halaman Tidak Ditemukan",
        description:
            "Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.",
        cta: "Kembali ke Beranda",
    },
} as const;

export default function NotFoundView() {
    const pathname = usePathname();
    const lang = pathname?.startsWith("/id") ? "id" : "en";
    const copy = COPY[lang];

    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex flex-1 items-center justify-center bg-[#0A0A0A] px-6 py-32 text-center text-white">
                <div className="max-w-lg">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#C8A97E]">
                        404
                    </p>
                    <h1 className="font-serif text-4xl font-light tracking-tight sm:text-5xl">
                        {copy.title}
                    </h1>
                    <p className="mt-6 text-base leading-relaxed text-neutral-400">
                        {copy.description}
                    </p>
                    <Link
                        href={`/${lang}`}
                        className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-gray-900 transition-transform hover:scale-105 active:scale-95"
                    >
                        {copy.cta}
                    </Link>
                </div>
            </main>
            <BatikFooter />
        </div>
    );
}

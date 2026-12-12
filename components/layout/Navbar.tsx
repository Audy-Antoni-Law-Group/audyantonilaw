"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import type { Dictionary } from "@/dictionaries/types";
import type { Locale } from "@/utils/i18n";

type NavbarProps = {
    lang: Locale;
    navigation: Dictionary["navigation"];
};

export default function Navbar({ lang, navigation }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    const handleClose = useCallback(() => setIsMenuOpen(false), []);

    const isCompactBannerPage =
        (pathname?.includes("/our-people/") ||
            pathname?.includes("/practice-area/")) &&
        pathname.split("/").length > 3 &&
        pathname.split("/")[3] !== "";

    // Detect scroll position to change navbar colors and re-sync on route changes
    useEffect(() => {
        const handleScroll = () => {
            const heroHeightMultiplier = isCompactBannerPage ? 0.4 : 0.85;
            const heroHeight = window.innerHeight * heroHeightMultiplier;
            setIsScrolled(window.scrollY > heroHeight);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isCompactBannerPage, pathname]);

    const textColorClass = isScrolled ? "text-gray-900" : "text-white";
    const burgerColorClass = isScrolled ? "bg-gray-900" : "bg-white";

    return (
        <>
            <nav
                className={`fixed top-0 z-50 w-full transition-all duration-300 ${
                    isScrolled
                        ? "bg-white/95 backdrop-blur-md shadow-sm"
                        : "bg-transparent"
                }`}
            >
                <div className="container mx-auto flex h-20 items-center justify-between px-6 md:px-12">
                    <Link
                        href={`/${lang}`}
                        className={`relative z-50 flex items-end gap-2 transition-colors duration-300 md:gap-3 ${textColorClass}`}
                    >
                        {/* Logo */}
                        <Image
                            src="/images/logo.webp"
                            alt="Audy & Antoni"
                            width={64}
                            height={64}
                            className="h-12 w-auto md:h-14"
                        />

                        {/* Firm name and subtitle */}
                        <div className="flex flex-col leading-none pb-0.5">
                            <span className="font-serif text-xs font-semibold tracking-wide md:text-base">
                                AUDY & ANTONI
                            </span>
                            <span
                                className={`text-[8px] font-light tracking-[0.12em] md:text-[10px] md:tracking-[0.15em] mt-0.5 ${
                                    isScrolled ? "opacity-60" : "opacity-75"
                                }`}
                            >
                                COUNSELLORS AT LAW
                            </span>
                        </div>
                    </Link>

                    {/* Hamburger button — always mounted so it stays in the tab order.
                        Hidden visually when the sidebar is open to avoid two focusable
                        triggers competing; the sidebar's own close button takes over. */}
                    <button
                        type="button"
                        className={`group relative z-50 flex h-10 w-10 flex-col items-end justify-center gap-1.5 p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                            isScrolled
                                ? "focus-visible:outline-gray-900"
                                : "focus-visible:outline-white"
                        } ${isMenuOpen ? "pointer-events-none opacity-0" : "opacity-100"} transition-opacity duration-200`}
                        onClick={() => setIsMenuOpen(true)}
                        aria-label={lang === "id" ? "Buka menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls={isMenuOpen ? "site-sidebar" : undefined}
                        tabIndex={isMenuOpen ? -1 : 0}
                    >
                        <span
                            className={`block h-0.5 w-8 transition-all duration-300 ${burgerColorClass}`}
                        />
                        <span
                            className={`block h-0.5 w-6 transition-all duration-300 group-hover:w-8 ${burgerColorClass}`}
                        />
                        <span
                            className={`block h-0.5 w-4 transition-all duration-300 group-hover:w-8 ${burgerColorClass}`}
                        />
                    </button>
                </div>
            </nav>
            <Sidebar
                isOpen={isMenuOpen}
                onClose={handleClose}
                lang={lang}
                navigation={navigation}
            />
        </>
    );
}

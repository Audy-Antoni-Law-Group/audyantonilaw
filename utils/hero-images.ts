import type { StaticImageData } from "next/image";
import batikMainBg from "@/public/images/backgrounds/batik-main-bg.webp";
import batikAboutBg from "@/public/images/backgrounds/batik-about-bg.webp";
import batikTeamBg from "@/public/images/backgrounds/batik-team-bg.webp";
import batikPracticesBg from "@/public/images/backgrounds/batik-practices-bg.webp";
import careerMainBg from "@/public/images/backgrounds/career-main-bg.webp";

export const heroImages = {
    main: batikMainBg,
    about: batikAboutBg,
    team: batikTeamBg,
    practices: batikPracticesBg,
    career: careerMainBg,
} satisfies Record<string, StaticImageData>;

import type { StaticImageData } from "next/image";
import andeltonAntoniImg from "@/public/images/profiles/andelton-antoni.webp";
import audyRahmatImg from "@/public/images/profiles/audy-rahmat.webp";

/**
 * Partner image mappings (static imports enable build time blur placeholders).
 */
export const partnerImages: Record<string, StaticImageData> = {
    "andelton-antoni": andeltonAntoniImg,
    "audy-rahmat": audyRahmatImg,
};

/**
 * Get partner image by ID
 * @param id - Partner ID
 * @returns StaticImageData or undefined if not found
 */
export function getPartnerImage(id: string): StaticImageData | undefined {
    return partnerImages[id];
}

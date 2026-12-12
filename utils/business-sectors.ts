/**
 * Business sector image mappings keyed by locale-independent sector IDs.
 */
export const businessSectorImages = {
    mining: "/images/business-sectors/mining.webp",
    "oil-gas": "/images/business-sectors/oil-gas.webp",
    banking: "/images/business-sectors/banking.webp",
    "energy-renewables": "/images/business-sectors/energy-renewables.webp",
    "land-property": "/images/business-sectors/land-property.webp",
    fnb: "/images/business-sectors/fnb.webp",
    shipping: "/images/business-sectors/shipping.webp",
    fmcg: "/images/business-sectors/fmcg.webp",
    insurance: "/images/business-sectors/insurance.webp",
    agriculture: "/images/business-sectors/agriculture.webp",
    "leisure-hospitality": "/images/business-sectors/leisure-hospitality.webp",
    technology: "/images/business-sectors/technology.webp",
    forestry: "/images/business-sectors/forestry.webp",
    healthcare: "/images/business-sectors/healthcare.webp",
    automotive: "/images/business-sectors/automotive.webp",
    "media-entertainment": "/images/business-sectors/media-entertainment.webp",
    construction: "/images/business-sectors/construction.webp",
    retail: "/images/business-sectors/retail.webp",
} as const satisfies Record<string, string>;

export type BusinessSectorKey = keyof typeof businessSectorImages;

/**
 * Get business sector image by sector key.
 */
export function getBusinessSectorImage(key: string): string {
    return (
        businessSectorImages[key as BusinessSectorKey] ??
        "/images/backgrounds/batik-practices-bg.webp"
    );
}

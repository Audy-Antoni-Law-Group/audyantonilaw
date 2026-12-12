export const LOCALES = ["en", "id"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
    return (LOCALES as readonly string[]).includes(value);
}

export function resolveLocale(raw: string): Locale {
    return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

export const siteUrl = "https://www.busiristheo.com";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
    return (locales as readonly string[]).includes(value);
}

export const profile = {
    name: "Théo Busiris",
    email: "contact@busiristheo.com",
    github: "https://github.com/MXXR-Fivem",
    linkedin: "https://www.linkedin.com/in/theobusiris/",
    cv: "/cv-theo-busiris.pdf",
    gosper: "https://gosper.fr",
};

/** Absolute URL of a page in a given locale, used for canonical and hreflang. */
export function pageUrl(locale: Locale, path = "") {
    return `${siteUrl}/${locale}${path}`;
}

/**
 * Pages of the site with the day their content was published and last changed in a visible way.
 * Update `modified` by hand with the content: search engines ignore dates that move at every build.
 */
export const pages = {
    "": { published: "2026-11-25", modified: "2026-12-21" },
    "/gosper": { published: "2026-11-25", modified: "2026-12-21" },
    "/vibaura": { published: "2026-11-25", modified: "2026-12-21" },
    "/work": { published: "2026-11-25", modified: "2026-12-21" },
} as const;
export type PagePath = keyof typeof pages;

/** Open Graph fields every page repeats: a page's openGraph block replaces the layout's one, it is not merged. */
export function openGraphBase(locale: Locale) {
    return {
        siteName: profile.name,
        locale: locale === "fr" ? "fr_FR" : "en_US",
        alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
    };
}

/** The generated card of a locale. A page that sets its own openGraph block must repeat it: the block is not merged. */
export function ogImage(locale: Locale) {
    return { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: profile.name };
}

/** Canonical + hreflang block shared by every page. */
export function alternates(locale: Locale, path = "") {
    return {
        canonical: pageUrl(locale, path),
        languages: {
            fr: pageUrl("fr", path),
            en: pageUrl("en", path),
            // Points at the default-language page itself: the address without a locale
            // is a 307 redirect, and Google folds it into /en as a duplicate.
            "x-default": pageUrl(defaultLocale, path),
        },
    };
}

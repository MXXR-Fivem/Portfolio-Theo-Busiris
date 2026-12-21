import { pages, pageUrl, siteUrl, type Locale, type PagePath } from "@/lib/site";

/** The person described in the layout's structured data: every other block points at it. */
export const personRef = { "@id": `${siteUrl}/#person` };

/** Home > current page, as shown by the crumb at the top of the inner pages. */
export function breadcrumb(locale: Locale, home: string, name: string, path: PagePath) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: home, item: pageUrl(locale) },
            { "@type": "ListItem", position: 2, name, item: pageUrl(locale, path) },
        ],
    };
}

/** A case study page. */
export function article(locale: Locale, path: PagePath, meta: { title: string; description: string }, image: string) {
    return {
        "@type": "Article",
        headline: meta.title,
        description: meta.description,
        inLanguage: locale,
        url: pageUrl(locale, path),
        mainEntityOfPage: pageUrl(locale, path),
        image: `${siteUrl}${image}`,
        datePublished: pages[path].published,
        dateModified: pages[path].modified,
        author: personRef,
        publisher: personRef,
    };
}

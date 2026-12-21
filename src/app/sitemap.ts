import type { MetadataRoute } from "next";
import { alternates, locales, pages, pageUrl } from "@/lib/site";

/** No priority or changefreq: Google ignores both. lastmod is the real date of the content, not the build. */
export default function sitemap(): MetadataRoute.Sitemap {
    return Object.entries(pages).flatMap(([path, { modified }]) =>
        locales.map((locale) => ({
            url: pageUrl(locale, path),
            lastModified: modified,
            alternates: { languages: alternates(locale, path).languages },
        }))
    );
}

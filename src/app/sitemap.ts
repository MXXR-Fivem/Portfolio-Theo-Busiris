import type { MetadataRoute } from "next";
import { alternates, locales, pageUrl } from "@/lib/site";

const paths = ["", "/gosper", "/vibaura", "/work"];

export default function sitemap(): MetadataRoute.Sitemap {
    return paths.flatMap((path) =>
        locales.map((locale) => ({
            url: pageUrl(locale, path),
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority: path === "" ? 1 : 0.8,
            alternates: { languages: alternates(locale, path).languages },
        }))
    );
}

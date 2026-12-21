import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Everything is open to every crawler. The AI user agents their vendors document are also named one by one,
// so tools that only look for a named rule see they are welcome. Names checked on 2026-12-21.
const aiCrawlers = [
    // OpenAI: training, ChatGPT search, pages a user asks for
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    // Anthropic: training, search, pages a user asks for
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    // Perplexity: search, pages a user asks for
    "PerplexityBot",
    "Perplexity-User",
    // Training controls of Google and Apple, without effect on their search engines
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", allow: "/" },
            { userAgent: aiCrawlers, allow: "/" },
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollFx from "@/components/ScrollFx";
import { getContent } from "@/content";
import { defaultLocale, isLocale, locales, openGraphBase, pageUrl, profile, siteUrl } from "@/lib/site";

const grotesk = Geist({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-grotesk",
    display: "swap",
});

const code = Geist_Mono({
    subsets: ["latin"],
    weight: ["400", "500"],
    variable: "--font-code",
    display: "swap",
});

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const t = getContent(locale);

    return {
        metadataBase: new URL(siteUrl),
        // Fallback for the 404 page: every other page sets its own title.
        title: t.meta.siteName,
        description: t.meta.home.description,
        authors: [{ name: profile.name, url: siteUrl }],
        creator: profile.name,
        verification: { google: "Uil-THyTd9IE8LGFWCzxJoeKBxiL7l7BfzXFQYgvhew" },
        robots: {
            index: true,
            follow: true,
            googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
        },
        openGraph: { ...openGraphBase(locale), type: "website" },
        twitter: { card: "summary_large_image" },
    };
}

export const viewport: Viewport = {
    colorScheme: "light dark",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
        { media: "(prefers-color-scheme: dark)", color: "#121411" },
    ],
};

// Runs before first paint: applies a stored theme choice, so the page never flashes the other theme,
// and marks that scripts run, so scroll reveals only hide content when they can show it again.
const themeScript = `document.documentElement.dataset.js="1";try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const t = getContent(locale);

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": `${siteUrl}/#person`,
                name: profile.name,
                url: pageUrl(defaultLocale),
                image: `${siteUrl}/portrait.jpg`,
                jobTitle: t.meta.jobTitle,
                description: t.meta.home.description,
                knowsAbout: t.about.stack.flatMap((group) => group.items.split(", ")),
                knowsLanguage: ["fr", "en"],
                email: `mailto:${profile.email}`,
                address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
                sameAs: [profile.github, profile.linkedin],
                alumniOf: { "@type": "CollegeOrUniversity", name: "Epitech Paris" },
                worksFor: { "@type": "Organization", name: "Gosper", url: profile.gosper },
            },
            {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                url: `${siteUrl}/`,
                name: t.meta.siteName,
                alternateName: "busiristheo.com",
                inLanguage: ["fr", "en"],
                publisher: { "@id": `${siteUrl}/#person` },
            },
        ],
    };

    return (
        <html lang={locale} className={`${grotesk.variable} ${code.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
                <link rel="describedby" type="text/markdown" href="/llms.txt" />
            </head>
            <body>
                <a className="skip" href="#main">
                    {t.nav.skip}
                </a>
                <Header locale={locale} t={t} />
                {children}
                <Footer t={t} />
                <ScrollFx />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Glider from "@/components/Glider";
import LifeCanvas from "@/components/LifeCanvas";
import {
    AboutSection,
    Availability,
    ContactSection,
    GosperSection,
    HeroActions,
    WorkSection,
    loadHome,
} from "@/components/home/sections";
import { getContent } from "@/content";
import { personRef } from "@/lib/schema";
import { alternates, isLocale, openGraphBase, pages, pageUrl } from "@/lib/site";

// The FiveM figures come from Tebex: refresh them hourly instead of on every visit.
export const revalidate = 3600;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const t = getContent(locale);
    return {
        title: t.meta.home.title,
        description: t.meta.home.description,
        alternates: alternates(locale),
        openGraph: {
            ...openGraphBase(locale),
            type: "profile",
            title: t.meta.home.title,
            description: t.meta.home.description,
            url: pageUrl(locale),
        },
    };
}

export default async function Home({ params }: Props) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const { t, base, fivemLine } = await loadHome(locale);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: pageUrl(locale),
        inLanguage: locale,
        name: t.meta.home.title,
        description: t.meta.home.description,
        dateCreated: pages[""].published,
        dateModified: pages[""].modified,
        mainEntity: personRef,
    };

    return (
        <main id="main">
            <div className="hero">
                <LifeCanvas caption={t.hero.caption} pause={t.hero.pause} play={t.hero.play} />
                <div className="wrap">
                    <p className="mono kicker">
                        <b>{t.hero.kicker[0]}</b> · {t.hero.kicker[1]}
                    </p>
                    <h1>
                        <span className="l">
                            <span>Théo</span>
                        </span>{" "}
                        <span className="l">
                            <span>
                                Busiris
                                <Glider />
                            </span>
                        </span>
                    </h1>
                    <div className="say">
                        <p className="big">
                            {t.hero.short}{" "}
                            <span>
                                {t.hero.titleStart}
                                {t.hero.titleAccent}
                            </span>
                        </p>
                        <Availability t={t} />
                        <HeroActions t={t} base={base} />
                    </div>
                </div>
            </div>

            <GosperSection t={t} base={base} />
            <WorkSection t={t} base={base} fivemLine={fivemLine} locale={locale} />
            <AboutSection t={t} locale={locale} />
            <ContactSection t={t} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        </main>
    );
}

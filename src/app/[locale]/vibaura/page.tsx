import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Band, { Prose } from "@/components/Band";
import Glider from "@/components/Glider";
import { getContent } from "@/content";
import { projects } from "@/content/projects";
import { alternates, isLocale, ogImage, pageUrl, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const stack = projects.find((project) => project.slug === "vibaura")?.stack ?? [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const t = getContent(locale);
    return {
        title: t.meta.vibaura.title,
        description: t.meta.vibaura.description,
        alternates: alternates(locale, "/vibaura"),
        openGraph: {
            title: t.meta.vibaura.title,
            description: t.meta.vibaura.description,
            url: pageUrl(locale, "/vibaura"),
            images: [ogImage(locale)],
            type: "article",
        },
    };
}

/** A past project: the page is dated and says the project is stopped. */
export default async function VibauraCaseStudy({ params }: Props) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const t = getContent(locale);
    const v = t.vibaura;
    const s = v.sections;
    const base = `/${locale}`;

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: t.meta.vibaura.title,
        description: t.meta.vibaura.description,
        inLanguage: locale,
        url: pageUrl(locale, "/vibaura"),
        image: `${siteUrl}/vibaura.png`,
        author: { "@id": `${siteUrl}/#person` },
    };

    return (
        <main id="main">
            <div className="page-head">
                <div className="wrap">
                    <p className="mono crumb">
                        <Link href={base}>{t.caseStudy.back}</Link> / <b>{t.caseStudy.kicker}</b>
                    </p>
                    <h1>{v.title}</h1>
                    <p className="lead">{v.lead}</p>
                    <dl className="keyfacts">
                        {v.facts.map((fact) => (
                            <div key={fact.label}>
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <figure className="shot">
                        <Image
                            src="/vibaura.png"
                            alt={v.figureAlt}
                            width={1600}
                            height={1000}
                            sizes="(max-width: 1180px) 100vw, 1084px"
                            priority
                        />
                        <figcaption className="mono">{v.figureCaption}</figcaption>
                    </figure>
                </div>
            </div>

            <Band id="problem" rail={s.problem.rail} title={s.problem.title}>
                <Prose paragraphs={s.problem.paragraphs} />
            </Band>

            <Band id="built" rail={s.built.rail} title={s.built.title}>
                <Prose paragraphs={s.built.paragraphs} />
                <ul className="checks">
                    {s.built.items.map((item) => (
                        <li key={item}>
                            <Glider />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
                <p className="mono stack">
                    {stack.map((item) => (
                        <span key={item}>{item}</span>
                    ))}
                </p>
            </Band>

            <Band id="kept" rail={s.kept.rail} title={s.kept.title}>
                <Prose paragraphs={s.kept.paragraphs} />
                <div className="cta">
                    <Link className="btn" href={`${base}/gosper`}>
                        {v.next} <span aria-hidden="true">→</span>
                    </Link>
                    <Link className="link" href={`${base}/work`}>
                        {t.work.all}
                    </Link>
                </div>
            </Band>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        </main>
    );
}

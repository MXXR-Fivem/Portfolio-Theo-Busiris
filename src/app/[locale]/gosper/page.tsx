import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Band, { Prose } from "@/components/Band";
import Glider from "@/components/Glider";
import RequestTrace from "@/components/RequestTrace";
import { RoleCards } from "@/components/home/sections";
import { getContent } from "@/content";
import { alternates, isLocale, ogImage, pageUrl, profile, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const t = getContent(locale);
    return {
        title: t.meta.gosper.title,
        description: t.meta.gosper.description,
        alternates: alternates(locale, "/gosper"),
        openGraph: {
            title: t.meta.gosper.title,
            description: t.meta.gosper.description,
            url: pageUrl(locale, "/gosper"),
            images: [ogImage(locale)],
            type: "article",
        },
    };
}

export default async function GosperCaseStudy({ params }: Props) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const t = getContent(locale);
    const c = t.caseStudy;
    const s = c.sections;
    const base = `/${locale}`;

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: t.meta.gosper.title,
        description: t.meta.gosper.description,
        inLanguage: locale,
        url: pageUrl(locale, "/gosper"),
        image: `${siteUrl}/gosper.png`,
        author: { "@id": `${siteUrl}/#person` },
        about: { "@type": "Organization", name: "Gosper", url: profile.gosper },
    };

    return (
        <main id="main">
            <div className="page-head">
                <div className="wrap">
                    <p className="mono crumb">
                        <Link href={base}>{c.back}</Link> / <b>{c.kicker}</b>
                    </p>
                    <h1>{c.title}</h1>
                    <p className="lead">{c.lead}</p>
                    <dl className="keyfacts">
                        {c.facts.map((fact) => (
                            <div key={fact.label}>
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <figure className="shot">
                        <Image
                            src="/gosper.png"
                            alt={c.figureAlt}
                            width={1600}
                            height={1000}
                            sizes="(max-width: 1180px) 100vw, 1084px"
                            priority
                        />
                        <figcaption className="mono">{c.figureCaption}</figcaption>
                    </figure>
                </div>
            </div>

            <Band id="problem" rail={s.problem.rail} title={s.problem.title}>
                <Prose paragraphs={s.problem.paragraphs} />
            </Band>

            <Band id="product" rail={s.product.rail} title={s.product.title}>
                <div className="split even">
                    <Prose paragraphs={s.product.paragraphs} />
                    <RequestTrace t={t.trace} />
                </div>
            </Band>

            <Band id="role" rail={s.role.rail} title={s.role.title}>
                <div className="role-grid">
                    <RoleCards t={t} />
                </div>
            </Band>

            <Band id="quality" rail={s.quality.rail} title={s.quality.title}>
                <ul className="checks">
                    {s.quality.items.map((item) => (
                        <li key={item}>
                            <Glider />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
                <p className="mono stack" aria-label={c.stackTitle}>
                    {t.gosper.stack.map((item) => (
                        <span key={item}>{item}</span>
                    ))}
                </p>
                <div className="cta">
                    <Link className="btn" href={`${base}/work`}>
                        {c.next} <span aria-hidden="true">→</span>
                    </Link>
                    <a className="link" href={profile.gosper} target="_blank" rel="noopener noreferrer">
                        {c.site} ↗
                    </a>
                </div>
            </Band>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        </main>
    );
}

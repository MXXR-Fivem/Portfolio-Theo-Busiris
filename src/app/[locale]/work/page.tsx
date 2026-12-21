import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFivemLine } from "@/components/home/sections";
import { getContent } from "@/content";
import { projects } from "@/content/projects";
import { breadcrumb, personRef } from "@/lib/schema";
import { alternates, isLocale, ogImage, openGraphBase, pages, pageUrl, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const t = getContent(locale);
    return {
        title: t.meta.work.title,
        description: t.meta.work.description,
        alternates: alternates(locale, "/work"),
        openGraph: {
            ...openGraphBase(locale),
            type: "website",
            title: t.meta.work.title,
            description: t.meta.work.description,
            url: pageUrl(locale, "/work"),
            images: [ogImage(locale)],
        },
    };
}

// The FiveM figures come from Tebex: refresh them hourly instead of on every visit.
export const revalidate = 3600;

export default async function Work({ params }: Props) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const t = getContent(locale);
    const w = t.workPage;
    const base = `/${locale}`;
    const fivemLine = await getFivemLine(locale);

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                url: pageUrl(locale, "/work"),
                inLanguage: locale,
                name: t.meta.work.title,
                description: t.meta.work.description,
                dateModified: pages["/work"].modified,
                about: personRef,
                mainEntity: {
                    "@type": "ItemList",
                    numberOfItems: projects.length,
                    itemListElement: projects.map((project, index) => ({
                        "@type": "ListItem",
                        position: index + 1,
                        item: {
                            "@type": "CreativeWork",
                            name: project[locale].title,
                            description: project[locale].summary,
                            url: project.caseStudy
                                ? pageUrl(locale, project.caseStudy)
                                : `${pageUrl(locale, "/work")}#${project.slug}`,
                            image: project.image ? `${siteUrl}${project.image}` : undefined,
                            keywords: project.stack.join(", "),
                            sameAs: [project.liveUrl, project.githubUrl].filter(Boolean),
                            contributor: personRef,
                        },
                    })),
                },
            },
            breadcrumb(locale, w.back, w.kicker, "/work"),
        ],
    };

    return (
        <main id="main">
            <div className="page-head">
                <div className="wrap">
                    <p className="mono crumb">
                        <Link href={base}>{w.back}</Link> / <b>{w.kicker}</b>
                    </p>
                    <h1 className="long">{w.title}</h1>
                    <p className="lead">{w.lead}</p>
                </div>
            </div>

            <div className="wrap">
                {projects.map((project, index) => {
                    const text = project[locale];
                    const year = typeof project.year === "string" ? project.year : project.year[locale];
                    return (
                        <article className="project" id={project.slug} key={project.slug}>
                            <div className="rail">
                                <p className="mono">
                                    <b>{year}</b>
                                </p>
                                <p className="mono">{text.role}</p>
                                {project.stopped ? <p className="mono tag">{w.stopped}</p> : null}
                            </div>
                            <div>
                                <h2>{text.title}</h2>
                                <p className="sum">
                                    {project.slug === "fivem-store" && fivemLine ? <b>{fivemLine} </b> : null}
                                    {text.summary}
                                </p>
                                <dl>
                                    <div>
                                        <dt>{w.problem}</dt>
                                        <dd>{text.problem}</dd>
                                    </div>
                                    <div>
                                        <dt>{w.outcome}</dt>
                                        <dd>{text.outcome}</dd>
                                    </div>
                                </dl>
                                <p className="mono stack" style={{ marginTop: 20 }}>
                                    {project.stack.map((item) => (
                                        <span key={item}>{item}</span>
                                    ))}
                                </p>
                                <div className="links">
                                    {project.caseStudy ? (
                                        <Link className="link" href={`${base}${project.caseStudy}`} aria-label={`${w.caseStudy} : ${text.title}`}>
                                            {w.caseStudy} <span aria-hidden="true">→</span>
                                        </Link>
                                    ) : null}
                                    {project.liveUrl ? (
                                        <a
                                            className="link"
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${w.live} : ${text.title}`}
                                        >
                                            {w.live} ↗
                                        </a>
                                    ) : null}
                                    {project.githubUrl ? (
                                        <a
                                            className="link"
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${w.github} : ${text.title}`}
                                        >
                                            {w.github} ↗
                                        </a>
                                    ) : null}
                                </div>
                            </div>
                            {project.image ? (
                                <figure>
                                    <Image
                                        src={project.image}
                                        alt={w.imageAlt.replace("{title}", text.title)}
                                        width={800}
                                        height={500}
                                        sizes="(max-width: 860px) 100vw, 420px"
                                        preload={index === 0}
                                    />
                                </figure>
                            ) : null}
                        </article>
                    );
                })}
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        </main>
    );
}

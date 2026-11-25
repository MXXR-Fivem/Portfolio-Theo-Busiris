import Link from "next/link";
import { Fragment } from "react";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import InterviewButton from "@/components/InterviewButton";
import ProjectIndex, { type IndexRow } from "@/components/ProjectIndex";
import RequestTrace from "@/components/RequestTrace";
import SectionRule from "@/components/SectionRule";
import Words from "@/components/Words";
import { getContent, type Content } from "@/content";
import { projects } from "@/content/projects";
import { profile, type Locale } from "@/lib/site";
import { getTebexStats } from "@/lib/tebex";

/** "711 customers, 1,446 sales." from Tebex, or an empty string when the figures are unavailable. */
export async function getFivemLine(locale: Locale) {
    const stats = await getTebexStats();
    if (!stats) return "";
    const number = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US");
    return getContent(locale)
        .work.fivemStats.replace("{customers}", number.format(stats.totalCustomers))
        .replace("{sales}", number.format(stats.totalSales));
}

export async function loadHome(locale: Locale) {
    return { t: getContent(locale), base: `/${locale}`, fivemLine: await getFivemLine(locale) };
}

type SectionProps = { t: Content; base: string };

/** Delay of a scroll reveal, so the blocks of a section come in one after the other. */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Availability({ t }: { t: Content }) {
    return (
        <p className="avail">
            <i aria-hidden="true" />
            {t.hero.availability}
        </p>
    );
}

export function HeroActions({ t, base }: SectionProps) {
    return (
        <div className="cta">
            <Link className="btn" href={`${base}/gosper`}>
                {t.hero.ctaCase} <span aria-hidden="true">→</span>
            </Link>
            <a className="link" href={`mailto:${profile.email}`}>
                {profile.email}
            </a>
            <a className="link" href={profile.cv} target="_blank" rel="noopener noreferrer">
                {t.hero.ctaCv}
            </a>
        </div>
    );
}

export function RoleCards({ t }: { t: Content }) {
    return (
        <div className="decisions">
            {t.gosper.role.map((item) => (
                <div key={item.title}>
                    <p className="mono role-tag">{item.tag}</p>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                </div>
            ))}
        </div>
    );
}

export function GosperSection({ t, base }: SectionProps) {
    return (
        <section className="band" id="gosper" aria-labelledby="gosper-title">
            <SectionRule />
            <div className="wrap row">
                <div className="rail" data-reveal>
                    <p className="mono">
                        <b>Gosper</b>
                    </p>
                    {t.gosper.rail.map((line) => (
                        <p className="mono" key={line}>
                            {line}
                        </p>
                    ))}
                    <p className="mono">
                        <a href={profile.gosper} target="_blank" rel="noopener noreferrer">
                            gosper.fr ↗
                        </a>
                    </p>
                </div>
                <div>
                    <h2 className="h2 name" id="gosper-title" data-reveal="words">
                        <Words text="Gosper" />
                    </h2>
                    <p className="claim" data-reveal="words">
                        <Words text={t.gosper.title} start={2} />
                    </p>
                    <p className="intro" data-reveal style={delay(260)}>
                        {t.gosper.intro}
                    </p>
                    <div className="split">
                        <div data-reveal>
                            <RoleCards t={t} />
                        </div>
                        <div data-reveal style={delay(140)}>
                            <RequestTrace t={t.trace} />
                        </div>
                    </div>
                    <p className="mono stack" data-reveal>
                        {t.gosper.stack.map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </p>
                    <p className="more" data-reveal>
                        <Link className="btn" href={`${base}/gosper`}>
                            {t.gosper.more} <span aria-hidden="true">→</span>
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}

/** The three projects Theo puts forward come first, the rest follows by date. Gosper has its own section. */
const FEATURED = ["smartlinks-v2", "vibaura", "fivem-store"];

export function WorkSection({ t, base, fivemLine, locale }: SectionProps & { fivemLine: string; locale: Locale }) {
    const w = t.workPage;
    const ordered = [
        ...FEATURED.map((slug) => projects.find((project) => project.slug === slug)!),
        ...projects.filter((project) => project.slug !== "gosper" && !FEATURED.includes(project.slug)),
    ];
    const rows: IndexRow[] = ordered.map((project) => {
        const text = project[locale];
        const links: IndexRow["links"] = [];
        if (project.caseStudy) links.push({ href: `${base}${project.caseStudy}`, label: w.caseStudy, primary: true });
        if (project.liveUrl) links.push({ href: project.liveUrl, label: w.live, external: true });
        if (project.githubUrl) links.push({ href: project.githubUrl, label: w.github, external: true });
        return {
            slug: project.slug,
            year: typeof project.year === "string" ? project.year : project.year[locale],
            title: text.title,
            role: project.stopped ? `${text.role} · ${w.stopped.toLowerCase()}` : text.role,
            stack: project.stack.slice(0, 4).join(" · "),
            tags: project.stack,
            lead: text.problem,
            text: project.slug === "fivem-store" && fivemLine ? `${fivemLine} ${text.summary}` : text.summary,
            outcome: text.outcome,
            image: project.image,
            links,
        };
    });

    return (
        <section className="band" id="work" aria-labelledby="work-title">
            <SectionRule />
            <div className="wrap row tight">
                <div className="rail" data-reveal>
                    <p className="mono">
                        <b>{t.work.rail[0]}</b>
                    </p>
                    <p className="mono">{t.work.rail[1]}</p>
                </div>
                <h2 className="h2" id="work-title" data-reveal="words">
                    <Words text={t.work.title} />
                </h2>
            </div>
            <div className="wrap index-wrap" data-reveal style={delay(120)}>
                <ProjectIndex rows={rows} labels={{ ...t.index, outcome: w.outcome }} initial={rows[0].slug} />
                <p className="more">
                    <Link className="link" href={`${base}/work`}>
                        {t.work.all} <span aria-hidden="true">→</span>
                    </Link>
                </p>
            </div>
        </section>
    );
}

export function AboutSection({ t, locale }: { t: Content; locale: Locale }) {
    return (
        <section className="band" id="about" aria-labelledby="about-title">
            <SectionRule />
            <div className="wrap row">
                <div className="rail with-portrait" data-reveal>
                    <div>
                        <p className="mono">
                            <b>{t.about.rail[0]}</b>
                        </p>
                        <p className="mono">{t.about.rail[1]}</p>
                    </div>
                    <Image className="portrait" src="/portrait.jpg" alt={t.about.photoAlt} width={640} height={800} sizes="152px" />
                </div>
                <div>
                    <h2 className="h2" id="about-title" data-reveal="words">
                        <Words text={t.about.title} />
                    </h2>
                    <div className="about-grid">
                        <div data-reveal style={delay(140)}>
                            <div className="prose">
                                {t.about.paragraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                            <p className="mono aside">{t.about.aside}</p>
                            <div className="about-links">
                                <InterviewButton
                                    label={t.about.interview}
                                    title={t.about.interviewLabel}
                                    close={t.about.interviewClose}
                                    locale={locale}
                                />
                                <a className="link" href={profile.cv} target="_blank" rel="noopener noreferrer">
                                    {t.hero.ctaCv}
                                </a>
                            </div>
                        </div>
                        <dl className="uses" aria-label={t.about.stackTitle} data-reveal style={delay(240)}>
                            {t.about.stack.map((group) => (
                                <Fragment key={group.label}>
                                    <dt>{group.label}</dt>
                                    <dd>{group.items}</dd>
                                </Fragment>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function ContactSection({ t }: { t: Content }) {
    return (
        <section className="band" id="contact" aria-labelledby="contact-title">
            <SectionRule />
            <div className="wrap row">
                <div className="rail" data-reveal>
                    <p className="mono">
                        <b>{t.contact.rail[0]}</b>
                    </p>
                </div>
                <div className="contact-grid">
                    <div>
                        <h2 className="h2 contact-title" id="contact-title" data-reveal="words">
                            <Words text={t.contact.title} />{" "}
                            <span className="w">
                                <span style={{ "--i": t.contact.title.split(" ").length } as React.CSSProperties}>
                                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                                </span>
                            </span>
                        </h2>
                        <div data-reveal style={delay(160)}>
                            <Availability t={t} />
                            <p className="intro">{t.contact.description}</p>
                        </div>
                    </div>
                    <div data-reveal style={delay(240)}>
                        <ContactForm t={t.contact} />
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type IndexRow = {
    slug: string;
    year: string;
    title: string;
    role: string;
    /** Short stack line shown in the closed row. */
    stack: string;
    tags: string[];
    lead: string;
    text: string;
    outcome: string;
    image?: string;
    imageAlt: string;
    links: { href: string; label: string; primary?: boolean; external?: boolean }[];
};

type Labels = { year: string; project: string; role: string; stack: string; outcome: string };

/** Same length and curve as the panel transition in globals.css (.item .panel). */
const DURATION = 560;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The project table: one row open at a time. Opening a row also scrolls the page so the row and
 * its panel end up centred on screen, in step with the panel that opens and the one that closes.
 */
export default function ProjectIndex({ rows, labels, initial }: { rows: IndexRow[]; labels: Labels; initial?: string }) {
    const [open, setOpen] = useState<string | null>(initial ?? null);
    // Images are mounted the first time a row is hovered, focused or opened, not for the whole table.
    const [seen, setSeen] = useState<string[]>(initial ? [initial] : []);
    const root = useRef<HTMLDivElement>(null);
    const frame = useRef(0);
    const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => {
        // On a phone an open first row hides the rest of the table: start with every row closed.
        if (matchMedia("(max-width: 960px)").matches) setOpen(null);
    }, []);

    useEffect(() => {
        // The visitor takes over as soon as they scroll themselves.
        const cancel = () => {
            cancelAnimationFrame(frame.current);
            clearTimeout(settle.current);
        };
        window.addEventListener("wheel", cancel, { passive: true });
        window.addEventListener("touchstart", cancel, { passive: true });
        window.addEventListener("keydown", cancel);
        return () => {
            cancel();
            window.removeEventListener("wheel", cancel);
            window.removeEventListener("touchstart", cancel);
            window.removeEventListener("keydown", cancel);
        };
    }, []);

    const preload = (slug: string) => setSeen((list) => (list.includes(slug) ? list : [...list, slug]));

    /** Measured before the state changes: where the row will sit once both panels have finished moving. */
    function centre(next: string, previous: string | null) {
        const item = root.current?.querySelector<HTMLElement>(`[data-slug="${next}"]`);
        const head = item?.querySelector<HTMLElement>(".head");
        const inner = item?.querySelector<HTMLElement>(".panel-in");
        if (!item || !head || !inner) return;

        const closing = previous ? root.current?.querySelector<HTMLElement>(`[data-slug="${previous}"]`) : null;
        const closingHeight = closing?.querySelector<HTMLElement>(".panel")?.getBoundingClientRect().height ?? 0;
        const closesAbove = !!closing && !!(closing.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING);

        const headRect = head.getBoundingClientRect();
        const panelHeight = inner.scrollHeight;
        const finalTop = headRect.top - (closesAbove ? closingHeight : 0);
        const total = headRect.height + panelHeight;
        const bar = document.querySelector<HTMLElement>(".top")?.offsetHeight ?? 0;
        const room = window.innerHeight - bar;
        // Centred when the open row fits on screen, otherwise its title sits just under the header.
        const wanted = total <= room - 32 ? bar + (room - total) / 2 : bar + 12;

        const from = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight + panelHeight - closingHeight;
        const to = Math.max(0, Math.min(from + finalTop - wanted, max));
        const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : DURATION;
        const start = performance.now();

        cancelAnimationFrame(frame.current);
        clearTimeout(settle.current);
        const tick = (now: number) => {
            const t = duration ? Math.min(1, (now - start) / duration) : 1;
            window.scrollTo({ top: from + (to - from) * easeOutCubic(t), behavior: "instant" });
            if (t < 1) frame.current = requestAnimationFrame(tick);
        };
        frame.current = requestAnimationFrame(tick);
        // The page may still have been too short on the last frame: land exactly once the panel is open.
        settle.current = setTimeout(() => window.scrollTo({ top: to, behavior: "instant" }), duration + 90);
    }

    function toggle(slug: string) {
        if (open === slug) {
            setOpen(null);
            return;
        }
        preload(slug);
        centre(slug, open);
        setOpen(slug);
    }

    return (
        <div className="index" ref={root}>
            <div className="cols mono" aria-hidden="true">
                <span>{labels.year}</span>
                <span>{labels.project}</span>
                <span>{labels.role}</span>
                <span>{labels.stack}</span>
                <span />
            </div>
            {rows.map((row) => {
                const isOpen = open === row.slug;
                return (
                    <article className={isOpen ? "item open" : "item"} data-slug={row.slug} key={row.slug}>
                        <h3>
                            <button
                                type="button"
                                className="head"
                                id={`index-${row.slug}`}
                                aria-expanded={isOpen}
                                aria-controls={`index-${row.slug}-panel`}
                                onClick={() => toggle(row.slug)}
                                onPointerEnter={() => preload(row.slug)}
                                onFocus={() => preload(row.slug)}
                            >
                                <span className="mono y">{row.year}</span>
                                <span className="t">{row.title}</span>
                                <span className="r">{row.role}</span>
                                <span className="mono s">{row.stack}</span>
                                <span className="plus" aria-hidden="true" />
                            </button>
                        </h3>
                        <div
                            className="panel"
                            id={`index-${row.slug}-panel`}
                            inert={!isOpen}
                        >
                            <div className="panel-in">
                                <div className="body">
                                    <div className="index-text">
                                        <p className="big">{row.lead}</p>
                                        <p>{row.text}</p>
                                        {row.links.length ? (
                                            <p className="go">
                                                {row.links.map((link) =>
                                                    link.external ? (
                                                        <a
                                                            className="link"
                                                            href={link.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            aria-label={`${link.label} : ${row.title}`}
                                                            key={link.href}
                                                        >
                                                            {link.label} ↗
                                                        </a>
                                                    ) : (
                                                        <Link
                                                            className={link.primary ? "btn" : "link"}
                                                            href={link.href}
                                                            aria-label={`${link.label} : ${row.title}`}
                                                            key={link.href}
                                                        >
                                                            {link.label} <span aria-hidden="true">→</span>
                                                        </Link>
                                                    ),
                                                )}
                                            </p>
                                        ) : null}
                                    </div>
                                    <dl className="index-meta">
                                        <div>
                                            <dt>{labels.outcome}</dt>
                                            <dd>{row.outcome}</dd>
                                        </div>
                                        <div>
                                            <dt>{labels.stack}</dt>
                                            <dd className="tags">
                                                {row.tags.map((tag) => (
                                                    <span key={tag}>{tag}</span>
                                                ))}
                                            </dd>
                                        </div>
                                    </dl>
                                    {row.image ? (
                                        <figure className="index-shot">
                                            {seen.includes(row.slug) ? (
                                                <Image src={row.image} alt={row.imageAlt} width={800} height={500} sizes="(max-width: 960px) 360px, 30vw" />
                                            ) : null}
                                        </figure>
                                    ) : null}
                                </div>
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

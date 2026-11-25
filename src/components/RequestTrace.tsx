"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";

/** One message through Gosper, revealed step by step. Product-level steps only, fictional data. */
export default function RequestTrace({ t }: { t: Content["trace"] }) {
    const root = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    const [shown, setShown] = useState(0);
    const [started, setStarted] = useState(false);
    // Lines are fully visible in the server HTML; they only dim once the script can replay them.
    const [armed, setArmed] = useState(false);
    const scenario = t.scenarios[active];
    const total = scenario.lines.length + 1;

    useEffect(() => {
        const node = root.current;
        if (!node) return;
        setArmed(true);
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                setStarted(true);
            },
            { threshold: 0.4 }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!started) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setShown(total);
            return;
        }
        setShown(0);
        let count = 0;
        const timer = setInterval(() => {
            count++;
            setShown(count);
            if (count >= total) clearInterval(timer);
        }, 240);
        return () => clearInterval(timer);
    }, [started, active, total]);

    const stopAt = scenario.lines.findIndex((line) => line.stop);

    return (
        <div className="trace" ref={root}>
            <div className="bar">
                <span>{t.bar}</span>
                <span>{t.note}</span>
            </div>
            <div className="tabs" role="group" aria-label={t.tabsLabel}>
                {t.scenarios.map((item, index) => (
                    <button key={item.id} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
                        {item.label}
                    </button>
                ))}
            </div>
            <ol>
                <li className={`req ${!armed || shown > 0 ? "on" : ""}`}>{t.request}</li>
                {scenario.lines.map((line, index) => {
                    const skipped = stopAt !== -1 && index > stopAt && !line.text;
                    const classes = [
                        !armed || shown > index + 1 ? "on" : "",
                        line.stop ? "stop" : "",
                        skipped ? "skip" : "",
                    ];
                    return (
                        <li key={`${scenario.id}-${line.step}`} className={classes.join(" ").trim()}>
                            <span>{line.step}</span>
                            <span>
                                {line.marks?.map((mark) => (
                                    <mark key={mark}>{mark}</mark>
                                ))}
                                {skipped ? t.skipped : line.text}
                            </span>
                            <span>{line.end}</span>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

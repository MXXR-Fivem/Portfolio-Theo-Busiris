"use client";

import { useEffect, useRef, useState } from "react";
import { initLife, type LifeOptions } from "@/lib/life";

const HERO: LifeOptions = { cell: 11, gunX: 4, gunY: 3, flip: true, warm: 260 };

/** The Gosper glider gun behind the hero, its caption and a control to pause it. */
export default function LifeCanvas({ caption, pause, play }: {
    caption: readonly string[];
    /** Short visible label, then the full sentence read by screen readers. */
    pause: readonly string[];
    play: readonly string[];
}) {
    const ref = useRef<HTMLCanvasElement>(null);
    const life = useRef<ReturnType<typeof initLife> | null>(null);
    const [paused, setPaused] = useState(false);
    // With reduced motion the canvas is a still image: there is nothing to pause.
    const [still, setStill] = useState(false);

    useEffect(() => {
        if (!ref.current) return;
        setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
        const instance = initLife(ref.current, HERO);
        life.current = instance;
        return () => {
            instance.destroy();
            life.current = null;
        };
    }, []);

    useEffect(() => {
        life.current?.setPaused(paused);
    }, [paused]);

    const [short, full] = paused ? play : pause;

    return (
        <>
            <canvas ref={ref} className="life" aria-hidden="true" />
            <div className="hero-note">
                <p className="mono caption" aria-hidden="true">
                    {caption[0]}
                    <br />
                    {caption[1]}
                </p>
                {still ? null : (
                    <button type="button" className="mono life-toggle" aria-label={full} onClick={() => setPaused((value) => !value)}>
                        <span aria-hidden="true">{paused ? "▸" : "❙❙"}</span> {short}
                    </button>
                )}
            </div>
        </>
    );
}

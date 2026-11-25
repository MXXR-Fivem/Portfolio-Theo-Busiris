"use client";

import { useEffect, useRef } from "react";
import { initShip } from "@/lib/ship";

/** The hairline that opens a section. A Life spaceship draws it while the page scrolls. */
export default function SectionRule() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!ref.current) return;
        return initShip(ref.current);
    }, []);

    return (
        <div className="wrap" aria-hidden="true">
            <div className="rule">
                <canvas ref={ref} />
            </div>
        </div>
    );
}

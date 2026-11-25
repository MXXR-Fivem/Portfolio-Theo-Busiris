"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marks [data-reveal] elements with data-in when they enter the viewport. The CSS does the rest. */
export default function ScrollFx() {
    const pathname = usePathname();

    useEffect(() => {
        const elements = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])");
        if (!("IntersectionObserver" in window)) {
            elements.forEach((element) => element.setAttribute("data-in", ""));
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    // Already scrolled past (page opened on an anchor): show it without waiting.
                    if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) continue;
                    entry.target.setAttribute("data-in", "");
                    observer.unobserve(entry.target);
                }
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
        );
        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [pathname]);

    return null;
}

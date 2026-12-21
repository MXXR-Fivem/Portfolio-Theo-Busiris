"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/site";

/**
 * Links to the same page in the other language and remembers the choice for the root redirect.
 * A plain link on purpose: a client navigation remounts <html>, and React then strips the
 * data-theme and data-js attributes the inline layout script set, so the theme choice was lost.
 */
export default function LangSwitch({ locale, label, short }: { locale: Locale; label: string; short: string }) {
    const pathname = usePathname() || `/${locale}`;
    const target: Locale = locale === "fr" ? "en" : "fr";
    const href = `/${target}${pathname.replace(/^\/(fr|en)(?=\/|$)/, "")}`;

    function remember() {
        document.cookie = `locale=${target}; path=/; max-age=31536000; SameSite=Lax`;
    }

    return (
        <a href={href} hrefLang={target} lang={target} className="lang" aria-label={`${short}, ${label}`} title={label} onClick={remember}>
            {short}
        </a>
    );
}

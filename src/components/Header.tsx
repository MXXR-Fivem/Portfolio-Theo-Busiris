import Link from "next/link";
import type { Content } from "@/content";
import type { Locale } from "@/lib/site";
import LangSwitch from "./LangSwitch";
import ThemeToggle from "./ThemeToggle";

export default function Header({ locale, t }: { locale: Locale; t: Content }) {
    const base = `/${locale}`;

    return (
        <header className="top">
            <div className="wrap">
                <Link className="brand" href={base}>
                    Théo Busiris
                </Link>
                <nav aria-label={t.nav.main}>
                    <Link href={`${base}/gosper`}>{t.nav.gosper}</Link>
                    <Link href={`${base}/work`}>{t.nav.work}</Link>
                    <Link className="wide" href={`${base}#about`}>
                        {t.nav.about}
                    </Link>
                    <Link className="mid" href={`${base}#contact`}>
                        {t.nav.contact}
                    </Link>
                    <LangSwitch locale={locale} label={t.nav.langLabel} short={t.nav.langShort} />
                    <ThemeToggle label={t.nav.theme} />
                </nav>
            </div>
        </header>
    );
}

import type { Metadata } from "next";
import Link from "next/link";

// Replaces the layout's "index, follow".
export const metadata: Metadata = { robots: { index: false } };

/** Not-found pages get no params: both languages are shown. */
export default function NotFound() {
    return (
        <main id="main" className="wrap lost">
            <p className="mono">404</p>
            <h1 className="h2" style={{ marginTop: 16 }}>
                Cette page n'existe pas. <span lang="en">This page does not exist.</span>
            </h1>
            <p className="more">
                <Link className="link" href="/">
                    Accueil / Home →
                </Link>
            </p>
        </main>
    );
}

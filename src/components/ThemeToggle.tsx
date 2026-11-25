"use client";

export default function ThemeToggle({ label }: { label: string }) {
    function toggle() {
        const root = document.documentElement;
        const current =
            root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        const next = current === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
            localStorage.setItem("theme", next);
        } catch {
            // storage unavailable: the choice lasts for this page only
        }
    }

    return (
        <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
            </svg>
        </button>
    );
}

import type { Content } from "@/content";
import { profile } from "@/lib/site";

export default function Footer({ t }: { t: Content }) {
    return (
        <footer className="foot">
            <div className="wrap mono">
                <span className="foot-links">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer">
                        GitHub
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                    <a href={profile.cv} target="_blank" rel="noopener noreferrer">
                        {t.nav.cv}
                    </a>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </span>
                <span>
                    © {new Date().getFullYear()} {t.footer.rights}
                </span>
            </div>
        </footer>
    );
}

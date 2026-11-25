import SectionRule from "./SectionRule";
import Words from "./Words";

/** One section of an inner page: a mono label in the rail, a title and its content. */
export default function Band({ id, rail, title, children }: { id: string; rail: string; title: string; children?: React.ReactNode }) {
    return (
        <section className="band" id={id} aria-labelledby={`${id}-title`}>
            <SectionRule />
            <div className="wrap row">
                <div className="rail">
                    <p className="mono">
                        <b>{rail}</b>
                    </p>
                </div>
                <div>
                    <h2 className="h2" id={`${id}-title`} data-reveal="words">
                        <Words text={title} />
                    </h2>
                    <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
                        {children}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
    return (
        <div className="prose">
            {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
            ))}
        </div>
    );
}

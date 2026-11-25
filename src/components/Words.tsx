import { Fragment } from "react";

/**
 * A title split in words. Inside an element with data-reveal="words", each word slides up
 * from behind its own mask, one after the other. `start` offsets the delay when the title continues.
 */
export default function Words({ text, start = 0 }: { text: string; start?: number }) {
    const words = text.split(" ");
    return (
        <>
            {words.map((word, index) => (
                <Fragment key={index}>
                    <span className="w">
                        <span style={{ "--i": start + index } as React.CSSProperties}>{word}</span>
                    </span>
                    {index < words.length - 1 ? " " : null}
                </Fragment>
            ))}
        </>
    );
}

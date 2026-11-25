const CELLS = [0, 1, 0, 0, 0, 1, 1, 1, 1];

/** The five-cell glider from the Game of Life, used as the site's mark. */
export default function Glider({ className = "" }: { className?: string }) {
    return (
        <i className={`glider ${className}`.trim()} aria-hidden="true">
            {CELLS.map((on, index) => (
                <span key={index} className={on ? undefined : "o"} />
            ))}
        </i>
    );
}

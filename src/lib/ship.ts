// A lightweight spaceship from Conway's Game of Life glides along a section rule and draws the line
// behind it; scrolling back up turns it around and it takes the line back. Scrolling only sets how far
// it should go: the ship follows with its own inertia and a capped speed, so a jerky scroll still
// gives a calm, even glide. No dependency.
const CELL = 4;
const SIZE = 3;
const SEED = ["01111", "10001", "00001", "10010"];
const GRID_W = 12;
const GRID_H = 8;
/** Milliseconds between two generations while the ship moves: the pace of the hero canvas. */
const TICK = 110;
/** Top speed, in pixels per second. */
const MAX_SPEED = 380;

function step(cells: Uint8Array) {
    const next = new Uint8Array(cells.length);
    for (let y = 1; y < GRID_H - 1; y++) {
        for (let x = 1; x < GRID_W - 1; x++) {
            const i = y * GRID_W + x;
            const n =
                cells[i - GRID_W - 1] + cells[i - GRID_W] + cells[i - GRID_W + 1] +
                cells[i - 1] + cells[i + 1] +
                cells[i + GRID_W - 1] + cells[i + GRID_W] + cells[i + GRID_W + 1];
            next[i] = n === 3 || (n === 2 && cells[i]) ? 1 : 0;
        }
    }
    return next;
}

/** The four phases of the ship as [x, y] cells, each one aligned on its own left edge. */
function phases() {
    let cells = new Uint8Array(GRID_W * GRID_H);
    SEED.forEach((row, y) => [...row].forEach((ch, x) => (cells[(y + 2) * GRID_W + x + 2] = ch === "1" ? 1 : 0)));
    const list: [number, number][][] = [];
    for (let phase = 0; phase < 4; phase++) {
        const points: [number, number][] = [];
        cells.forEach((alive, i) => alive && points.push([i % GRID_W, Math.floor(i / GRID_W)]));
        list.push(points);
        cells = step(cells);
    }
    const top = Math.min(...list.flat().map(([, y]) => y));
    return list.map((points) => {
        const left = Math.min(...points.map(([x]) => x));
        return points.map(([x, y]) => [x - left, y - top] as [number, number]);
    });
}

const PHASES = phases();
const SHIP_W = Math.max(...PHASES.flat().map(([x]) => x)) + 1;
const SHIP = SHIP_W * CELL;
/** The same phases facing left, for the way back. */
const MIRRORED = PHASES.map((points) => points.map(([x, y]) => [SHIP_W - 1 - x, y] as [number, number]));
const ROWS = Math.max(...PHASES.flat().map(([, y]) => y)) + 1;

/** Starts the rule on a canvas and returns a cleanup function. */
export function initShip(canvas: HTMLCanvasElement) {
    const context = canvas.getContext("2d");
    if (!context) return () => {};
    const ctx: CanvasRenderingContext2D = context;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    /** Where the front of the ship should be, in pixels from the left. */
    let target = 0;
    let position = 0;
    let speed = 0;
    let facingLeft = false;
    let clock = 0;
    let last = 0;
    let raf = 0;
    let painted = -1;

    const end = () => width + SHIP + CELL;

    function paint() {
        const style = getComputedStyle(canvas);
        const snap = (value: number) => Math.round(value * dpr) / dpr;
        const tail = position - SHIP;
        painted = position;
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = style.getPropertyValue("--ink").trim() || "#222";
        ctx.fillRect(0, height - 1, Math.max(0, Math.min(width, snap(tail - CELL))), 1);
        if (reduce || position >= end() || position <= 0) return;
        ctx.fillStyle = style.getPropertyValue("--life").trim() || "#333";
        const bottom = height - 5 - ROWS * CELL;
        for (const [x, y] of (facingLeft ? MIRRORED : PHASES)[Math.floor(clock / TICK) % 4]) {
            ctx.fillRect(snap(tail + x * CELL), bottom + y * CELL, SIZE, SIZE);
        }
    }

    /** Reads the scroll position: 0 when the rule enters at the bottom, the full width near the top. */
    function aim() {
        const rect = canvas.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.bottom) / (window.innerHeight * 0.8)));
        target = progress * end();
        const visible = rect.bottom > 0 && rect.top < window.innerHeight;
        // Nobody watches a rule that is off screen: finish at once instead of animating.
        if (!visible || reduce) {
            position = target;
            speed = 0;
        }
        return visible;
    }

    function frame(now: number) {
        raf = 0;
        // The frame timestamp can be slightly older than the scroll event that started the loop: never go back in time.
        const dt = Math.max(0, Math.min(64, now - last)) / 1000;
        last = now;
        const gap = target - position;
        if (Math.abs(gap) < 0.4) {
            position = target;
            speed = 0;
            paint();
            return;
        }
        // Ease the speed toward what the gap asks for, never above the top speed: no sudden start or stop.
        const wanted = Math.sign(gap) * Math.min(MAX_SPEED, Math.abs(gap) * 2.4 + 24);
        speed += (wanted - speed) * (1 - Math.exp(-dt / 0.22));
        const next = position + speed * dt;
        position = gap > 0 ? Math.min(target, next) : Math.max(target, next);
        if (Math.abs(speed) > 8) facingLeft = speed < 0;
        clock += dt * 1000;
        paint();
        raf = requestAnimationFrame(frame);
    }

    function update() {
        aim();
        if (position === target) {
            if (position !== painted) paint();
            return;
        }
        if (!raf) {
            last = performance.now();
            raf = requestAnimationFrame(frame);
        }
    }

    function resize() {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        // Keep the share of the line already drawn when the width changes.
        const done = width ? position / end() : 0;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        position = done * end();
        update();
    }

    const themeObserver = new MutationObserver(paint);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", paint);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    resize();

    return () => {
        cancelAnimationFrame(raf);
        themeObserver.disconnect();
        scheme.removeEventListener("change", paint);
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", resize);
    };
}

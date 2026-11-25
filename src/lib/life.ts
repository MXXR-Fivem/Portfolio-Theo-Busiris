// Conway's Game of Life seeded with the Gosper glider gun. Canvas 2D, no dependency.
const GUN =
    "24bo11b$22bobo11b$12b2o6b2o12b2o$11bo3bo4b2o12b2o$2o8bo5bo3b2o14b$2o8bo3bob2o4bobo11b$10bo5bo7bo11b$11bo3bo20b$12b2o!";

function parseRLE(rle: string): [number, number][] {
    const cells: [number, number][] = [];
    let x = 0;
    let y = 0;
    let n = "";
    for (const ch of rle) {
        if (ch >= "0" && ch <= "9") {
            n += ch;
            continue;
        }
        const k = n ? parseInt(n, 10) : 1;
        n = "";
        if (ch === "b") x += k;
        else if (ch === "o") {
            for (let i = 0; i < k; i++) cells.push([x + i, y]);
            x += k;
        } else if (ch === "$") {
            y += k;
            x = 0;
        }
    }
    return cells;
}

const GUN_CELLS = parseRLE(GUN);
const GUN_W = 36;
const GUN_H = 9;
/** The gun repeats itself every 30 generations. */
const PERIOD = 30;
const GLIDER: [number, number][] = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]];
/** Hidden margin around the visible grid where cells die, so gliders leave cleanly. */
const MARGIN = 6;
/** A gun that stays broken this long starts again from scratch. */
const RESET_DELAY = 2000;

export type LifeOptions = {
    /** Largest cell size in pixels. Narrow canvases get smaller cells so the whole gun fits. */
    cell?: number;
    gap?: number;
    gunX?: number;
    gunY?: number;
    interval?: number;
    /** Mirror the gun so it sits top right and fires down-left. */
    flip?: boolean;
    /** Generations computed before the first paint, so the stream is already there. */
    warm?: number;
};

/** Starts the simulation on a canvas. `destroy` stops it, `setPaused` freezes or resumes it. */
export function initLife(canvas: HTMLCanvasElement, options: LifeOptions = {}) {
    const maxCell = options.cell ?? 11;
    const gap = options.gap ?? 1;
    const ox = options.gunX ?? 2;
    const oy = options.gunY ?? 2;
    const interval = options.interval ?? 95;
    const flip = !!options.flip;
    const warm = Math.max(options.warm ?? 0, 3 * PERIOD);
    const context = canvas.getContext("2d");
    if (!context) return { destroy() {}, setPaused() {} };
    const ctx: CanvasRenderingContext2D = context;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cell = maxCell;
    let cols = 0;
    let rows = 0;
    let a = new Uint8Array(0);
    let b = new Uint8Array(0);
    let glow = new Float32Array(0);
    /** The healthy gun and one cell around it, one snapshot per generation of its period. */
    let reference: Uint8Array[] = [];
    let gen = 0;
    let raf = 0;
    let last = 0;
    let brokenSince = 0;
    let paused = false;
    let onScreen = true;
    let width = 0;
    let height = 0;

    const gi = (x: number, y: number) => (y + oy + MARGIN) * cols + (flip ? cols - 1 - MARGIN - ox - x : x + ox + MARGIN);

    function seed() {
        a.fill(0);
        gen = 0;
        for (const [x, y] of GUN_CELLS) a[gi(x, y)] = 1;
    }

    function gunBox() {
        const box = new Uint8Array((GUN_W + 2) * (GUN_H + 2));
        let i = 0;
        for (let y = -1; y <= GUN_H; y++) for (let x = -1; x <= GUN_W; x++) box[i++] = a[gi(x, y)];
        return box;
    }

    /** The gun is healthy when it looks exactly like the reference at the same point of its period. */
    function healthy() {
        const expected = reference[gen % PERIOD];
        if (!expected) return true;
        let i = 0;
        for (let y = -1; y <= GUN_H; y++) for (let x = -1; x <= GUN_W; x++) if (expected[i++] !== a[gi(x, y)]) return false;
        return true;
    }

    function step() {
        for (let y = 1; y < rows - 1; y++) {
            for (let x = 1; x < cols - 1; x++) {
                const i = y * cols + x;
                const n =
                    a[i - cols - 1] + a[i - cols] + a[i - cols + 1] +
                    a[i - 1] + a[i + 1] +
                    a[i + cols - 1] + a[i + cols] + a[i + cols + 1];
                const alive = n === 3 || (n === 2 && a[i] === 1);
                b[i] = alive && x > 2 && y > 2 && x < cols - 3 && y < rows - 3 ? 1 : 0;
                glow[i] = b[i] ? 1 : glow[i] * 0.72;
            }
        }
        [a, b] = [b, a];
        gen++;
    }

    /** A stray glider can break the gun. Give it two seconds, then start again from the bare gun. */
    function watch(now: number) {
        // The first two periods are a transient: the stream is not yet what the reference recorded.
        if (gen < 2 * PERIOD || healthy()) {
            brokenSince = 0;
        } else if (!brokenSince) {
            brokenSince = now;
        } else if (now - brokenSince >= RESET_DELAY) {
            brokenSince = 0;
            seed();
        }
    }

    function draw() {
        const style = getComputedStyle(canvas);
        const live = style.getPropertyValue("--life").trim() || "#333";
        const trail = style.getPropertyValue("--life-trail").trim() || live;
        const size = cell - gap;
        ctx.clearRect(0, 0, width, height);
        for (let y = MARGIN; y < rows - MARGIN; y++) {
            for (let x = MARGIN; x < cols - MARGIN; x++) {
                const i = y * cols + x;
                const g = glow[i];
                if (g < 0.06) continue;
                ctx.globalAlpha = a[i] ? 1 : g * 0.45;
                ctx.fillStyle = a[i] ? live : trail;
                ctx.fillRect((x - MARGIN) * cell, (y - MARGIN) * cell, size, size);
            }
        }
        ctx.globalAlpha = 1;
    }

    function resize() {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // On a phone the gun is wider than the screen at full size: shrink the cells until it fits.
        cell = Math.max(5, Math.min(maxCell, Math.floor(width / (GUN_W + ox + 3))));
        cols = Math.ceil(width / cell) + 2 * MARGIN;
        rows = Math.ceil(height / cell) + 2 * MARGIN;
        a = new Uint8Array(cols * rows);
        b = new Uint8Array(cols * rows);
        glow = new Float32Array(cols * rows);
        reference = [];
        brokenSince = 0;
        seed();
        for (let i = 0; i < warm; i++) {
            step();
            if (gen >= 2 * PERIOD && gen < 3 * PERIOD) reference[gen % PERIOD] = gunBox();
        }
        draw();
    }

    function loop(t: number) {
        raf = requestAnimationFrame(loop);
        if (paused || !onScreen || document.hidden || t - last < interval) return;
        last = t;
        step();
        watch(t);
        draw();
    }

    function onPointerDown(event: PointerEvent) {
        const rect = canvas.getBoundingClientRect();
        const cx = Math.floor((event.clientX - rect.left) / cell) + MARGIN;
        const cy = Math.floor((event.clientY - rect.top) / cell) + MARGIN;
        for (const [x, y] of GLIDER) {
            const i = (cy + y) * cols + cx + (flip ? -x : x);
            if (i >= 0 && i < a.length) {
                a[i] = 1;
                glow[i] = 1;
            }
        }
        draw();
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    let lastWidth = 0;
    function onResize() {
        // Mobile browsers fire resize when the URL bar slides: only a width change needs a new grid.
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
    }

    const observer = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
    });
    // Repaint when the theme changes, even when the animation is paused.
    const themeObserver = new MutationObserver(draw);
    const scheme = matchMedia("(prefers-color-scheme: dark)");

    lastWidth = window.innerWidth;
    observer.observe(canvas);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    scheme.addEventListener("change", draw);
    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    resize();
    if (!reduce) raf = requestAnimationFrame(loop);

    return {
        destroy() {
            cancelAnimationFrame(raf);
            clearTimeout(resizeTimer);
            observer.disconnect();
            themeObserver.disconnect();
            scheme.removeEventListener("change", draw);
            canvas.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("resize", onResize);
        },
        setPaused(value: boolean) {
            paused = value;
        },
    };
}

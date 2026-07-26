import type { HexColor, Rgb } from "./types";

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

/** Clamp channel to 0–255. */
export function clampByte(n: number): number {
    if (!Number.isFinite(n)) {
        return 0;
    }
    if (n < 0) {
        return 0;
    }
    if (n > 255) {
        return 255;
    }
    return n | 0;
}

/** Parse #rgb, #rgba, #rrggbb, #rrggbbaa into RGB (alpha ignored for ANSI fg/bg). */
export function parseHex(input: string): Rgb | null {
    if (typeof input !== "string" || !HEX_RE.test(input)) {
        return null;
    }
    let h = input.slice(1);
    if (h.length === 3 || h.length === 4) {
        h = h.split("").map((c) => c + c).join("");
    }
    // Drop alpha if present (8 digits -> use first 6)
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return { r, g, b };
}

export function assertHex(input: string): asserts input is HexColor {
    if (!HEX_RE.test(input)) {
        throw new TypeError(`Expected a hex color like "#ff75d1", received ${JSON.stringify(input)}`);
    }
}

export function parseHexOrThrow(input: string): Rgb {
    const rgb = parseHex(input);
    if (!rgb) {
        throw new TypeError(`Expected a hex color like "#ff75d1", received ${JSON.stringify(input)}`);
    }
    return rgb;
}

export function normalizeRgb(r: number, g: number, b: number): Rgb {
    return { r: clampByte(r), g: clampByte(g), b: clampByte(b) };
}

/** Map RGB to nearest xterm 256-color index. */
export function rgbToAnsi256(r: number, g: number, b: number): number {
    r = clampByte(r);
    g = clampByte(g);
    b = clampByte(b);

    // Greyscale ramp fast-path
    if (r === g && g === b) {
        if (r < 8) {
            return 16;
        }
        if (r > 248) {
            return 231;
        }
        return Math.round(((r - 8) / 247) * 24) + 232;
    }

    const toCube = (v: number) => Math.round(v / 255 * 5);
    return 16 + 36 * toCube(r) + 6 * toCube(g) + toCube(b);
}

/** Map RGB to nearest basic 16-color ANSI code (30–37 / 90–97 style index 0–15). */
export function rgbToBasic(r: number, g: number, b: number): number {
    r = clampByte(r);
    g = clampByte(g);
    b = clampByte(b);
    const basic: Array<[number, number, number, number]> = [
        [0, 0, 0, 0],
        [128, 0, 0, 1],
        [0, 128, 0, 2],
        [128, 128, 0, 3],
        [0, 0, 128, 4],
        [128, 0, 128, 5],
        [0, 128, 128, 6],
        [192, 192, 192, 7],
        [128, 128, 128, 8],
        [255, 0, 0, 9],
        [0, 255, 0, 10],
        [255, 255, 0, 11],
        [0, 0, 255, 12],
        [255, 0, 255, 13],
        [0, 255, 255, 14],
        [255, 255, 255, 15],
    ];
    let best = 7;
    let bestDist = Infinity;
    for (const [br, bg, bb, code] of basic) {
        const dr = r - br;
        const dg = g - bg;
        const db = b - bb;
        const dist = dr * dr + dg * dg + db * db;
        if (dist < bestDist) {
            bestDist = dist;
            best = code;
        }
    }
    return best;
}

export function basicToFgOpen(code: number): string {
    return code < 8 ? `\u001b[${30 + code}m` : `\u001b[${90 + (code - 8)}m`;
}

export function basicToBgOpen(code: number): string {
    return code < 8 ? `\u001b[${40 + code}m` : `\u001b[${100 + (code - 8)}m`;
}

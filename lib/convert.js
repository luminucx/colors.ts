"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clampByte = clampByte;
exports.parseHex = parseHex;
exports.assertHex = assertHex;
exports.parseHexOrThrow = parseHexOrThrow;
exports.normalizeRgb = normalizeRgb;
exports.rgbToAnsi256 = rgbToAnsi256;
exports.rgbToBasic = rgbToBasic;
exports.basicToFgOpen = basicToFgOpen;
exports.basicToBgOpen = basicToBgOpen;
const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
/** Clamp channel to 0–255. */
function clampByte(n) {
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
function parseHex(input) {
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
function assertHex(input) {
    if (!HEX_RE.test(input)) {
        throw new TypeError(`Expected a hex color like "#ff75d1", received ${JSON.stringify(input)}`);
    }
}
function parseHexOrThrow(input) {
    const rgb = parseHex(input);
    if (!rgb) {
        throw new TypeError(`Expected a hex color like "#ff75d1", received ${JSON.stringify(input)}`);
    }
    return rgb;
}
function normalizeRgb(r, g, b) {
    return { r: clampByte(r), g: clampByte(g), b: clampByte(b) };
}
/** Map RGB to nearest xterm 256-color index. */
function rgbToAnsi256(r, g, b) {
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
    const toCube = (v) => Math.round(v / 255 * 5);
    return 16 + 36 * toCube(r) + 6 * toCube(g) + toCube(b);
}
/** Map RGB to nearest basic 16-color ANSI code (30–37 / 90–97 style index 0–15). */
function rgbToBasic(r, g, b) {
    r = clampByte(r);
    g = clampByte(g);
    b = clampByte(b);
    const basic = [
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
function basicToFgOpen(code) {
    return code < 8 ? `\u001b[${30 + code}m` : `\u001b[${90 + (code - 8)}m`;
}
function basicToBgOpen(code) {
    return code < 8 ? `\u001b[${40 + code}m` : `\u001b[${100 + (code - 8)}m`;
}

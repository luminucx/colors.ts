import type { HexColor, Rgb } from "./types";
/** Clamp channel to 0–255. */
export declare function clampByte(n: number): number;
/** Parse #rgb, #rgba, #rrggbb, #rrggbbaa into RGB (alpha ignored for ANSI fg/bg). */
export declare function parseHex(input: string): Rgb | null;
export declare function assertHex(input: string): asserts input is HexColor;
export declare function parseHexOrThrow(input: string): Rgb;
export declare function normalizeRgb(r: number, g: number, b: number): Rgb;
/** Map RGB to nearest xterm 256-color index. */
export declare function rgbToAnsi256(r: number, g: number, b: number): number;
/** Map RGB to nearest basic 16-color ANSI code (30–37 / 90–97 style index 0–15). */
export declare function rgbToBasic(r: number, g: number, b: number): number;
export declare function basicToFgOpen(code: number): string;
export declare function basicToBgOpen(code: number): string;

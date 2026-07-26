/** Color support level: 0 none, 1 basic/16, 2 256-color, 3 truecolor. */
export type ColorLevel = 0 | 1 | 2 | 3;

/**
 * Hex color string for hex()/bgHex().
 * Prefer quoted literals like "#ff75d1" so IDEs can show color swatches.
 * Runtime validation enforces real hex; this type keeps DX lightweight.
 */
export type HexColor = `#${string}`;

export interface Rgb {
    r: number;
    g: number;
    b: number;
}

export interface Style {
    open: string;
    close: string;
    closeRe?: RegExp;
}

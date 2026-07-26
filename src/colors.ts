/*
The MIT License (MIT)

Original Library
- Copyright (c) Marak Squires
- Copyright (c) Sindre Sorhus

Additional Functionality
- Copyright (c) colorts contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
import {
    basicToBgOpen,
    basicToFgOpen,
    normalizeRgb,
    parseHexOrThrow,
    rgbToAnsi256,
    rgbToBasic,
} from "./convert";
import { System } from "./system";
import type { ColorLevel, HexColor, Style } from "./types";

export type { ColorLevel, HexColor, Rgb, Style } from "./types";

const ANSI_ESCAPE_RE = /[|\\{}()[\]^$+*?.]/g;
/** Matches CSI SGR sequences including 256/truecolor forms: ESC [ ... m */
const ANSI_SGR_RE = /\u001b\[[0-9;]*m/g;

function escapeStringRegexp(str: string): string {
    return str.replace(ANSI_ESCAPE_RE, "\\$&");
}

function createStyle(open: string, close: string): Style {
    return {
        open,
        close,
        closeRe: new RegExp(escapeStringRegexp(close), "g"),
    };
}

export const styles: { [key: string]: Style } = {
    // backgrounds
    bgBlack: createStyle("\u001b[40m", "\u001b[49m"),
    bgBlackBright: createStyle("\u001b[100m", "\u001b[49m"),
    bgBlue: createStyle("\u001b[44m", "\u001b[49m"),
    bgBlueBright: createStyle("\u001b[104m", "\u001b[49m"),
    bgCyan: createStyle("\u001b[46m", "\u001b[49m"),
    bgCyanBright: createStyle("\u001b[106m", "\u001b[49m"),
    bgGray: createStyle("\u001b[100m", "\u001b[49m"),
    bgGreen: createStyle("\u001b[42m", "\u001b[49m"),
    bgGreenBright: createStyle("\u001b[102m", "\u001b[49m"),
    bgGrey: createStyle("\u001b[100m", "\u001b[49m"),
    bgMagenta: createStyle("\u001b[45m", "\u001b[49m"),
    bgMagentaBright: createStyle("\u001b[105m", "\u001b[49m"),
    bgRed: createStyle("\u001b[41m", "\u001b[49m"),
    bgRedBright: createStyle("\u001b[101m", "\u001b[49m"),
    bgWhite: createStyle("\u001b[47m", "\u001b[49m"),
    bgWhiteBright: createStyle("\u001b[107m", "\u001b[49m"),
    bgYellow: createStyle("\u001b[43m", "\u001b[49m"),
    bgYellowBright: createStyle("\u001b[103m", "\u001b[49m"),
    // foreground
    black: createStyle("\u001b[30m", "\u001b[39m"),
    blackBright: createStyle("\u001b[90m", "\u001b[39m"),
    blue: createStyle("\u001b[34m", "\u001b[39m"),
    blueBright: createStyle("\u001b[94m", "\u001b[39m"),
    bold: createStyle("\u001b[1m", "\u001b[22m"),
    cyan: createStyle("\u001b[36m", "\u001b[39m"),
    cyanBright: createStyle("\u001b[96m", "\u001b[39m"),
    dim: createStyle("\u001b[2m", "\u001b[22m"),
    gray: createStyle("\u001b[90m", "\u001b[39m"),
    green: createStyle("\u001b[32m", "\u001b[39m"),
    greenBright: createStyle("\u001b[92m", "\u001b[39m"),
    grey: createStyle("\u001b[90m", "\u001b[39m"),
    hidden: createStyle("\u001b[8m", "\u001b[28m"),
    inverse: createStyle("\u001b[7m", "\u001b[27m"),
    italic: createStyle("\u001b[3m", "\u001b[23m"),
    magenta: createStyle("\u001b[35m", "\u001b[39m"),
    magentaBright: createStyle("\u001b[95m", "\u001b[39m"),
    red: createStyle("\u001b[31m", "\u001b[39m"),
    redBright: createStyle("\u001b[91m", "\u001b[39m"),
    reset: createStyle("\u001b[0m", "\u001b[0m"),
    strikethrough: createStyle("\u001b[9m", "\u001b[29m"),
    underline: createStyle("\u001b[4m", "\u001b[24m"),
    white: createStyle("\u001b[37m", "\u001b[39m"),
    whiteBright: createStyle("\u001b[97m", "\u001b[39m"),
    yellow: createStyle("\u001b[33m", "\u001b[39m"),
    yellowBright: createStyle("\u001b[93m", "\u001b[39m"),
};

const FG_CLOSE = "\u001b[39m";
const BG_CLOSE = "\u001b[49m";

export class Colors {
    public styles: { [key: string]: Style } = styles;
    private enabled: boolean;
    private level: ColorLevel;
    private str: string;

    constructor(str: string = "") {
        this.str = str == null ? "" : String(str);
        this.level = System.colorLevel();
        this.enabled = this.level > 0;
    }

    // --- standard style getters (preserved API) ---
    public get bgBlack(): Colors { return this.applyNamed("bgBlack"); }
    public get bgBlackBright(): Colors { return this.applyNamed("bgBlackBright"); }
    public get bgBlue(): Colors { return this.applyNamed("bgBlue"); }
    public get bgBlueBright(): Colors { return this.applyNamed("bgBlueBright"); }
    public get bgCyan(): Colors { return this.applyNamed("bgCyan"); }
    public get bgCyanBright(): Colors { return this.applyNamed("bgCyanBright"); }
    public get bgGray(): Colors { return this.applyNamed("bgGray"); }
    public get bgGreen(): Colors { return this.applyNamed("bgGreen"); }
    public get bgGreenBright(): Colors { return this.applyNamed("bgGreenBright"); }
    public get bgGrey(): Colors { return this.applyNamed("bgGrey"); }
    public get bgMagenta(): Colors { return this.applyNamed("bgMagenta"); }
    public get bgMagentaBright(): Colors { return this.applyNamed("bgMagentaBright"); }
    public get bgRed(): Colors { return this.applyNamed("bgRed"); }
    public get bgRedBright(): Colors { return this.applyNamed("bgRedBright"); }
    public get bgWhite(): Colors { return this.applyNamed("bgWhite"); }
    public get bgWhiteBright(): Colors { return this.applyNamed("bgWhiteBright"); }
    public get bgYellow(): Colors { return this.applyNamed("bgYellow"); }
    public get bgYellowBright(): Colors { return this.applyNamed("bgYellowBright"); }
    public get black(): Colors { return this.applyNamed("black"); }
    public get blackBright(): Colors { return this.applyNamed("blackBright"); }
    public get blue(): Colors { return this.applyNamed("blue"); }
    public get blueBright(): Colors { return this.applyNamed("blueBright"); }
    public get bold(): Colors { return this.applyNamed("bold"); }
    public get cyan(): Colors { return this.applyNamed("cyan"); }
    public get cyanBright(): Colors { return this.applyNamed("cyanBright"); }
    public get dim(): Colors { return this.applyNamed("dim"); }
    public get gray(): Colors { return this.applyNamed("gray"); }
    public get green(): Colors { return this.applyNamed("green"); }
    public get greenBright(): Colors { return this.applyNamed("greenBright"); }
    public get grey(): Colors { return this.applyNamed("grey"); }
    public get hidden(): Colors { return this.applyNamed("hidden"); }
    public get inverse(): Colors { return this.applyNamed("inverse"); }
    public get italic(): Colors { return this.applyNamed("italic"); }
    public get magenta(): Colors { return this.applyNamed("magenta"); }
    public get magentaBright(): Colors { return this.applyNamed("magentaBright"); }
    public get red(): Colors { return this.applyNamed("red"); }
    public get redBright(): Colors { return this.applyNamed("redBright"); }
    public get reset(): Colors { return this.applyNamed("reset"); }
    public get strikethrough(): Colors { return this.applyNamed("strikethrough"); }
    public get underline(): Colors { return this.applyNamed("underline"); }
    public get white(): Colors { return this.applyNamed("white"); }
    public get whiteBright(): Colors { return this.applyNamed("whiteBright"); }
    public get yellow(): Colors { return this.applyNamed("yellow"); }
    public get yellowBright(): Colors { return this.applyNamed("yellowBright"); }

    public get strip(): Colors {
        this.str = this.str.replace(ANSI_SGR_RE, "");
        return this;
    }

    /** Truecolor / hex foreground. IDE swatches work on "#rrggbb" literals. */
    public hex(value: HexColor | string): Colors {
        const rgb = parseHexOrThrow(value);
        return this.applyRgb(rgb.r, rgb.g, rgb.b, false);
    }

    public bgHex(value: HexColor | string): Colors {
        const rgb = parseHexOrThrow(value);
        return this.applyRgb(rgb.r, rgb.g, rgb.b, true);
    }

    public rgb(r: number, g: number, b: number): Colors {
        const rgb = normalizeRgb(r, g, b);
        return this.applyRgb(rgb.r, rgb.g, rgb.b, false);
    }

    public bgRgb(r: number, g: number, b: number): Colors {
        const rgb = normalizeRgb(r, g, b);
        return this.applyRgb(rgb.r, rgb.g, rgb.b, true);
    }

    public ansi256(code: number): Colors {
        return this.applyAnsi256(code, false);
    }

    public bgAnsi256(code: number): Colors {
        return this.applyAnsi256(code, true);
    }

    public stylize(style: string): string {
        this.applyNamed(style);
        return this.str;
    }

    public toString(): string {
        return this.str;
    }

    public valueOf(): string {
        return this.str;
    }

    private applyNamed(style: string): Colors {
        if (!Object.prototype.hasOwnProperty.call(this.styles, style)) {
            return this;
        }
        const code = this.styles[style];
        if (!code || typeof code.open !== "string" || typeof code.close !== "string") {
            return this;
        }
        return this.wrap(code.open, code.close, code.closeRe);
    }

    private applyRgb(r: number, g: number, b: number, background: boolean): Colors {
        if (!this.enabled) {
            return this;
        }
        if (this.level >= 3) {
            const open = background
                ? `\u001b[48;2;${r};${g};${b}m`
                : `\u001b[38;2;${r};${g};${b}m`;
            return this.wrap(open, background ? BG_CLOSE : FG_CLOSE);
        }
        if (this.level >= 2) {
            return this.applyAnsi256(rgbToAnsi256(r, g, b), background);
        }
        // level 1: nearest basic color
        const basic = rgbToBasic(r, g, b);
        const open = background ? basicToBgOpen(basic) : basicToFgOpen(basic);
        return this.wrap(open, background ? BG_CLOSE : FG_CLOSE);
    }

    private applyAnsi256(code: number, background: boolean): Colors {
        if (!this.enabled) {
            return this;
        }
        const n = Number(code);
        if (!Number.isFinite(n)) {
            return this;
        }
        const idx = Math.max(0, Math.min(255, n | 0));
        if (this.level >= 2) {
            const open = background ? `\u001b[48;5;${idx}m` : `\u001b[38;5;${idx}m`;
            return this.wrap(open, background ? BG_CLOSE : FG_CLOSE);
        }
        if (this.level >= 1) {
            // rough fallback: use as basic if 0-15, else degrade via cube center
            if (idx < 16) {
                const open = background ? basicToBgOpen(idx) : basicToFgOpen(idx);
                return this.wrap(open, background ? BG_CLOSE : FG_CLOSE);
            }
            // approximate 256 -> rgb -> basic
            let r = 0;
            let g = 0;
            let b = 0;
            if (idx >= 232) {
                const v = 8 + (idx - 232) * 10;
                r = g = b = v;
            } else {
                const c = idx - 16;
                r = Math.floor(c / 36) * 51;
                g = Math.floor((c % 36) / 6) * 51;
                b = (c % 6) * 51;
            }
            const basic = rgbToBasic(r, g, b);
            const open = background ? basicToBgOpen(basic) : basicToFgOpen(basic);
            return this.wrap(open, background ? BG_CLOSE : FG_CLOSE);
        }
        return this;
    }

    private wrap(open: string, close: string, closeRe?: RegExp): Colors {
        if (!this.enabled) {
            return this;
        }
        const re = closeRe instanceof RegExp
            ? closeRe
            : new RegExp(escapeStringRegexp(close), "g");
        this.str = open + this.str.replace(re, open) + close;
        return this;
    }
}

export interface ColorFn {
    (str?: string): Colors;
    enabled: boolean;
    level: ColorLevel;
    enable(): void;
    disable(): void;
    reset(): void;
    strip(str: string): string;
    visibleWidth(str: string): number;
    // function-form helpers
    bold(str: string): string;
    dim(str: string): string;
    italic(str: string): string;
    underline(str: string): string;
    inverse(str: string): string;
    hidden(str: string): string;
    strikethrough(str: string): string;
    black(str: string): string;
    red(str: string): string;
    green(str: string): string;
    yellow(str: string): string;
    blue(str: string): string;
    magenta(str: string): string;
    cyan(str: string): string;
    white(str: string): string;
    gray(str: string): string;
    grey(str: string): string;
    blackBright(str: string): string;
    redBright(str: string): string;
    greenBright(str: string): string;
    yellowBright(str: string): string;
    blueBright(str: string): string;
    magentaBright(str: string): string;
    cyanBright(str: string): string;
    whiteBright(str: string): string;
    bgBlack(str: string): string;
    bgRed(str: string): string;
    bgGreen(str: string): string;
    bgYellow(str: string): string;
    bgBlue(str: string): string;
    bgMagenta(str: string): string;
    bgCyan(str: string): string;
    bgWhite(str: string): string;
    bgGray(str: string): string;
    bgGrey(str: string): string;
    bgBlackBright(str: string): string;
    bgRedBright(str: string): string;
    bgGreenBright(str: string): string;
    bgYellowBright(str: string): string;
    bgBlueBright(str: string): string;
    bgMagentaBright(str: string): string;
    bgCyanBright(str: string): string;
    bgWhiteBright(str: string): string;
    hex(value: HexColor | string, str: string): string;
    bgHex(value: HexColor | string, str: string): string;
    rgb(r: number, g: number, b: number, str: string): string;
    bgRgb(r: number, g: number, b: number, str: string): string;
    ansi256(code: number, str: string): string;
    bgAnsi256(code: number, str: string): string;
}

function stripAnsi(str: string): string {
    return String(str).replace(ANSI_SGR_RE, "");
}

/** Visible terminal width ignoring ANSI SGR sequences. */
export function visibleWidth(str: string): number {
    // Approximate: count UTF-16 code units after strip (good enough for CLI ASCII/most Latin).
    return stripAnsi(str).length;
}

export function strip(str: string): string {
    return stripAnsi(str);
}

function buildColor(): ColorFn {
    const fn = ((str?: string) => new Colors(str)) as ColorFn;

    Object.defineProperty(fn, "enabled", {
        enumerable: true,
        get(): boolean {
            return System.colorLevel() > 0;
        },
        set(value: boolean) {
            System.setEnabled(Boolean(value));
        },
    });

    Object.defineProperty(fn, "level", {
        enumerable: true,
        get(): ColorLevel {
            return System.colorLevel();
        },
        set(value: ColorLevel) {
            const n = Number(value);
            if (n === 0 || n === 1 || n === 2 || n === 3) {
                System.setLevel(n);
            }
        },
    });

    fn.enable = () => { System.setEnabled(true); };
    fn.disable = () => { System.setEnabled(false); };
    fn.reset = () => {
        System.setEnabled(null);
        System.setLevel(null);
    };
    fn.strip = stripAnsi;
    fn.visibleWidth = visibleWidth;

    const named = [
        "bold", "dim", "italic", "underline", "inverse", "hidden", "strikethrough",
        "black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "gray", "grey",
        "blackBright", "redBright", "greenBright", "yellowBright",
        "blueBright", "magentaBright", "cyanBright", "whiteBright",
        "bgBlack", "bgRed", "bgGreen", "bgYellow", "bgBlue", "bgMagenta", "bgCyan", "bgWhite",
        "bgGray", "bgGrey",
        "bgBlackBright", "bgRedBright", "bgGreenBright", "bgYellowBright",
        "bgBlueBright", "bgMagentaBright", "bgCyanBright", "bgWhiteBright",
    ] as const;

    for (const name of named) {
        (fn as any)[name] = (str: string) => (new Colors(str) as any)[name].toString();
    }

    fn.hex = (value, str) => new Colors(str).hex(value).toString();
    fn.bgHex = (value, str) => new Colors(str).bgHex(value).toString();
    fn.rgb = (r, g, b, str) => new Colors(str).rgb(r, g, b).toString();
    fn.bgRgb = (r, g, b, str) => new Colors(str).bgRgb(r, g, b).toString();
    fn.ansi256 = (code, str) => new Colors(str).ansi256(code).toString();
    fn.bgAnsi256 = (code, str) => new Colors(str).bgAnsi256(code).toString();

    return fn;
}

const color: ColorFn = buildColor();
export default color;

export function echo(colorString: Colors | string): void {
    console.log(String(colorString));
}

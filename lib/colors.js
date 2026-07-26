"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Colors = exports.styles = void 0;
exports.visibleWidth = visibleWidth;
exports.strip = strip;
exports.echo = echo;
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
const convert_1 = require("./convert");
const system_1 = require("./system");
const ANSI_ESCAPE_RE = /[|\\{}()[\]^$+*?.]/g;
/** Matches CSI SGR sequences including 256/truecolor forms: ESC [ ... m */
const ANSI_SGR_RE = /\u001b\[[0-9;]*m/g;
function escapeStringRegexp(str) {
    return str.replace(ANSI_ESCAPE_RE, "\\$&");
}
function createStyle(open, close) {
    return {
        open,
        close,
        closeRe: new RegExp(escapeStringRegexp(close), "g"),
    };
}
exports.styles = {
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
class Colors {
    constructor(str = "") {
        this.styles = exports.styles;
        this.str = str == null ? "" : String(str);
        this.level = system_1.System.colorLevel();
        this.enabled = this.level > 0;
    }
    // --- standard style getters (preserved API) ---
    get bgBlack() { return this.applyNamed("bgBlack"); }
    get bgBlackBright() { return this.applyNamed("bgBlackBright"); }
    get bgBlue() { return this.applyNamed("bgBlue"); }
    get bgBlueBright() { return this.applyNamed("bgBlueBright"); }
    get bgCyan() { return this.applyNamed("bgCyan"); }
    get bgCyanBright() { return this.applyNamed("bgCyanBright"); }
    get bgGray() { return this.applyNamed("bgGray"); }
    get bgGreen() { return this.applyNamed("bgGreen"); }
    get bgGreenBright() { return this.applyNamed("bgGreenBright"); }
    get bgGrey() { return this.applyNamed("bgGrey"); }
    get bgMagenta() { return this.applyNamed("bgMagenta"); }
    get bgMagentaBright() { return this.applyNamed("bgMagentaBright"); }
    get bgRed() { return this.applyNamed("bgRed"); }
    get bgRedBright() { return this.applyNamed("bgRedBright"); }
    get bgWhite() { return this.applyNamed("bgWhite"); }
    get bgWhiteBright() { return this.applyNamed("bgWhiteBright"); }
    get bgYellow() { return this.applyNamed("bgYellow"); }
    get bgYellowBright() { return this.applyNamed("bgYellowBright"); }
    get black() { return this.applyNamed("black"); }
    get blackBright() { return this.applyNamed("blackBright"); }
    get blue() { return this.applyNamed("blue"); }
    get blueBright() { return this.applyNamed("blueBright"); }
    get bold() { return this.applyNamed("bold"); }
    get cyan() { return this.applyNamed("cyan"); }
    get cyanBright() { return this.applyNamed("cyanBright"); }
    get dim() { return this.applyNamed("dim"); }
    get gray() { return this.applyNamed("gray"); }
    get green() { return this.applyNamed("green"); }
    get greenBright() { return this.applyNamed("greenBright"); }
    get grey() { return this.applyNamed("grey"); }
    get hidden() { return this.applyNamed("hidden"); }
    get inverse() { return this.applyNamed("inverse"); }
    get italic() { return this.applyNamed("italic"); }
    get magenta() { return this.applyNamed("magenta"); }
    get magentaBright() { return this.applyNamed("magentaBright"); }
    get red() { return this.applyNamed("red"); }
    get redBright() { return this.applyNamed("redBright"); }
    get reset() { return this.applyNamed("reset"); }
    get strikethrough() { return this.applyNamed("strikethrough"); }
    get underline() { return this.applyNamed("underline"); }
    get white() { return this.applyNamed("white"); }
    get whiteBright() { return this.applyNamed("whiteBright"); }
    get yellow() { return this.applyNamed("yellow"); }
    get yellowBright() { return this.applyNamed("yellowBright"); }
    get strip() {
        this.str = this.str.replace(ANSI_SGR_RE, "");
        return this;
    }
    /** Truecolor / hex foreground. IDE swatches work on "#rrggbb" literals. */
    hex(value) {
        const rgb = (0, convert_1.parseHexOrThrow)(value);
        return this.applyRgb(rgb.r, rgb.g, rgb.b, false);
    }
    bgHex(value) {
        const rgb = (0, convert_1.parseHexOrThrow)(value);
        return this.applyRgb(rgb.r, rgb.g, rgb.b, true);
    }
    rgb(r, g, b) {
        const rgb = (0, convert_1.normalizeRgb)(r, g, b);
        return this.applyRgb(rgb.r, rgb.g, rgb.b, false);
    }
    bgRgb(r, g, b) {
        const rgb = (0, convert_1.normalizeRgb)(r, g, b);
        return this.applyRgb(rgb.r, rgb.g, rgb.b, true);
    }
    ansi256(code) {
        return this.applyAnsi256(code, false);
    }
    bgAnsi256(code) {
        return this.applyAnsi256(code, true);
    }
    stylize(style) {
        this.applyNamed(style);
        return this.str;
    }
    toString() {
        return this.str;
    }
    valueOf() {
        return this.str;
    }
    applyNamed(style) {
        if (!Object.prototype.hasOwnProperty.call(this.styles, style)) {
            return this;
        }
        const code = this.styles[style];
        if (!code || typeof code.open !== "string" || typeof code.close !== "string") {
            return this;
        }
        return this.wrap(code.open, code.close, code.closeRe);
    }
    applyRgb(r, g, b, background) {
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
            return this.applyAnsi256((0, convert_1.rgbToAnsi256)(r, g, b), background);
        }
        // level 1: nearest basic color
        const basic = (0, convert_1.rgbToBasic)(r, g, b);
        const open = background ? (0, convert_1.basicToBgOpen)(basic) : (0, convert_1.basicToFgOpen)(basic);
        return this.wrap(open, background ? BG_CLOSE : FG_CLOSE);
    }
    applyAnsi256(code, background) {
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
                const open = background ? (0, convert_1.basicToBgOpen)(idx) : (0, convert_1.basicToFgOpen)(idx);
                return this.wrap(open, background ? BG_CLOSE : FG_CLOSE);
            }
            // approximate 256 -> rgb -> basic
            let r = 0;
            let g = 0;
            let b = 0;
            if (idx >= 232) {
                const v = 8 + (idx - 232) * 10;
                r = g = b = v;
            }
            else {
                const c = idx - 16;
                r = Math.floor(c / 36) * 51;
                g = Math.floor((c % 36) / 6) * 51;
                b = (c % 6) * 51;
            }
            const basic = (0, convert_1.rgbToBasic)(r, g, b);
            const open = background ? (0, convert_1.basicToBgOpen)(basic) : (0, convert_1.basicToFgOpen)(basic);
            return this.wrap(open, background ? BG_CLOSE : FG_CLOSE);
        }
        return this;
    }
    wrap(open, close, closeRe) {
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
exports.Colors = Colors;
function stripAnsi(str) {
    return String(str).replace(ANSI_SGR_RE, "");
}
/** Visible terminal width ignoring ANSI SGR sequences. */
function visibleWidth(str) {
    // Approximate: count UTF-16 code units after strip (good enough for CLI ASCII/most Latin).
    return stripAnsi(str).length;
}
function strip(str) {
    return stripAnsi(str);
}
function buildColor() {
    const fn = ((str) => new Colors(str));
    Object.defineProperty(fn, "enabled", {
        enumerable: true,
        get() {
            return system_1.System.colorLevel() > 0;
        },
        set(value) {
            system_1.System.setEnabled(Boolean(value));
        },
    });
    Object.defineProperty(fn, "level", {
        enumerable: true,
        get() {
            return system_1.System.colorLevel();
        },
        set(value) {
            const n = Number(value);
            if (n === 0 || n === 1 || n === 2 || n === 3) {
                system_1.System.setLevel(n);
            }
        },
    });
    fn.enable = () => { system_1.System.setEnabled(true); };
    fn.disable = () => { system_1.System.setEnabled(false); };
    fn.reset = () => {
        system_1.System.setEnabled(null);
        system_1.System.setLevel(null);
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
    ];
    for (const name of named) {
        fn[name] = (str) => new Colors(str)[name].toString();
    }
    fn.hex = (value, str) => new Colors(str).hex(value).toString();
    fn.bgHex = (value, str) => new Colors(str).bgHex(value).toString();
    fn.rgb = (r, g, b, str) => new Colors(str).rgb(r, g, b).toString();
    fn.bgRgb = (r, g, b, str) => new Colors(str).bgRgb(r, g, b).toString();
    fn.ansi256 = (code, str) => new Colors(str).ansi256(code).toString();
    fn.bgAnsi256 = (code, str) => new Colors(str).bgAnsi256(code).toString();
    return fn;
}
const color = buildColor();
exports.default = color;
function echo(colorString) {
    console.log(String(colorString));
}

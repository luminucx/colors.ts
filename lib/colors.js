"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Colors = exports.styles = void 0;
exports.default = color;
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
const system_1 = require("./system");
const ANSI_ESCAPE_RE = /[|\\{}()[\]^$+*?.]/g;
const ANSI_SGR_RE = /\u001b\[\d+m/g;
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
    bgBlack: createStyle("\u001b[40m", "\u001b[49m"),
    bgBlue: createStyle("\u001b[44m", "\u001b[49m"),
    bgCyan: createStyle("\u001b[46m", "\u001b[49m"),
    // Bright black background (common gray background mapping)
    bgGray: createStyle("\u001b[100m", "\u001b[49m"),
    bgGreen: createStyle("\u001b[42m", "\u001b[49m"),
    bgGrey: createStyle("\u001b[100m", "\u001b[49m"),
    bgMagenta: createStyle("\u001b[45m", "\u001b[49m"),
    bgRed: createStyle("\u001b[41m", "\u001b[49m"),
    bgWhite: createStyle("\u001b[47m", "\u001b[49m"),
    bgYellow: createStyle("\u001b[43m", "\u001b[49m"),
    black: createStyle("\u001b[30m", "\u001b[39m"),
    blue: createStyle("\u001b[34m", "\u001b[39m"),
    bold: createStyle("\u001b[1m", "\u001b[22m"),
    cyan: createStyle("\u001b[36m", "\u001b[39m"),
    dim: createStyle("\u001b[2m", "\u001b[22m"),
    gray: createStyle("\u001b[90m", "\u001b[39m"),
    green: createStyle("\u001b[32m", "\u001b[39m"),
    grey: createStyle("\u001b[90m", "\u001b[39m"),
    hidden: createStyle("\u001b[8m", "\u001b[28m"),
    inverse: createStyle("\u001b[7m", "\u001b[27m"),
    italic: createStyle("\u001b[3m", "\u001b[23m"),
    magenta: createStyle("\u001b[35m", "\u001b[39m"),
    red: createStyle("\u001b[31m", "\u001b[39m"),
    reset: createStyle("\u001b[0m", "\u001b[0m"),
    strikethrough: createStyle("\u001b[9m", "\u001b[29m"),
    underline: createStyle("\u001b[4m", "\u001b[24m"),
    white: createStyle("\u001b[37m", "\u001b[39m"),
    yellow: createStyle("\u001b[33m", "\u001b[39m"),
};
class Colors {
    constructor(str = "") {
        this.styles = exports.styles;
        this.str = str == null ? "" : String(str);
        this.enabled = system_1.System.colorSupported();
    }
    get bgBlack() {
        return this.applyStyle("bgBlack");
    }
    get bgBlue() {
        return this.applyStyle("bgBlue");
    }
    get bgCyan() {
        return this.applyStyle("bgCyan");
    }
    get bgGray() {
        return this.applyStyle("bgGray");
    }
    get bgGreen() {
        return this.applyStyle("bgGreen");
    }
    get bgGrey() {
        return this.applyStyle("bgGrey");
    }
    get bgMagenta() {
        return this.applyStyle("bgMagenta");
    }
    get bgRed() {
        return this.applyStyle("bgRed");
    }
    get bgWhite() {
        return this.applyStyle("bgWhite");
    }
    get bgYellow() {
        return this.applyStyle("bgYellow");
    }
    get black() {
        return this.applyStyle("black");
    }
    get blue() {
        return this.applyStyle("blue");
    }
    get bold() {
        return this.applyStyle("bold");
    }
    get cyan() {
        return this.applyStyle("cyan");
    }
    get dim() {
        return this.applyStyle("dim");
    }
    get gray() {
        return this.applyStyle("gray");
    }
    get green() {
        return this.applyStyle("green");
    }
    get grey() {
        return this.applyStyle("grey");
    }
    get hidden() {
        return this.applyStyle("hidden");
    }
    get inverse() {
        return this.applyStyle("inverse");
    }
    get italic() {
        return this.applyStyle("italic");
    }
    get magenta() {
        return this.applyStyle("magenta");
    }
    get red() {
        return this.applyStyle("red");
    }
    get reset() {
        return this.applyStyle("reset");
    }
    get strikethrough() {
        return this.applyStyle("strikethrough");
    }
    get underline() {
        return this.applyStyle("underline");
    }
    get yellow() {
        return this.applyStyle("yellow");
    }
    get strip() {
        this.str = this.str.replace(ANSI_SGR_RE, "");
        return this;
    }
    get white() {
        return this.applyStyle("white");
    }
    stylize(style) {
        this.applyStyle(style);
        return this.str;
    }
    toString() {
        return this.str;
    }
    valueOf() {
        return this.str;
    }
    applyStyle(style) {
        // Only apply own, well-formed style entries. This avoids prototype-chain
        // lookups (e.g. "__proto__") turning into "undefined" ANSI noise.
        if (!Object.prototype.hasOwnProperty.call(this.styles, style)) {
            return this;
        }
        const code = this.styles[style];
        if (!code || typeof code.open !== "string" || typeof code.close !== "string") {
            return this;
        }
        if (this.enabled) {
            const closeRe = code.closeRe instanceof RegExp
                ? code.closeRe
                : new RegExp(escapeStringRegexp(code.close), "g");
            this.str = code.open + this.str.replace(closeRe, code.open) + code.close;
        }
        return this;
    }
}
exports.Colors = Colors;
function color(str) {
    return new Colors(str);
}
function echo(colorString) {
    console.log(String(colorString));
}

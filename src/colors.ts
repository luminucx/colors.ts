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
import { System } from "./system";

export interface Style {
    open: string;
    close: string;
    closeRe?: RegExp;
}

const ANSI_ESCAPE_RE = /[|\\{}()[\]^$+*?.]/g;
const ANSI_SGR_RE = /\u001b\[\d+m/g;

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

export class Colors {
    public styles: { [key: string]: Style } = styles;
    private enabled: boolean;
    private str: string;

    constructor(str: string = "") {
        this.str = str == null ? "" : String(str);
        this.enabled = System.colorSupported();
    }

    public get bgBlack(): Colors {
        return this.applyStyle("bgBlack");
    }

    public get bgBlue(): Colors {
        return this.applyStyle("bgBlue");
    }

    public get bgCyan(): Colors {
        return this.applyStyle("bgCyan");
    }

    public get bgGray(): Colors {
        return this.applyStyle("bgGray");
    }

    public get bgGreen(): Colors {
        return this.applyStyle("bgGreen");
    }

    public get bgGrey(): Colors {
        return this.applyStyle("bgGrey");
    }

    public get bgMagenta(): Colors {
        return this.applyStyle("bgMagenta");
    }

    public get bgRed(): Colors {
        return this.applyStyle("bgRed");
    }

    public get bgWhite(): Colors {
        return this.applyStyle("bgWhite");
    }

    public get bgYellow(): Colors {
        return this.applyStyle("bgYellow");
    }

    public get black(): Colors {
        return this.applyStyle("black");
    }

    public get blue(): Colors {
        return this.applyStyle("blue");
    }

    public get bold(): Colors {
        return this.applyStyle("bold");
    }

    public get cyan(): Colors {
        return this.applyStyle("cyan");
    }

    public get dim(): Colors {
        return this.applyStyle("dim");
    }

    public get gray(): Colors {
        return this.applyStyle("gray");
    }

    public get green(): Colors {
        return this.applyStyle("green");
    }

    public get grey(): Colors {
        return this.applyStyle("grey");
    }

    public get hidden(): Colors {
        return this.applyStyle("hidden");
    }

    public get inverse(): Colors {
        return this.applyStyle("inverse");
    }

    public get italic(): Colors {
        return this.applyStyle("italic");
    }

    public get magenta(): Colors {
        return this.applyStyle("magenta");
    }

    public get red(): Colors {
        return this.applyStyle("red");
    }

    public get reset(): Colors {
        return this.applyStyle("reset");
    }

    public get strikethrough(): Colors {
        return this.applyStyle("strikethrough");
    }

    public get underline(): Colors {
        return this.applyStyle("underline");
    }

    public get yellow(): Colors {
        return this.applyStyle("yellow");
    }

    public get strip(): Colors {
        this.str = this.str.replace(ANSI_SGR_RE, "");
        return this;
    }

    public get white(): Colors {
        return this.applyStyle("white");
    }

    public stylize(style: string): string {
        this.applyStyle(style);
        return this.str;
    }

    public toString(): string {
        return this.str;
    }

    public valueOf(): string {
        return this.str;
    }

    private applyStyle(style: string): Colors {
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

export default function color(str?: string): Colors {
    return new Colors(str);
}

export function echo(colorString: Colors): void {
    console.log(String(colorString));
}

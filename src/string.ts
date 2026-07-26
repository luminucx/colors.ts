// @ts-nocheck
// Prototype extensions are optional sugar. Prefer: import color from "colorts"
import color, { styles } from "./colors";

declare global {
    interface String {
        strip: string;
        stripColors: string;
        bgBlack: string;
        bgBlackBright: string;
        bgBlue: string;
        bgBlueBright: string;
        bgCyan: string;
        bgCyanBright: string;
        bgGray: string;
        bgGreen: string;
        bgGreenBright: string;
        bgGrey: string;
        bgMagenta: string;
        bgMagentaBright: string;
        bgRed: string;
        bgRedBright: string;
        bgWhite: string;
        bgWhiteBright: string;
        bgYellow: string;
        bgYellowBright: string;
        black: string;
        blackBright: string;
        blue: string;
        blueBright: string;
        bold: string;
        cyan: string;
        cyanBright: string;
        dim: string;
        gray: string;
        green: string;
        greenBright: string;
        grey: string;
        hidden: string;
        inverse: string;
        italic: string;
        magenta: string;
        magentaBright: string;
        red: string;
        redBright: string;
        reset: string;
        strikethrough: string;
        underline: string;
        white: string;
        whiteBright: string;
        yellow: string;
        yellowBright: string;
        capitalize: string;
        camelCase: string;
        upperCamelCase: string;
        lowerCamelCase: string;
        titleCase: string;
        snakeCase: string;
        kebabCase: string;
        studlyCaps: string;
    }
}

function defineStringGetter(name: string, getter: (this: string) => string): void {
    Object.defineProperty(String.prototype, name, {
        get: getter,
        configurable: true,
        enumerable: false,
    });
}

function asString(value: string): string {
    return value == null ? "" : String(value);
}

defineStringGetter("strip", function(this: string): string {
    return color(asString(this)).strip.toString();
});

defineStringGetter("stripColors", function(this: string): string {
    return color(asString(this)).strip.toString();
});

defineStringGetter("capitalize", function(this: string): string {
    const value = asString(this);
    if (value.length === 0) {
        return value;
    }
    return value.charAt(0).toUpperCase() + value.slice(1);
});

defineStringGetter("titleCase", function(this: string): string {
    return asString(this).split(" ").map((part: string) => {
        if (part.length === 0) {
            return part;
        }
        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    }).join(" ");
});

defineStringGetter("upperCamelCase", function(this: string): string {
    return asString(this).titleCase.split(" ").join("");
});

defineStringGetter("lowerCamelCase", function(this: string): string {
    const value = asString(this).upperCamelCase;
    if (value.length === 0) {
        return value;
    }
    return value.charAt(0).toLowerCase() + value.slice(1);
});

defineStringGetter("camelCase", function(this: string): string {
    return asString(this).lowerCamelCase;
});

defineStringGetter("snakeCase", function(this: string): string {
    return asString(this).toLowerCase().split(" ").join("_");
});

defineStringGetter("kebabCase", function(this: string): string {
    return asString(this).toLowerCase().split(" ").join("-");
});

defineStringGetter("studlyCaps", function(this: string): string {
    const value = asString(this).camelCase.replace(/ /g, "");
    return value.split("").map((letter: string, index: number) => {
        return index % 2 === 0 ? letter.toUpperCase() : letter.toLowerCase();
    }).join("");
});

Object.keys(styles).forEach((styleName: string) => {
    defineStringGetter(styleName, function(this: string): string {
        return (color(asString(this)) as any)[styleName].toString();
    });
});

export {};

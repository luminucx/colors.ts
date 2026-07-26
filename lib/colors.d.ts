export interface Style {
    open: string;
    close: string;
    closeRe?: RegExp;
}
export declare const styles: {
    [key: string]: Style;
};
export declare class Colors {
    styles: {
        [key: string]: Style;
    };
    private enabled;
    private str;
    constructor(str?: string);
    get bgBlack(): Colors;
    get bgBlue(): Colors;
    get bgCyan(): Colors;
    get bgGray(): Colors;
    get bgGreen(): Colors;
    get bgGrey(): Colors;
    get bgMagenta(): Colors;
    get bgRed(): Colors;
    get bgWhite(): Colors;
    get bgYellow(): Colors;
    get black(): Colors;
    get blue(): Colors;
    get bold(): Colors;
    get cyan(): Colors;
    get dim(): Colors;
    get gray(): Colors;
    get green(): Colors;
    get grey(): Colors;
    get hidden(): Colors;
    get inverse(): Colors;
    get italic(): Colors;
    get magenta(): Colors;
    get red(): Colors;
    get reset(): Colors;
    get strikethrough(): Colors;
    get underline(): Colors;
    get yellow(): Colors;
    get strip(): Colors;
    get white(): Colors;
    stylize(style: string): string;
    toString(): string;
    valueOf(): string;
    private applyStyle;
}
export default function color(str?: string): Colors;
export declare function echo(colorString: Colors): void;

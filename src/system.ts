import type { ColorLevel } from "./types";

let forcedEnabled: boolean | null = null;
let forcedLevel: ColorLevel | null = null;

export class System {
    /** Manual override: true/false forces colors; null uses environment detection. */
    public static setEnabled(enabled: boolean | null): void {
        forcedEnabled = enabled;
        if (enabled === false) {
            forcedLevel = 0;
        } else if (enabled === true && forcedLevel === 0) {
            forcedLevel = null;
        }
    }

    public static getEnabledOverride(): boolean | null {
        return forcedEnabled;
    }

    /** Manual color level override; null uses environment detection. */
    public static setLevel(level: ColorLevel | null): void {
        forcedLevel = level;
        if (level === 0) {
            forcedEnabled = false;
        } else if (level != null && level > 0 && forcedEnabled === false) {
            forcedEnabled = true;
        }
    }

    public static getLevelOverride(): ColorLevel | null {
        return forcedLevel;
    }

    public static colorSupported(): boolean {
        return System.colorLevel() > 0;
    }

    public static colorLevel(): ColorLevel {
        if (forcedLevel != null) {
            return forcedLevel;
        }
        if (forcedEnabled === false) {
            return 0;
        }

        const noColor = process.env.NO_COLOR;
        if (noColor != null && noColor !== "") {
            return 0;
        }

        if (
            process.argv.indexOf("--no-color") !== -1 ||
            process.argv.indexOf("--color=false") !== -1 ||
            process.argv.indexOf("--color=never") !== -1
        ) {
            return 0;
        }

        const force = process.env.FORCE_COLOR;
        if (force === "0") {
            return 0;
        }

        // Explicit opt-in: prefer high color when forced.
        if (System.colorAllowed() || System.forceColorEnabled() || forcedEnabled === true) {
            return System.maxEnvLevel(true);
        }

        if (process.env.TERM === "dumb") {
            return 0;
        }

        if (!(process.stdout && process.stdout.isTTY) && !System.isWin32() && !System.colorTermEnv()) {
            return 0;
        }

        return System.maxEnvLevel(false);
    }

    private static maxEnvLevel(forced: boolean): ColorLevel {
        const colorterm = (process.env.COLORTERM || "").toLowerCase();
        if (colorterm === "truecolor" || colorterm === "24bit") {
            return 3;
        }

        const term = (process.env.TERM || "").toLowerCase();
        if (/-direct$|truecolor|24bit/.test(term)) {
            return 3;
        }
        if (term.includes("256color") || term.includes("256")) {
            return 2;
        }

        // CI and modern Windows consoles usually handle at least 256, often truecolor.
        if (process.env.CI || System.isWin32()) {
            return forced ? 3 : 2;
        }

        if (term === "" && forced) {
            return 3;
        }

        if (
            /^(screen|xterm|vt100|rxvt|linux|cygwin|ansi|color)/i.test(term) ||
            /color|ansi|cygwin|linux/i.test(term) ||
            System.colorTermEnv()
        ) {
            return forced ? 3 : 1;
        }

        return forced ? 3 : 0;
    }

    private static isWin32(): boolean {
        return process.platform === "win32";
    }

    private static colorTermEnv(): boolean {
        return "COLORTERM" in process.env;
    }

    private static colorAllowed(): boolean {
        return process.argv.indexOf("--color") !== -1 ||
            process.argv.indexOf("--color=true") !== -1 ||
            process.argv.indexOf("--color=always") !== -1;
    }

    private static forceColorEnabled(): boolean {
        const force = process.env.FORCE_COLOR;
        if (force == null) {
            return false;
        }
        return force !== "0";
    }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.System = void 0;
class System {
    static colorSupported() {
        const noColor = process.env.NO_COLOR;
        if (noColor != null && noColor !== "") {
            return false;
        }
        if (process.argv.indexOf("--no-color") !== -1 ||
            process.argv.indexOf("--color=false") !== -1 ||
            process.argv.indexOf("--color=never") !== -1) {
            return false;
        }
        // FORCE_COLOR=0 explicitly disables colors.
        const force = process.env.FORCE_COLOR;
        if (force === "0") {
            return false;
        }
        // Explicit opt-in wins over TERM=dumb / non-TTY.
        if (System.colorAllowed() || System.forceColorEnabled()) {
            return true;
        }
        if (process.env.TERM === "dumb") {
            return false;
        }
        if (System.isWin32()) {
            return true;
        }
        if (System.colorTermEnv()) {
            return true;
        }
        // Colors are useful when writing to a TTY. Non-TTY streams usually
        // should not receive ANSI codes unless forced above.
        if (process.stdout && process.stdout.isTTY) {
            const term = process.env.TERM;
            if (!term) {
                return true;
            }
            return /^(screen|xterm|vt100|rxvt|linux|cygwin|ansi|color)/i.test(term) ||
                /color|ansi|cygwin|linux/i.test(term);
        }
        return false;
    }
    static isWin32() {
        return process.platform === "win32";
    }
    static colorTermEnv() {
        return "COLORTERM" in process.env;
    }
    static colorAllowed() {
        return process.argv.indexOf("--color") !== -1 ||
            process.argv.indexOf("--color=true") !== -1 ||
            process.argv.indexOf("--color=always") !== -1;
    }
    static forceColorEnabled() {
        const force = process.env.FORCE_COLOR;
        if (force == null) {
            return false;
        }
        // FORCE_COLOR=0 disables; any other present value enables.
        return force !== "0";
    }
}
exports.System = System;

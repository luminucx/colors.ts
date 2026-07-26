import assert = require("assert");
import { spawnSync } from "child_process";
import * as path from "path";
import color, { Colors, styles } from "../lib/colors";
import { System } from "../lib/system";
import "../lib/string";

const ESC = "\u001b";
const rootDir = path.resolve(__dirname, "..");

function runClean(
    snippet: string,
    env: Record<string, string | undefined> = {},
    args: string[] = [],
): string {
    const base: NodeJS.ProcessEnv = { ...process.env };
    delete base.NO_COLOR;
    delete base.FORCE_COLOR;
    for (const [key, value] of Object.entries(env)) {
        if (value === undefined) {
            delete base[key];
        } else {
            base[key] = value;
        }
    }

    // Pass app args after "--" so Node does not consume flags like --no-color.
    const result = spawnSync(
        process.execPath,
        args.length > 0 ? ["-e", snippet, "--", ...args] : ["-e", snippet],
        {
            cwd: rootDir,
            env: base,
            encoding: "utf8",
        },
    );
    assert.strictEqual(result.status, 0, result.stderr || result.stdout);
    return (result.stdout || "").trim();
}

function hasAnsi(value: string): boolean {
    return value.includes(ESC + "[");
}

let passed = 0;
function check(name: string, fn: () => void): void {
    fn();
    passed += 1;
    console.log(`ok - ${name}`);
}

check("styles map only contains well-formed ANSI pairs", () => {
    const keys = Object.keys(styles);
    assert.ok(keys.length >= 20);
    for (const key of keys) {
        const style = styles[key];
        assert.strictEqual(typeof style.open, "string");
        assert.strictEqual(typeof style.close, "string");
        assert.ok(style.open.startsWith(ESC + "["), key);
        assert.ok(style.close.startsWith(ESC + "["), key);
        assert.ok(style.closeRe instanceof RegExp, key);
        assert.ok(Object.prototype.hasOwnProperty.call(styles, key));
    }
});

check("bgGray uses bright background code, not foreground gray", () => {
    assert.strictEqual(styles.bgGray.open, ESC + "[100m");
    assert.strictEqual(styles.bgGrey.open, ESC + "[100m");
    assert.strictEqual(styles.gray.open, ESC + "[90m");
});

check("strip removes single and multi-digit SGR sequences", () => {
    const dirty =
        `${ESC}[31mred${ESC}[0m ${ESC}[100mbg${ESC}[49m ` +
        `${ESC}[1m${ESC}[4mbold-under${ESC}[22m${ESC}[24m`;
    assert.strictEqual(color(dirty).strip.toString(), "red bg bold-under");
    assert.strictEqual((dirty as any).strip as string, "red bg bold-under");
    assert.strictEqual((dirty as any).stripColors as string, "red bg bold-under");
});

check("strip is idempotent and leaves plain text unchanged", () => {
    assert.strictEqual(color("plain").strip.toString(), "plain");
    const once = color(`${ESC}[32mgreen${ESC}[39m`).strip.toString();
    assert.strictEqual(once, "green");
    assert.strictEqual(color(once).strip.toString(), "green");
});

check("user content with regex metacharacters is not interpreted by stylize", () => {
    const payload = ".*+?^${}()|[]\\";
    const out = color(payload).red.toString();
    assert.ok(out.includes(payload));
    assert.strictEqual(color(out).strip.toString(), payload);
});

check("nested close codes reopen the outer style instead of leaking reset", () => {
    const inner = color("x").red.toString();
    const outer = color(`pre ${inner} post`).blue.toString();
    assert.strictEqual(
        outer,
        `${ESC}[34mpre ${ESC}[31mx${ESC}[34m post${ESC}[39m`,
    );
});

check("unknown and prototype-tainted style names are ignored safely", () => {
    const base = color("safe");
    assert.strictEqual(base.stylize("not-a-real-style"), "safe");
    assert.strictEqual(base.stylize("__proto__"), "safe");
    assert.strictEqual(base.stylize("constructor"), "safe");
    assert.strictEqual(base.stylize("hasOwnProperty"), "safe");
    assert.strictEqual(base.toString(), "safe");
});

check("malformed custom style entries cannot inject through stylize", () => {
    const c = color("x");
    const original = c.styles;
    c.styles = Object.create(null);
    (c.styles as any).evil = { open: 1, close: 2 };
    (c.styles as any).also = null;
    assert.strictEqual(c.stylize("evil"), "x");
    assert.strictEqual(c.stylize("also"), "x");
    c.styles = original;
});

check("nullish constructor input becomes empty string", () => {
    assert.strictEqual(color(undefined).toString(), "");
    assert.strictEqual(new Colors(undefined as any).toString(), "");
    assert.strictEqual(new Colors(null as any).toString(), "");
});

check("valueOf and string coercion match toString", () => {
    const c = color("hi").green;
    assert.strictEqual(c.valueOf(), c.toString());
    assert.strictEqual(String(c), c.toString());
    assert.strictEqual(`${c}`, c.toString());
});

check("string prototype color getters are non-enumerable", () => {
    for (const key of ["red", "bold", "bgGray", "strip", "stripColors", "capitalize"]) {
        const desc = Object.getOwnPropertyDescriptor(String.prototype, key);
        assert.ok(desc, key);
        assert.strictEqual(desc!.enumerable, false, key);
        assert.strictEqual(desc!.configurable, true, key);
        assert.strictEqual(typeof desc!.get, "function", key);
    }
});

check("string prototype extensions handle empty strings", () => {
    assert.strictEqual("".capitalize, "");
    assert.strictEqual("".titleCase, "");
    assert.strictEqual("".camelCase, "");
    assert.strictEqual("".snakeCase, "");
    assert.strictEqual("".kebabCase, "");
    assert.strictEqual("".studlyCaps, "");
    assert.ok(typeof ("".red as string) === "string");
});

check("chained safe API keeps applying styles and remains strippable", () => {
    const out = color("z").red.bold.underline.toString();
    assert.ok(out.includes(ESC + "[31m"));
    assert.ok(out.includes("z"));
    assert.strictEqual(color(out).strip.toString(), "z");
});

check("NO_COLOR disables ANSI even when FORCE_COLOR is set", () => {
    const out = runClean(
        'const c=require("./lib/colors").default; process.stdout.write(c("x").red.toString());',
        { NO_COLOR: "1", FORCE_COLOR: "1", TERM: "xterm-256color" },
    );
    assert.strictEqual(out, "x");
    assert.strictEqual(hasAnsi(out), false);
});

check("FORCE_COLOR=0 disables ANSI", () => {
    const out = runClean(
        'const c=require("./lib/colors").default; process.stdout.write(c("x").red.toString());',
        { FORCE_COLOR: "0", TERM: "xterm-256color" },
    );
    assert.strictEqual(out, "x");
});

check("FORCE_COLOR=1 enables ANSI even when TERM=dumb", () => {
    const out = runClean(
        'const c=require("./lib/colors").default; process.stdout.write(c("x").red.toString());',
        { FORCE_COLOR: "1", TERM: "dumb" },
    );
    assert.strictEqual(out, `${ESC}[31mx${ESC}[39m`);
});

check("FORCE_COLOR enables ANSI for piped non-TTY output", () => {
    const out = runClean(
        'const c=require("./lib/colors").default; process.stdout.write(c("x").red.toString());',
        { FORCE_COLOR: "1", TERM: "xterm-256color" },
    );
    assert.strictEqual(out, `${ESC}[31mx${ESC}[39m`);
});

check("--no-color CLI flag disables ANSI", () => {
    const out = runClean(
        'const c=require("./lib/colors").default; process.stdout.write(c("x").blue.toString());',
        { FORCE_COLOR: "1", TERM: "xterm-256color" },
        ["--no-color"],
    );
    assert.strictEqual(out, "x");
});

check("--color enables when no force env is present", () => {
    const out = runClean(
        'const c=require("./lib/colors").default; process.stdout.write(c("x").blue.toString());',
        { TERM: "xterm-256color" },
        ["--color"],
    );
    assert.strictEqual(out, `${ESC}[34mx${ESC}[39m`);
});

check("TERM=dumb disables colors unless explicit opt-in is provided", () => {
    const disabled = runClean(
        'const c=require("./lib/colors").default; process.stdout.write(c("x").red.toString());',
        { TERM: "dumb" },
    );
    assert.strictEqual(disabled, "x");

    const enabled = runClean(
        'const c=require("./lib/colors").default; process.stdout.write(c("x").red.toString());',
        { TERM: "dumb" },
        ["--color"],
    );
    assert.strictEqual(enabled, `${ESC}[31mx${ESC}[39m`);
});

check("System.colorSupported is callable", () => {
    assert.strictEqual(typeof System.colorSupported(), "boolean");
});

check("ANSI open/close pairs are balanced for every public style getter", () => {
    const sample = "n";
    const getters = [
        "black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "gray", "grey",
        "bgBlack", "bgRed", "bgGreen", "bgYellow", "bgBlue", "bgMagenta", "bgCyan", "bgWhite", "bgGray", "bgGrey",
        "bold", "dim", "italic", "underline", "inverse", "hidden", "strikethrough", "reset",
    ];
    for (const name of getters) {
        const out = (color(sample) as any)[name].toString() as string;
        const style = styles[name];
        if (System.colorSupported()) {
            assert.ok(out.startsWith(style.open), name);
            assert.ok(out.endsWith(style.close), name);
            assert.strictEqual(color(out).strip.toString(), sample, name);
        } else {
            assert.strictEqual(out, sample, name);
        }
    }
});

console.log(`\nsecurity_test: ${passed} checks passed`);

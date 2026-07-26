import assert = require("assert");
import color, { Colors, strip, styles, visibleWidth } from "../lib/colors";

const ESC = "\u001b";

let passed = 0;
function check(name: string, fn: () => void): void {
    // Isolate global enable/level between checks
    color.reset();
    color.level = 3;
    fn();
    color.reset();
    passed += 1;
    console.log(`ok - ${name}`);
}

check("function-form styles return strings", () => {
    assert.strictEqual(typeof color.red("x"), "string");
    assert.ok(color.red("x").includes("x"));
    assert.strictEqual(strip(color.redBright("hi")), "hi");
});

check("bright colors use bright ANSI codes", () => {
    assert.ok(color.redBright("x").includes(ESC + "[91m"));
    assert.ok(color.bgBlueBright("x").includes(ESC + "[104m"));
});

check("hex truecolor open sequence", () => {
    const out = color("pink").hex("#FF75D1").toString();
    assert.ok(out.includes(ESC + "[38;2;255;117;209m"));
    assert.ok(out.endsWith(ESC + "[39m"));
    assert.strictEqual(strip(out), "pink");
});

check("bgHex truecolor open sequence", () => {
    const out = color("x").bgHex("#112233").toString();
    assert.ok(out.includes(ESC + "[48;2;17;34;51m"));
});

check("rgb and function-form hex", () => {
    const a = color("a").rgb(224, 17, 95).toString();
    assert.ok(a.includes(ESC + "[38;2;224;17;95m"));
    const b = color.hex("#e0115f", "a");
    assert.strictEqual(strip(b), "a");
});

check("invalid hex throws TypeError (no silent injection)", () => {
    assert.throws(() => color("x").hex("not-a-color" as any), TypeError);
    assert.throws(() => color("x").hex("ff0000" as any), TypeError);
    assert.throws(() => color("x").hex("#gg0000" as any), TypeError);
});

check("rgb channels clamp to 0..255", () => {
    const out = color("x").rgb(999, -3, 10.7).toString();
    assert.ok(out.includes(ESC + "[38;2;255;0;10m"));
});

check("ansi256 sequences", () => {
    const out = color("n").ansi256(196).toString();
    assert.ok(out.includes(ESC + "[38;5;196m"));
    const bg = color("n").bgAnsi256(33).toString();
    assert.ok(bg.includes(ESC + "[48;5;33m"));
});

check("level 2 falls back hex to ansi256", () => {
    color.level = 2;
    const out = color("x").hex("#ff0000").toString();
    assert.ok(out.includes(ESC + "[38;5;"));
    assert.ok(!out.includes(ESC + "[38;2;"));
});

check("level 1 falls back hex to basic", () => {
    color.level = 1;
    const out = color("x").hex("#ff0000").toString();
    assert.ok(out.includes(ESC + "[91m") || out.includes(ESC + "[31m"));
    assert.ok(!out.includes(ESC + "[38;2;"));
});

check("level 0 disables all styling", () => {
    color.level = 0;
    assert.strictEqual(color("x").red.bold.toString(), "x");
    assert.strictEqual(color("x").hex("#ff00aa").toString(), "x");
    assert.strictEqual(color.enabled, false);
});

check("enable/disable/reset API", () => {
    color.disable();
    assert.strictEqual(color.enabled, false);
    assert.strictEqual(color("y").green.toString(), "y");
    color.enable();
    color.level = 3;
    assert.strictEqual(color.enabled, true);
    assert.ok(color("y").green.toString().includes("y"));
    color.reset();
});

check("strip and visibleWidth ignore ANSI including truecolor", () => {
    const fancy = color("hello").hex("#00ffcc").bold.underline.toString();
    assert.strictEqual(strip(fancy), "hello");
    assert.strictEqual(color.strip(fancy), "hello");
    assert.strictEqual(visibleWidth(fancy), 5);
    assert.strictEqual(color.visibleWidth(fancy), 5);
    assert.strictEqual(visibleWidth("plain"), 5);
});

check("nested close reopen still works with truecolor outer", () => {
    const inner = color("x").red.toString();
    const outer = color(`A ${inner} B`).hex("#00aaff").toString();
    assert.ok(outer.includes("A "));
    assert.ok(outer.includes(" B"));
    assert.strictEqual(strip(outer), "A x B");
});

check("styles map includes bright keys and safe hasOwn", () => {
    assert.ok(Object.prototype.hasOwnProperty.call(styles, "redBright"));
    assert.ok(styles.redBright.open.includes("[91m"));
    const c = new Colors("z");
    assert.strictEqual(c.stylize("__proto__"), "z");
});

check("preserved chain API still works", () => {
    const out = color("ok").green.bold.underline.toString();
    assert.strictEqual(strip(out), "ok");
});

console.log(`\nfeatures_test: ${passed} checks passed`);

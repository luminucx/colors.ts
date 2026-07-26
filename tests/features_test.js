"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("assert");
const colors_1 = __importStar(require("../lib/colors"));
const ESC = "\u001b";
let passed = 0;
function check(name, fn) {
    // Isolate global enable/level between checks
    colors_1.default.reset();
    colors_1.default.level = 3;
    fn();
    colors_1.default.reset();
    passed += 1;
    console.log(`ok - ${name}`);
}
check("function-form styles return strings", () => {
    assert.strictEqual(typeof colors_1.default.red("x"), "string");
    assert.ok(colors_1.default.red("x").includes("x"));
    assert.strictEqual((0, colors_1.strip)(colors_1.default.redBright("hi")), "hi");
});
check("bright colors use bright ANSI codes", () => {
    assert.ok(colors_1.default.redBright("x").includes(ESC + "[91m"));
    assert.ok(colors_1.default.bgBlueBright("x").includes(ESC + "[104m"));
});
check("hex truecolor open sequence", () => {
    const out = (0, colors_1.default)("pink").hex("#FF75D1").toString();
    assert.ok(out.includes(ESC + "[38;2;255;117;209m"));
    assert.ok(out.endsWith(ESC + "[39m"));
    assert.strictEqual((0, colors_1.strip)(out), "pink");
});
check("bgHex truecolor open sequence", () => {
    const out = (0, colors_1.default)("x").bgHex("#112233").toString();
    assert.ok(out.includes(ESC + "[48;2;17;34;51m"));
});
check("rgb and function-form hex", () => {
    const a = (0, colors_1.default)("a").rgb(224, 17, 95).toString();
    assert.ok(a.includes(ESC + "[38;2;224;17;95m"));
    const b = colors_1.default.hex("#e0115f", "a");
    assert.strictEqual((0, colors_1.strip)(b), "a");
});
check("invalid hex throws TypeError (no silent injection)", () => {
    assert.throws(() => (0, colors_1.default)("x").hex("not-a-color"), TypeError);
    assert.throws(() => (0, colors_1.default)("x").hex("ff0000"), TypeError);
    assert.throws(() => (0, colors_1.default)("x").hex("#gg0000"), TypeError);
});
check("rgb channels clamp to 0..255", () => {
    const out = (0, colors_1.default)("x").rgb(999, -3, 10.7).toString();
    assert.ok(out.includes(ESC + "[38;2;255;0;10m"));
});
check("ansi256 sequences", () => {
    const out = (0, colors_1.default)("n").ansi256(196).toString();
    assert.ok(out.includes(ESC + "[38;5;196m"));
    const bg = (0, colors_1.default)("n").bgAnsi256(33).toString();
    assert.ok(bg.includes(ESC + "[48;5;33m"));
});
check("level 2 falls back hex to ansi256", () => {
    colors_1.default.level = 2;
    const out = (0, colors_1.default)("x").hex("#ff0000").toString();
    assert.ok(out.includes(ESC + "[38;5;"));
    assert.ok(!out.includes(ESC + "[38;2;"));
});
check("level 1 falls back hex to basic", () => {
    colors_1.default.level = 1;
    const out = (0, colors_1.default)("x").hex("#ff0000").toString();
    assert.ok(out.includes(ESC + "[91m") || out.includes(ESC + "[31m"));
    assert.ok(!out.includes(ESC + "[38;2;"));
});
check("level 0 disables all styling", () => {
    colors_1.default.level = 0;
    assert.strictEqual((0, colors_1.default)("x").red.bold.toString(), "x");
    assert.strictEqual((0, colors_1.default)("x").hex("#ff00aa").toString(), "x");
    assert.strictEqual(colors_1.default.enabled, false);
});
check("enable/disable/reset API", () => {
    colors_1.default.disable();
    assert.strictEqual(colors_1.default.enabled, false);
    assert.strictEqual((0, colors_1.default)("y").green.toString(), "y");
    colors_1.default.enable();
    colors_1.default.level = 3;
    assert.strictEqual(colors_1.default.enabled, true);
    assert.ok((0, colors_1.default)("y").green.toString().includes("y"));
    colors_1.default.reset();
});
check("strip and visibleWidth ignore ANSI including truecolor", () => {
    const fancy = (0, colors_1.default)("hello").hex("#00ffcc").bold.underline.toString();
    assert.strictEqual((0, colors_1.strip)(fancy), "hello");
    assert.strictEqual(colors_1.default.strip(fancy), "hello");
    assert.strictEqual((0, colors_1.visibleWidth)(fancy), 5);
    assert.strictEqual(colors_1.default.visibleWidth(fancy), 5);
    assert.strictEqual((0, colors_1.visibleWidth)("plain"), 5);
});
check("nested close reopen still works with truecolor outer", () => {
    const inner = (0, colors_1.default)("x").red.toString();
    const outer = (0, colors_1.default)(`A ${inner} B`).hex("#00aaff").toString();
    assert.ok(outer.includes("A "));
    assert.ok(outer.includes(" B"));
    assert.strictEqual((0, colors_1.strip)(outer), "A x B");
});
check("styles map includes bright keys and safe hasOwn", () => {
    assert.ok(Object.prototype.hasOwnProperty.call(colors_1.styles, "redBright"));
    assert.ok(colors_1.styles.redBright.open.includes("[91m"));
    const c = new colors_1.Colors("z");
    assert.strictEqual(c.stylize("__proto__"), "z");
});
check("preserved chain API still works", () => {
    const out = (0, colors_1.default)("ok").green.bold.underline.toString();
    assert.strictEqual((0, colors_1.strip)(out), "ok");
});
console.log(`\nfeatures_test: ${passed} checks passed`);

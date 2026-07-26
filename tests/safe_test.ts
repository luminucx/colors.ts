import assert = require("assert");
import color, { echo, styles } from "../lib/colors";

const s: string = "string";

function a(str: string, style: string): string {
    const code = styles[style];
    return `${code.open}${str}${code.close}`;
}

function aE(str: string, style: string): void {
    assert.strictEqual((color(s) as any)[style].toString(), a(str, style));
    assert.strictEqual(color(str).strip.toString(), str);
}

assert.strictEqual(color(s).bold.toString(), `\x1B[1m${s}\x1B[22m`);
assert.strictEqual(color(s).italic.toString(), `\x1B[3m${s}\x1B[23m`);
assert.strictEqual(color(s).underline.toString(), `\x1B[4m${s}\x1B[24m`);
assert.strictEqual(color(s).strikethrough.toString(), `\x1B[9m${s}\x1B[29m`);
assert.strictEqual(color(s).inverse.toString(), `\x1B[7m${s}\x1B[27m`);
assert.strictEqual(color(s).hidden.toString(), `\x1B[8m${s}\x1B[28m`);
assert.strictEqual(color(s).reset.toString(), `\x1B[0m${s}\x1B[0m`);
assert.strictEqual(color(s).bgGray.toString(), `\x1B[100m${s}\x1B[49m`);

aE(s, "white");
aE(s, "grey");
aE(s, "black");
aE(s, "blue");
aE(s, "cyan");
aE(s, "green");
aE(s, "magenta");
aE(s, "red");
aE(s, "yellow");

// Nested style close codes should reopen the outer style.
assert.strictEqual(
    color(color("inner").red.toString()).blue.toString(),
    `\x1B[34m\x1B[31minner\x1B[34m\x1B[39m`,
);

console.log(color("Live Test").red.strikethrough.bgGreen.toString());
echo(color("Live Test").white.strikethrough.bgBlue);

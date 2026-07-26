import color, { echo, visibleWidth } from "../lib/colors";
import "../lib/string";

// Force the pretty path for demos / screenshots.
color.level = 3;

const line = "─".repeat(46);

function section(title: string): void {
    console.log();
    echo(color(line).dim);
    echo(color(` ${title} `).bold.hex("#e2e8f0").bgHex("#0f172a"));
    echo(color(line).dim);
}

section("named + bright");
console.log(
    [
        color.red("red"),
        color.redBright("redBright"),
        color.green("green"),
        color.greenBright("greenBright"),
        color.blue("blue"),
        color.blueBright("blueBright"),
    ].join("  "),
);

section("styles");
console.log(
    [
        color.bold("bold"),
        color.dim("dim"),
        color.italic("italic"),
        color.underline("underline"),
        color.strikethrough("strike"),
        color.inverse("inverse"),
    ].join("  "),
);

section("truecolor hex (IDE swatches love these literals)");
const palette = [
    "#ff006e",
    "#fb5607",
    "#ffbe0b",
    "#8338ec",
    "#3a86ff",
    "#06d6a0",
    "#ef476f",
    "#118ab2",
] as const;
console.log(
    palette.map((hex) => color(hex).hex(hex).bold.toString()).join("  "),
);

section("rgb + bgHex cards");
const cards = [
    { name: "Ruby", hex: "#e0115f" },
    { name: "Amber", hex: "#ffb703" },
    { name: "Mint", hex: "#06d6a0" },
    { name: "Iris", hex: "#7b2cbf" },
];
for (const c of cards) {
    const label = ` ${c.name.padEnd(7)} ${c.hex} `;
    console.log(color(label).bgHex(c.hex).hex("#0b1020").bold.toString());
}

section("256-color ramp");
let ramp = "";
for (let i = 0; i < 32; i++) {
    ramp += color(" ").bgAnsi256(16 + i * 6).toString();
}
console.log(ramp);

section("nested composition");
echo(
    color("ERROR").bgHex("#7f1d1d").hex("#fecaca").bold.toString() +
    " " +
    color("cannot read ").dim.toString() +
    color("config.json").hex("#38bdf8").underline.toString() +
    color(": missing key ").dim.toString() +
    color("port").hex("#f472b6").bold.toString(),
);

section("visible width (ANSI-aware)");
const fancy = color("deploy").hex("#22d3ee").bold.toString();
const plain = "deploy";
console.log(`${fancy}  raw.length=${fancy.length}  visibleWidth=${visibleWidth(fancy)}`);
console.log(`${plain}  raw.length=${plain.length}  visibleWidth=${visibleWidth(plain)}`);
console.log(
    color("|").dim.toString() +
    fancy +
    " ".repeat(Math.max(0, 12 - visibleWidth(fancy))) +
    color("| ok").green.toString(),
);

section("string prototype sugar (optional)");
console.log("hello".green.bold, "warn".yellow.underline, "done".bgGreen.black);

section("disable / enable");
color.disable();
console.log("with colors disabled:", color("secret").red.bold.toString());
color.enable();
color.level = 3;
console.log("with colors enabled:", color("secret").red.bold.toString());

console.log();
echo(color(" colorts ").hex("#0f172a").bgHex("#a3e635").bold.toString() + color(" pure TS · truecolor · lean ").dim.toString());
console.log();

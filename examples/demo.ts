import color, { echo, visibleWidth } from "../lib/colors";
import "../lib/string";

// Force truecolor for the gallery. Take your own terminal screenshot if you want one.
color.level = 3;

const dimLine = color("─".repeat(62)).dim.toString();

function section(title: string): void {
    console.log();
    console.log(dimLine);
    echo(color(` ${title} `).bold.white.bgGray);
    console.log(dimLine);
}

/** Print the source snippet, then the live result it produces. */
function show(code: string, result: string): void {
    console.log(color("code  ").dim.toString() + color(code).gray.toString());
    console.log(color("out   ").dim.toString() + result);
}

section("named + bright");
show('color.red("red")', color.red("red"));
show('color.redBright("redBright")', color.redBright("redBright"));
show('color.green("green")', color.green("green"));
show('color.greenBright("greenBright")', color.greenBright("greenBright"));
show('color.blue("blue")', color.blue("blue"));
show('color.blueBright("blueBright")', color.blueBright("blueBright"));

section("styles");
show('color.bold("bold")', color.bold("bold"));
show('color.dim("dim")', color.dim("dim"));
show('color.italic("italic")', color.italic("italic"));
show('color.underline("underline")', color.underline("underline"));
show('color.strikethrough("strike")', color.strikethrough("strike"));
show('color.inverse("inverse")', color.inverse("inverse"));

section("truecolor hex");
show(
    'color("text").hex("#ff006e").bold',
    color("text").hex("#ff006e").bold.toString(),
);
show(
    'color("text").hex("#fb5607").bold',
    color("text").hex("#fb5607").bold.toString(),
);
show(
    'color("text").hex("#ffbe0b").bold',
    color("text").hex("#ffbe0b").bold.toString(),
);
show(
    'color("text").hex("#8338ec").bold',
    color("text").hex("#8338ec").bold.toString(),
);
show(
    'color("text").hex("#3a86ff").bold',
    color("text").hex("#3a86ff").bold.toString(),
);
show(
    'color("text").hex("#06d6a0").bold',
    color("text").hex("#06d6a0").bold.toString(),
);
show(
    'color.hex("#ef476f", "function form")',
    color.hex("#ef476f", "function form"),
);
show(
    'color.hex("#118ab2", "function form")',
    color.hex("#118ab2", "function form"),
);

section("bgHex cards");
show(
    'color(" Ruby  #e0115f ").bgHex("#e0115f").hex("#0b1020").bold',
    color(" Ruby  #e0115f ").bgHex("#e0115f").hex("#0b1020").bold.toString(),
);
show(
    'color(" Amber #ffb703 ").bgHex("#ffb703").hex("#0b1020").bold',
    color(" Amber #ffb703 ").bgHex("#ffb703").hex("#0b1020").bold.toString(),
);
show(
    'color(" Mint  #06d6a0 ").bgHex("#06d6a0").hex("#0b1020").bold',
    color(" Mint  #06d6a0 ").bgHex("#06d6a0").hex("#0b1020").bold.toString(),
);
show(
    'color(" Iris  #7b2cbf ").bgHex("#7b2cbf").hex("#0b1020").bold',
    color(" Iris  #7b2cbf ").bgHex("#7b2cbf").hex("#0b1020").bold.toString(),
);

section("rgb + ansi256");
show(
    'color("ruby").rgb(224, 17, 95).bold',
    color("ruby").rgb(224, 17, 95).bold.toString(),
);
show(
    'color(" ").bgRgb(15, 23, 42) + color(" on slate ").hex("#e2e8f0")',
    color(" ").bgRgb(15, 23, 42).toString() + color(" on slate ").hex("#e2e8f0").toString(),
);
show(
    'color("n").ansi256(196)',
    color("n").ansi256(196).toString(),
);
show(
    'color(" cell ").bgAnsi256(33).hex("#0b1020")',
    color(" cell ").bgAnsi256(33).hex("#0b1020").toString(),
);

section("256-color ramp");
console.log(color("code  ").dim.toString() + color('for (i=0;i<32;i++) color(" ").bgAnsi256(16+i*6)').gray.toString());
let ramp = "";
for (let i = 0; i < 32; i++) {
    ramp += color(" ").bgAnsi256(16 + i * 6).toString();
}
console.log(color("out   ").dim.toString() + ramp);

section("nested composition");
const nested =
    color("ERROR").bgHex("#7f1d1d").hex("#fecaca").bold.toString() +
    " " +
    color("cannot read ").dim.toString() +
    color("config.json").hex("#38bdf8").underline.toString() +
    color(": missing key ").dim.toString() +
    color("port").hex("#f472b6").bold.toString();
show(
    'color("ERROR").bgHex("#7f1d1d").hex("#fecaca").bold + ...',
    nested,
);
console.log(color("code  ").dim.toString() + color('color("config.json").hex("#38bdf8").underline').gray.toString());
console.log(color("code  ").dim.toString() + color('color("port").hex("#f472b6").bold').gray.toString());

section("visible width (ANSI-aware)");
const fancy = color("deploy").hex("#22d3ee").bold.toString();
show(
    'color("deploy").hex("#22d3ee").bold',
    fancy,
);
show(
    'fancy.length',
    String(fancy.length),
);
show(
    'visibleWidth(fancy)',
    String(visibleWidth(fancy)),
);
show(
    '"deploy".length',
    String("deploy".length),
);
const padded =
    color("|").dim.toString() +
    fancy +
    " ".repeat(Math.max(0, 12 - visibleWidth(fancy))) +
    color("| ok").green.toString();
show(
    '"|" + fancy + pad(12 - visibleWidth(fancy)) + "| ok"',
    padded,
);

section("string prototype sugar (optional import \"colorts/lib/string\")");
// TS lib also declares deprecated HTML String#bold(): use casts for the demo only.
show('"hello".green.bold', ("hello".green as string & { bold: string }).bold);
show('"warn".yellow.underline', "warn".yellow.underline);
show('"done".bgGreen.black', "done".bgGreen.black);

section("disable / enable");
color.disable();
show(
    'color.disable(); color("secret").red.bold',
    color("secret").red.bold.toString(),
);
color.enable();
color.level = 3;
show(
    'color.enable(); color.level = 3; color("secret").red.bold',
    color("secret").red.bold.toString(),
);

console.log();
show(
    'color(" colorts ").hex("#0f172a").bgHex("#a3e635").bold',
    color(" colorts ").hex("#0f172a").bgHex("#a3e635").bold.toString(),
);
console.log();
console.log(color("Tip: screenshot this terminal output yourself if you want a real capture.").dim.toString());
console.log();

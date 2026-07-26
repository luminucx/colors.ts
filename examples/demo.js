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
const colors_1 = __importStar(require("../lib/colors"));
require("../lib/string");
// Force truecolor for the gallery. Take your own terminal screenshot if you want one.
colors_1.default.level = 3;
const dimLine = (0, colors_1.default)("─".repeat(62)).dim.toString();
function section(title) {
    console.log();
    console.log(dimLine);
    (0, colors_1.echo)((0, colors_1.default)(` ${title} `).bold.white.bgGray);
    console.log(dimLine);
}
/** Print the source snippet, then the live result it produces. */
function show(code, result) {
    console.log((0, colors_1.default)("code  ").dim.toString() + (0, colors_1.default)(code).gray.toString());
    console.log((0, colors_1.default)("out   ").dim.toString() + result);
}
section("named + bright");
show('color.red("red")', colors_1.default.red("red"));
show('color.redBright("redBright")', colors_1.default.redBright("redBright"));
show('color.green("green")', colors_1.default.green("green"));
show('color.greenBright("greenBright")', colors_1.default.greenBright("greenBright"));
show('color.blue("blue")', colors_1.default.blue("blue"));
show('color.blueBright("blueBright")', colors_1.default.blueBright("blueBright"));
section("styles");
show('color.bold("bold")', colors_1.default.bold("bold"));
show('color.dim("dim")', colors_1.default.dim("dim"));
show('color.italic("italic")', colors_1.default.italic("italic"));
show('color.underline("underline")', colors_1.default.underline("underline"));
show('color.strikethrough("strike")', colors_1.default.strikethrough("strike"));
show('color.inverse("inverse")', colors_1.default.inverse("inverse"));
section("truecolor hex");
show('color("text").hex("#ff006e").bold', (0, colors_1.default)("text").hex("#ff006e").bold.toString());
show('color("text").hex("#fb5607").bold', (0, colors_1.default)("text").hex("#fb5607").bold.toString());
show('color("text").hex("#ffbe0b").bold', (0, colors_1.default)("text").hex("#ffbe0b").bold.toString());
show('color("text").hex("#8338ec").bold', (0, colors_1.default)("text").hex("#8338ec").bold.toString());
show('color("text").hex("#3a86ff").bold', (0, colors_1.default)("text").hex("#3a86ff").bold.toString());
show('color("text").hex("#06d6a0").bold', (0, colors_1.default)("text").hex("#06d6a0").bold.toString());
show('color.hex("#ef476f", "function form")', colors_1.default.hex("#ef476f", "function form"));
show('color.hex("#118ab2", "function form")', colors_1.default.hex("#118ab2", "function form"));
section("bgHex cards");
show('color(" Ruby  #e0115f ").bgHex("#e0115f").hex("#0b1020").bold', (0, colors_1.default)(" Ruby  #e0115f ").bgHex("#e0115f").hex("#0b1020").bold.toString());
show('color(" Amber #ffb703 ").bgHex("#ffb703").hex("#0b1020").bold', (0, colors_1.default)(" Amber #ffb703 ").bgHex("#ffb703").hex("#0b1020").bold.toString());
show('color(" Mint  #06d6a0 ").bgHex("#06d6a0").hex("#0b1020").bold', (0, colors_1.default)(" Mint  #06d6a0 ").bgHex("#06d6a0").hex("#0b1020").bold.toString());
show('color(" Iris  #7b2cbf ").bgHex("#7b2cbf").hex("#0b1020").bold', (0, colors_1.default)(" Iris  #7b2cbf ").bgHex("#7b2cbf").hex("#0b1020").bold.toString());
section("rgb + ansi256");
show('color("ruby").rgb(224, 17, 95).bold', (0, colors_1.default)("ruby").rgb(224, 17, 95).bold.toString());
show('color(" ").bgRgb(15, 23, 42) + color(" on slate ").hex("#e2e8f0")', (0, colors_1.default)(" ").bgRgb(15, 23, 42).toString() + (0, colors_1.default)(" on slate ").hex("#e2e8f0").toString());
show('color("n").ansi256(196)', (0, colors_1.default)("n").ansi256(196).toString());
show('color(" cell ").bgAnsi256(33).hex("#0b1020")', (0, colors_1.default)(" cell ").bgAnsi256(33).hex("#0b1020").toString());
section("256-color ramp");
console.log((0, colors_1.default)("code  ").dim.toString() + (0, colors_1.default)('for (i=0;i<32;i++) color(" ").bgAnsi256(16+i*6)').gray.toString());
let ramp = "";
for (let i = 0; i < 32; i++) {
    ramp += (0, colors_1.default)(" ").bgAnsi256(16 + i * 6).toString();
}
console.log((0, colors_1.default)("out   ").dim.toString() + ramp);
section("nested composition");
const nested = (0, colors_1.default)("ERROR").bgHex("#7f1d1d").hex("#fecaca").bold.toString() +
    " " +
    (0, colors_1.default)("cannot read ").dim.toString() +
    (0, colors_1.default)("config.json").hex("#38bdf8").underline.toString() +
    (0, colors_1.default)(": missing key ").dim.toString() +
    (0, colors_1.default)("port").hex("#f472b6").bold.toString();
show('color("ERROR").bgHex("#7f1d1d").hex("#fecaca").bold + ...', nested);
console.log((0, colors_1.default)("code  ").dim.toString() + (0, colors_1.default)('color("config.json").hex("#38bdf8").underline').gray.toString());
console.log((0, colors_1.default)("code  ").dim.toString() + (0, colors_1.default)('color("port").hex("#f472b6").bold').gray.toString());
section("visible width (ANSI-aware)");
const fancy = (0, colors_1.default)("deploy").hex("#22d3ee").bold.toString();
show('color("deploy").hex("#22d3ee").bold', fancy);
show('fancy.length', String(fancy.length));
show('visibleWidth(fancy)', String((0, colors_1.visibleWidth)(fancy)));
show('"deploy".length', String("deploy".length));
const padded = (0, colors_1.default)("|").dim.toString() +
    fancy +
    " ".repeat(Math.max(0, 12 - (0, colors_1.visibleWidth)(fancy))) +
    (0, colors_1.default)("| ok").green.toString();
show('"|" + fancy + pad(12 - visibleWidth(fancy)) + "| ok"', padded);
section("string prototype sugar (optional import \"colorts/lib/string\")");
// TS lib also declares deprecated HTML String#bold(): use casts for the demo only.
show('"hello".green.bold', "hello".green.bold);
show('"warn".yellow.underline', "warn".yellow.underline);
show('"done".bgGreen.black', "done".bgGreen.black);
section("disable / enable");
colors_1.default.disable();
show('color.disable(); color("secret").red.bold', (0, colors_1.default)("secret").red.bold.toString());
colors_1.default.enable();
colors_1.default.level = 3;
show('color.enable(); color.level = 3; color("secret").red.bold', (0, colors_1.default)("secret").red.bold.toString());
console.log();
show('color(" colorts ").hex("#0f172a").bgHex("#a3e635").bold', (0, colors_1.default)(" colorts ").hex("#0f172a").bgHex("#a3e635").bold.toString());
console.log();
console.log((0, colors_1.default)("Tip: screenshot this terminal output yourself if you want a real capture.").dim.toString());
console.log();

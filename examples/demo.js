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
// Force the pretty path for demos / screenshots.
colors_1.default.level = 3;
const line = "─".repeat(46);
function section(title) {
    console.log();
    (0, colors_1.echo)((0, colors_1.default)(line).dim);
    (0, colors_1.echo)((0, colors_1.default)(` ${title} `).bold.hex("#e2e8f0").bgHex("#0f172a"));
    (0, colors_1.echo)((0, colors_1.default)(line).dim);
}
section("named + bright");
console.log([
    colors_1.default.red("red"),
    colors_1.default.redBright("redBright"),
    colors_1.default.green("green"),
    colors_1.default.greenBright("greenBright"),
    colors_1.default.blue("blue"),
    colors_1.default.blueBright("blueBright"),
].join("  "));
section("styles");
console.log([
    colors_1.default.bold("bold"),
    colors_1.default.dim("dim"),
    colors_1.default.italic("italic"),
    colors_1.default.underline("underline"),
    colors_1.default.strikethrough("strike"),
    colors_1.default.inverse("inverse"),
].join("  "));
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
];
console.log(palette.map((hex) => (0, colors_1.default)(hex).hex(hex).bold.toString()).join("  "));
section("rgb + bgHex cards");
const cards = [
    { name: "Ruby", hex: "#e0115f" },
    { name: "Amber", hex: "#ffb703" },
    { name: "Mint", hex: "#06d6a0" },
    { name: "Iris", hex: "#7b2cbf" },
];
for (const c of cards) {
    const label = ` ${c.name.padEnd(7)} ${c.hex} `;
    console.log((0, colors_1.default)(label).bgHex(c.hex).hex("#0b1020").bold.toString());
}
section("256-color ramp");
let ramp = "";
for (let i = 0; i < 32; i++) {
    ramp += (0, colors_1.default)(" ").bgAnsi256(16 + i * 6).toString();
}
console.log(ramp);
section("nested composition");
(0, colors_1.echo)((0, colors_1.default)("ERROR").bgHex("#7f1d1d").hex("#fecaca").bold.toString() +
    " " +
    (0, colors_1.default)("cannot read ").dim.toString() +
    (0, colors_1.default)("config.json").hex("#38bdf8").underline.toString() +
    (0, colors_1.default)(": missing key ").dim.toString() +
    (0, colors_1.default)("port").hex("#f472b6").bold.toString());
section("visible width (ANSI-aware)");
const fancy = (0, colors_1.default)("deploy").hex("#22d3ee").bold.toString();
const plain = "deploy";
console.log(`${fancy}  raw.length=${fancy.length}  visibleWidth=${(0, colors_1.visibleWidth)(fancy)}`);
console.log(`${plain}  raw.length=${plain.length}  visibleWidth=${(0, colors_1.visibleWidth)(plain)}`);
console.log((0, colors_1.default)("|").dim.toString() +
    fancy +
    " ".repeat(Math.max(0, 12 - (0, colors_1.visibleWidth)(fancy))) +
    (0, colors_1.default)("| ok").green.toString());
section("string prototype sugar (optional)");
console.log("hello".green.bold, "warn".yellow.underline, "done".bgGreen.black);
section("disable / enable");
colors_1.default.disable();
console.log("with colors disabled:", (0, colors_1.default)("secret").red.bold.toString());
colors_1.default.enable();
colors_1.default.level = 3;
console.log("with colors enabled:", (0, colors_1.default)("secret").red.bold.toString());
console.log();
(0, colors_1.echo)((0, colors_1.default)(" colorts ").hex("#0f172a").bgHex("#a3e635").bold.toString() + (0, colors_1.default)(" pure TS · truecolor · lean ").dim.toString());
console.log();

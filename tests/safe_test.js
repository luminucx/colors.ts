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
const s = "string";
function a(str, style) {
    const code = colors_1.styles[style];
    return `${code.open}${str}${code.close}`;
}
function aE(str, style) {
    assert.strictEqual((0, colors_1.default)(s)[style].toString(), a(str, style));
    assert.strictEqual((0, colors_1.default)(str).strip.toString(), str);
}
assert.strictEqual((0, colors_1.default)(s).bold.toString(), `\x1B[1m${s}\x1B[22m`);
assert.strictEqual((0, colors_1.default)(s).italic.toString(), `\x1B[3m${s}\x1B[23m`);
assert.strictEqual((0, colors_1.default)(s).underline.toString(), `\x1B[4m${s}\x1B[24m`);
assert.strictEqual((0, colors_1.default)(s).strikethrough.toString(), `\x1B[9m${s}\x1B[29m`);
assert.strictEqual((0, colors_1.default)(s).inverse.toString(), `\x1B[7m${s}\x1B[27m`);
assert.strictEqual((0, colors_1.default)(s).hidden.toString(), `\x1B[8m${s}\x1B[28m`);
assert.strictEqual((0, colors_1.default)(s).reset.toString(), `\x1B[0m${s}\x1B[0m`);
assert.strictEqual((0, colors_1.default)(s).bgGray.toString(), `\x1B[100m${s}\x1B[49m`);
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
assert.strictEqual((0, colors_1.default)((0, colors_1.default)("inner").red.toString()).blue.toString(), `\x1B[34m\x1B[31minner\x1B[34m\x1B[39m`);
console.log((0, colors_1.default)("Live Test").red.strikethrough.bgGreen.toString());
(0, colors_1.echo)((0, colors_1.default)("Live Test").white.strikethrough.bgBlue);

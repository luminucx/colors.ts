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
// @ts-nocheck
// Prototype extensions are optional sugar. Prefer: import color from "colorts"
const colors_1 = __importStar(require("./colors"));
function defineStringGetter(name, getter) {
    Object.defineProperty(String.prototype, name, {
        get: getter,
        configurable: true,
        enumerable: false,
    });
}
function asString(value) {
    return value == null ? "" : String(value);
}
defineStringGetter("strip", function () {
    return (0, colors_1.default)(asString(this)).strip.toString();
});
defineStringGetter("stripColors", function () {
    return (0, colors_1.default)(asString(this)).strip.toString();
});
defineStringGetter("capitalize", function () {
    const value = asString(this);
    if (value.length === 0) {
        return value;
    }
    return value.charAt(0).toUpperCase() + value.slice(1);
});
defineStringGetter("titleCase", function () {
    return asString(this).split(" ").map((part) => {
        if (part.length === 0) {
            return part;
        }
        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    }).join(" ");
});
defineStringGetter("upperCamelCase", function () {
    return asString(this).titleCase.split(" ").join("");
});
defineStringGetter("lowerCamelCase", function () {
    const value = asString(this).upperCamelCase;
    if (value.length === 0) {
        return value;
    }
    return value.charAt(0).toLowerCase() + value.slice(1);
});
defineStringGetter("camelCase", function () {
    return asString(this).lowerCamelCase;
});
defineStringGetter("snakeCase", function () {
    return asString(this).toLowerCase().split(" ").join("_");
});
defineStringGetter("kebabCase", function () {
    return asString(this).toLowerCase().split(" ").join("-");
});
defineStringGetter("studlyCaps", function () {
    const value = asString(this).camelCase.replace(/ /g, "");
    return value.split("").map((letter, index) => {
        return index % 2 === 0 ? letter.toUpperCase() : letter.toLowerCase();
    }).join("");
});
Object.keys(colors_1.styles).forEach((styleName) => {
    defineStringGetter(styleName, function () {
        return (0, colors_1.default)(asString(this))[styleName].toString();
    });
});

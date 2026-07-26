# colorts

Pure TypeScript terminal styling with **truecolor**, **256 colors**, and a small safe API.

```bash
npm install colorts
```

## Show, don’t tell

```ts
import color from "colorts";

color.level = 3; // force truecolor in demos/CI screenshots

console.log(color("deployed").hex("#06d6a0").bold.toString());
console.log(color.hex("#ff006e", "hot pink"));
console.log(color(" Ruby ").bgHex("#e0115f").hex("#fff").bold.toString());
console.log(color.redBright("bright red"), color.bgBlueBright(" bg "));
```

Run the full gallery:

```bash
npm run demo
```

![colorts demo](docs/demo.png)

## Safe API (recommended)

```ts
import color, { echo, visibleWidth } from "colorts";

echo(color("ok").green.bold);
echo(color("warn").hex("#ffbe0b").underline);
echo(color("ERR").bgHex("#7f1d1d").hex("#fecaca").bold);

// function form
color.red("failed");
color.hex("#3a86ff", "link-ish");

// ANSI-aware width for tables
const cell = color("done").hex("#22c55e").bold.toString();
console.log(cell, visibleWidth(cell)); // visibleWidth === 4
```

## Optional string sugar

```ts
import "colorts/lib/string";

console.log("hello".green.bold);
console.log("note".yellow.underline);
```

Prototype extensions stay opt-in on purpose.

## Truecolor, 256, and fallback

| API | Example |
|---|---|
| hex | `color("x").hex("#ff75d1")` |
| bgHex | `color("x").bgHex("#112233")` |
| rgb | `color("x").rgb(224, 17, 95)` |
| bgRgb | `color("x").bgRgb(15, 23, 42)` |
| ansi256 | `color("x").ansi256(196)` |
| bgAnsi256 | `color("x").bgAnsi256(33)` |

`hex` / `bgHex` accept `#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`.  
Invalid input throws `TypeError` (no silent bad ANSI).

Color level:

| level | meaning |
|---|---|
| `0` | no color |
| `1` | basic 16 |
| `2` | 256 colors |
| `3` | truecolor |

```ts
color.level;          // detected
color.level = 2;      // force 256
color.disable();      // off
color.enable();       // on
color.reset();        // back to env detection
```

Also respects `NO_COLOR`, `FORCE_COLOR`, `COLORTERM`, `--no-color`, `--color`.

Truecolor requests automatically degrade:

`truecolor → 256 → 16 → plain`

## Bright colors

```ts
color.redBright("x");
color.bgGreenBright(" ok ");
"warn".yellowBright; // with colorts/lib/string
```

## Strip & width

```ts
import color, { strip, visibleWidth } from "colorts";

const s = color("hello").hex("#00ffcc").underline.toString();
strip(s);          // "hello"
visibleWidth(s);   // 5
color.strip(s);    // same
```

## IDE color swatches

Use string literals with `#`:

```ts
color.hex("#38bdf8", "sky");
color("label").bgHex("#0ea5e9").hex("#0f172a");
```

VS Code / compatible editors can show a color decorator on those hex literals (`editor.colorDecorators`).

## Security notes

- Style lookups use own-property checks (no `__proto__` surprises)
- Malformed custom style objects are ignored
- Hex parser validates input before building ANSI
- `strip` removes full SGR forms including `38;2` / `38;5`
- Colors default off on non-TTY unless forced

## API surface (1.x stable)

- `color(str?)` → chainable `Colors`
- `color.red(str)` function helpers
- `color.hex` / `rgb` / `ansi256` + bg variants
- `color.enabled`, `color.level`, `enable()`, `disable()`, `reset()`
- `styles`, `Colors`, `echo`, `strip`, `visibleWidth`
- optional `colorts/lib/string` prototype getters

## Scripts

```bash
npm test          # build + unit/security/feature tests
npm run demo      # colorful gallery
```

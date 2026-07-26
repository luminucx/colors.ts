# Colors.ts

## Write beautifully colored and styled text in the Node.js terminal

**colorts** works in both TypeScript and JavaScript.

## Installation

```bash
npm install colorts
```

## Colors and styles

### Text colors

- black
- red
- green
- yellow
- blue
- magenta
- cyan
- white
- gray
- grey

### Background colors

- bgBlack
- bgRed
- bgGreen
- bgYellow
- bgBlue
- bgMagenta
- bgCyan
- bgWhite
- bgGray
- bgGrey

### Text styles

- reset
- bold
- dim
- italic
- underline
- inverse
- hidden
- strikethrough

## Usage

### 1. TypeScript

#### i. String extension

```ts
import 'colorts/lib/string';

console.log('hello'.green);                       // green text
console.log('i like cake and pies'.underline.red) // red underlined text
console.log('inverse the color'.inverse);         // inverse colors
```

#### ii. Safe color helper

```ts
import color, { echo } from 'colorts';

console.log(color('hello').green.toString());
console.log(color('i like cake and pies').red.underline.toString());
echo(color('inverse the color').inverse);
```

### 2. JavaScript

#### i. String extension

```js
require('colorts/lib/string');

console.log('hello'.green);
console.log('i like cake and pies'.underline.red);
console.log('inverse the color'.inverse);
```

#### ii. Safe color helper

```js
const color = require('colorts').default || require('colorts');
const { echo } = require('colorts');

console.log(color('hello').green.toString());
console.log(color('i like cake and pies').red.underline.toString());
echo(color('inverse the color').inverse);
```

Prefer the string-extension style when it fits your codebase. If you want to avoid touching `String.prototype`, use the safe helper API instead.

## Enabling and disabling colors

Colors are enabled for TTY output by default when the environment supports ANSI colors.

Disable colors:

```bash
node myapp.js --no-color
# or
NO_COLOR=1 node myapp.js
```

Force colors (useful in CI or piped output):

```bash
node myapp.js --color
# or
FORCE_COLOR=1 node myapp.js
```

## Bonus string case helpers

These helpers are available when you import `colorts/lib/string`.

- capitalize
```js
"james is a nice guy.".capitalize // James is a nice guy.
"typescript".capitalize           // Typescript
```

- titleCase
```js
"james is a nice guy.".titleCase // James Is A Nice Guy.
"tYpe scrIpt".titleCase          // Type Script
```

- camelCase / lowerCamelCase
```js
"type script".camelCase // typeScript
```

- upperCamelCase
```js
"type script".upperCamelCase // TypeScript
```

- snakeCase
```js
"super type script".snakeCase // super_type_script
```

- kebabCase
```js
"super type script".kebabCase // super-type-script
```

- studlyCaps
```js
"super type script".studlyCaps // SuPeRtYpEsCrIpT
```

## API stability

Version 1.x preserves the existing public API surface (`color()`, `echo()`, `styles`, `Colors`, and `colorts/lib/string` prototype extensions). Future major versions may refine packaging and module formats.

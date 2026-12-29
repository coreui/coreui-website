# Input Mask Installation

> Install CoreUI Input Mask from npm or load it from a CDN with one script tag.

## npm

```sh
npm install @coreui/input-mask
```

```js
import { createMask } from '@coreui/input-mask'
```

The package is ES modules only and has no dependencies. Importing it touches
neither `window` nor `document`, so the same import works in server code.

## Script tag

One file masks every input with a `data-coreui-input-mask` attribute once the
document is parsed, and adds the global `CoreUIInputMask`:

```html
<script src="https://cdn.jsdelivr.net/npm/@coreui/input-mask@0.1.0/dist/coreui-input-mask.min.js"></script>
```

`dist/coreui-input-mask.esm.min.js` is the same file as one ES module for
`<script type="module">`. See [Data attributes](https://coreui.io/input-mask/docs/guides/data-attributes/).

`numberMask` and `dateMask` are not in that file. Load
`dist/coreui-input-mask-number.min.js` next to it, before or after, for the
global `CoreUIInputMaskNumber`, and `dist/coreui-input-mask-date.min.js` for
`CoreUIInputMaskDate`, or the `.esm.min.js` files of the same names as modules.
See [Numbers & currency](https://coreui.io/input-mask/docs/guides/numbers/) and
[Dates & times](https://coreui.io/input-mask/docs/guides/dates/).

### Types for the globals

The classic files define the globals; the `.esm.min.js` modules define
none. Your own scripts can take the types of the globals from the package, at
the version of the files you load (`npm install --save-dev @coreui/input-mask`):

```js
/// <reference types="@coreui/input-mask/global" />
/// <reference types="@coreui/input-mask/global-number" />
/// <reference types="@coreui/input-mask/global-date" />
```

The same names can go into `compilerOptions.types` of a `tsconfig.json` or
`jsconfig.json`:

```json
{
  "compilerOptions": {
    "types": [
      "@coreui/input-mask/global",
      "@coreui/input-mask/global-number",
      "@coreui/input-mask/global-date"
    ]
  }
}
```

On TypeScript 5, a `types` list also stops the `@types` packages that load by
themselves, so list those too. With `typeRoots` set, TypeScript looks for the
names of the list in those folders only; use the reference there.

Take `global-number` and `global-date` only when your pages load
`dist/coreui-input-mask-number.min.js` and `dist/coreui-input-mask-date.min.js`:
a reference in one file declares the global for the whole project. All three are
types only, with nothing to import at
run time, and resolve through the package's `exports`, which
`moduleResolution` `node16`, `nodenext` and `bundler` read.

## Size

The budgets, in bytes gzip:

| Entry | Budget |
| --- | --- |
| `format` + `unformat` | 3,000 |
| `createMask` | 6,000 |
| `dist/coreui-input-mask.min.js` | 7,500 |
| `dist/coreui-input-mask.esm.min.js` | 7,500 |
| `dist/coreui-input-mask-number.min.js` | 5,000 |
| `dist/coreui-input-mask-number.esm.min.js` | 5,000 |
| `dist/coreui-input-mask-date.min.js` | 3,500 |
| `dist/coreui-input-mask-date.esm.min.js` | 3,500 |

`npm run size` in `packages/input-mask` prints the current sizes and fails when
one is over its budget.

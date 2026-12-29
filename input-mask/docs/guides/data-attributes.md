# Input Mask Data Attributes

> Mask fields from HTML attributes and one script tag, with no JavaScript of your own.

Put the pattern in an attribute and load one file:

```html
<script src="https://cdn.jsdelivr.net/npm/@coreui/input-mask@0.1.0/dist/coreui-input-mask.min.js"></script>

<input type="tel" data-coreui-input-mask="+48 000 000 000">
<input data-coreui-input-mask="00/00/0000" data-coreui-input-mask-placeholder="_">
```

```html
<input class="form-control mb-2" type="tel" data-coreui-input-mask="+48 000 000 000" aria-label="Phone number, 9 digits">
<input class="form-control" data-coreui-input-mask="00/00/0000" data-coreui-input-mask-placeholder="_" aria-label="Date, DD/MM/YYYY">
```

The file masks every `<input>` that carries `data-coreui-input-mask` once the
document is parsed, wherever the script tag stands and also with `defer` or
`async`. It adds one global, `CoreUIInputMask`, with the same functions as the
package except `numberMask` and `dateMask`, which come in files of their own
(see [Numbers & currency](https://coreui.io/input-mask/docs/guides/numbers/) and
[Dates & times](https://coreui.io/input-mask/docs/guides/dates/)).

| Attribute | Option |
| --- | --- |
| `data-coreui-input-mask` | `mask` |
| `data-coreui-input-mask-placeholder` | `maskPlaceholder` |

Both are read as written, spaces included. Custom tokens, a list of patterns,
a regular expression, a number and a date are not read from attributes; set them
with `createMask` (see [Lists & regular expressions](https://coreui.io/input-mask/docs/guides/lists/),
[Numbers & currency](https://coreui.io/input-mask/docs/guides/numbers/) and [Dates & times](https://coreui.io/input-mask/docs/guides/dates/)).
Leave the
attribute off a field you mask that way: when a scan masked the field first, a
later `createMask` updates that mask and the next scan applies the attribute
again.

## Reading a field

```js
const mask = CoreUIInputMask.getInputMask(document.querySelector('#phone'))

mask.raw      // '123456789'
mask.complete // true
```

`getInputMask` returns `undefined` for a field that has no mask, so also before
the document is parsed.

## Fields added later

Nothing watches the page. Call `initInputMasks(root)` after you add fields or
change an attribute:

```js
CoreUIInputMask.initInputMasks(container)
```

- `root` is a document, an element, the input itself, a fragment or a shadow
  root. The scan does not reach into shadow roots by itself.
- A second call follows a changed pattern and a changed or removed placeholder.
- A field whose attribute was removed keeps its mask until
  `getInputMask(input).destroy()`.
- A field that cannot be masked is reported with `console.error` and the scan
  goes on; a field whose new pattern is refused keeps its old mask.
- A field whose mask your code or a framework adapter created first is left
  alone: do not put the attribute on those.
- Loading the file twice, or next to a bundle that has the library, does not
  mask a field twice.

## With a bundler

```js
import '@coreui/input-mask/auto'
```

starts the same scan. `initInputMasks` and `getInputMask` are also exports of
the package.

# Input Mask Functions

> The pure functions of CoreUI Input Mask and the helpers of the declarative build.

## Without a DOM

```js
import { format, unformat } from '@coreui/input-mask'

format('123456789', '+48 000 000 000')         // '+48 123 456 789'
unformat('+48 123 456 789', '+48 000 000 000') // '123456789'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `format` | `(text: string, mask: string \| MaskKind \| Mask) => string` | - | Formats text with a mask, without a DOM. |
| `unformat` | `(text: string, mask: string \| MaskKind \| Mask) => string` | - | Reads the raw value of formatted text, without a DOM. |
| `compileMask` | `((pattern: string, options?: MaskOptions) => Mask) & ((pattern: string \| MaskKind, options?: MaskOptions) => MaskKind \| Mask)` | - | Compiles a pattern once for the functions that take a mask. A kind made by `dateMask`, `listMask`, `numberMask` or `regexpMask` is checked and returned as it is. |
| `dateMask` | `(options: DateMaskOptions) => MaskKind` | - | Masks a field as a date, a time or both, in numbers and in the order the format gives. |
| `listMask` | `(patterns: readonly string[], options?: MaskOptions) => MaskKind` | - | Masks a field with the first of several fixed patterns that holds what was typed. |
| `numberMask` | `(options?: NumberMaskOptions) => NumberMask` | - | Masks a field as a number or a currency amount, shown the way `Intl.NumberFormat` shows it in the locale. |
| `regexpMask` | `(options: RegExpMaskOptions) => MaskKind` | - | Masks a field with a regular expression for the whole value: what may be typed, and what is complete. |
| `createState` | `(mask: MaskKind \| Mask, text?: string, caret?: number) => MaskState` | - | Reads text into a mask the way the field reads pasted text. |
| `createStateFromRaw` | `(mask: MaskKind \| Mask, raw: string, selection?: MaskSelection) => MaskState` | - | Reads a raw value into a mask. |
| `applyEdit` | `(mask: MaskKind \| Mask, state: MaskState, edit: Edit) => MaskState` | - | Applies one edit to a state, as the field does: `insert` and `paste` with `text`, `deleteBackward`, `deleteForward`, or `select` with `start` and `end`. |

`format` and `unformat` take a pattern, a compiled mask or a mask made by
`dateMask`, `listMask`, `numberMask` or `regexpMask`; `createState`,
`createStateFromRaw` and `applyEdit` take the result of `compileMask` or such a
mask. See [Lists & regular expressions](https://coreui.io/input-mask/docs/guides/lists/),
[Numbers & currency](https://coreui.io/input-mask/docs/guides/numbers/) and [Dates & times](https://coreui.io/input-mask/docs/guides/dates/).
`format` reads its first argument as
text, so give the raw value of a number to `createStateFromRaw`: with a
`de-DE` number mask, `format('1.234', mask)` reads `1.234` as 1234.
`applyEdit` takes one edit:
`{ type: 'insert', text: '1' }`, `{ type: 'paste', text }`,
`{ type: 'deleteBackward' }`, `{ type: 'deleteForward' }` or
`{ type: 'select', start, end }` with an optional `direction`.

## Declarative build

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `initInputMasks` | `(root?: Document \| DocumentFragment \| Element) => InputMask[]` | - | Masks every input with `data-coreui-input-mask` under a root, and follows a changed pattern or placeholder of one masked earlier. |
| `getInputMask` | `((element: HTMLInputElement) => InputMask \| undefined)` | - | Finds the mask of a field. |

See [Data attributes](https://coreui.io/input-mask/docs/guides/data-attributes/).

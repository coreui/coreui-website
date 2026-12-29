# cInputMask

> Inputs, outputs and signals of cInputMask, the Angular directive of CoreUI Input Mask.

```html
<input cInputMask="+48 000 000 000" #phone="cInputMask" />
```

`InputMaskDirective` is a standalone directive with the selector
`input[cInputMask]`, exported as `cInputMask`. It is the `ControlValueAccessor`
of the input; another custom accessor on the same element is not supported.

## Inputs and outputs

```jsx
import { InputMaskDirective } from '@coreui/angular-input-mask'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cInputMask` | `string \| MaskKind \| InputMaskConfig \| null` | - | The pattern, a kind made by `dateMask`, `listMask`, `numberMask` or `regexpMask`, or either with options (`tokens` and `maskPlaceholder` for a pattern only). An empty value removes the mask. |
| `cInputMaskModel` | `InputMaskModel` | `'raw'` | What the form control holds: the raw value, or the text of the field. |

### Events

| Name | Description |
| --- | --- |
| `cInputMaskReject` | Fires with `{ text, state }` when the mask refuses a whole insertion: a typed character, or a paste of which nothing fits. Not for a fixed character typed where the mask shows it, a partly accepted paste, a written value or during an IME composition. |
| `cInputMaskValueChange` | Fires after an edit of the user with `{ formatted, raw, complete, selection }`. |

## Signals

Read them through a template reference, `#phone="cInputMask"`, or with
`viewChild(InputMaskDirective)`.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `complete` | `Signal<boolean>` | - | `true` when the value is finished (every slot filled, or a number within `min` and `max`); `false` while the field has no mask. |
| `formatted` | `Signal<string>` | - | What the field shows; empty while the field has no mask. |
| `raw` | `Signal<string>` | - | The value without literals (the characters in the slots, or the decimal string of a number); empty while the field has no mask. |

## Types

```ts
import type { InputMaskConfig, InputMaskModel, InputMaskReject } from '@coreui/angular-input-mask'

type InputMaskConfig = MaskOptions & { mask: string }
type InputMaskModel = 'formatted' | 'raw'
type InputMaskReject = { text: string; state: MaskState }
```

`MaskOptions` is `{ tokens?, maskPlaceholder? }` and `MaskState` is
`{ raw, formatted, selection, complete }`, both from `@coreui/input-mask`.

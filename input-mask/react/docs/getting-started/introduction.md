# React Input Mask Introduction

> The useInputMask hook adds a mask to an input you already render: no wrapper component, no extra DOM, no CSS.

CoreUI Input Mask formats what people type into an `<input>` as they type it:
phone numbers, postal codes, card numbers, dates, IDs. The `useInputMask` hook
adds behavior to an input you already render, a native one or the input of a
component, and adds no element, no class and no stylesheet of its own.

```html
import { useInputMask } from '@coreui/react-input-mask'

export const InputMaskIntroductionExample = () => {
  const { ref } = useInputMask({ mask: '+48 000 000 000' })

  return <input ref={ref} className="form-control" type="tel" aria-label="Phone number, 9 digits" />
}
```

## What it does

- Keeps two values for every field: `formatted`, what the field shows, and
  `raw`, the characters the user typed into the slots of the mask.
  `onValueChange` reports both.
- Rejects a character the pattern does not accept without moving the caret or
  changing the value, and tells the page through `onReject`.
- Leaves the field empty until the user types, so `required` works as on a
  plain input.
- Keeps its own undo and redo history.
- Causes no render of its own while the user types.
- Works with controlled inputs and with server rendering; `format()` and
  `unformat()` need no DOM.

## Packages

| Package | For |
| --- | --- |
| `@coreui/input-mask` | Vanilla JavaScript, the engine and the script-tag build |
| `@coreui/react-input-mask` | React 18 and 19 |
| `@coreui/vue-input-mask` | Vue 3.4 and later |
| `@coreui/angular-input-mask` | Angular 22 |

All four are MIT licensed. The first release covers fixed patterns, lists of
patterns, regular expressions, numbers and dates.

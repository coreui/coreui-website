# Angular Input Mask Introduction

> CoreUI Input Mask for Angular is a directive that adds a mask to an input you already have: no wrapper component, no extra DOM, no CSS.

CoreUI Input Mask formats what people type into an `<input>` as they type it:
phone numbers, postal codes, card numbers, dates, IDs. In Angular it is the
`cInputMask` directive. It goes on an input you already render, from plain HTML
or from any component library, with or without a forms directive, and adds no
element, no class and no stylesheet of its own.

```ts
import { Component } from '@angular/core'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-introduction-example',
  imports: [InputMaskDirective],
  template: `
    <input
      class="form-control"
      id="imIntroPhone"
      type="tel"
      aria-label="Phone number, 9 digits"
      cInputMask="+48 000 000 000"
    />
  `
})
export class InputMaskIntroductionExample {}
```

## What it does

- Keeps two values for every field: `formatted`, what the field shows, and
  `raw`, the characters the user typed into the slots of the mask. The form
  control holds `raw` unless you ask for `formatted`.
- Rejects a character the pattern does not accept without moving the caret or
  changing the value, and tells the page through `cInputMaskReject`.
- Leaves the field empty until the user types, so `Validators.required` works
  as on a plain input.
- Keeps its own undo and redo history.
- Works with Reactive Forms, `ngModel` and Signal Forms, with zone.js and with
  zoneless change detection.
- Renders on the server: there it attaches nothing and writes the value
  formatted.

## Packages

| Package | For |
| --- | --- |
| `@coreui/input-mask` | Vanilla JavaScript, the engine and the script-tag build |
| `@coreui/react-input-mask` | React 18 and 19 |
| `@coreui/vue-input-mask` | Vue 3.4 and later |
| `@coreui/angular-input-mask` | Angular 22 |

All four are MIT licensed. The first release covers fixed patterns, lists of
patterns, regular expressions, numbers and dates.

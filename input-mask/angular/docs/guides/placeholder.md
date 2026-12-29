# Angular Input Mask Placeholder

> Show the rest of the mask while the user types.

Off by default. With `maskPlaceholder`, the rest of the mask stays visible
while the user types:

```ts
import { Component } from '@angular/core'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-placeholder-example',
  imports: [InputMaskDirective],
  template: `
    <input
      class="form-control mb-2"
      id="imPlaceholderUnderscore"
      aria-label="Date of birth, DD/MM/YYYY"
      [cInputMask]="{ mask: '00/00/0000', maskPlaceholder: '_' }"
    />
    <input
      class="form-control"
      id="imPlaceholderLetters"
      aria-label="Start date, DD/MM/YYYY"
      [cInputMask]="{ mask: '00/00/0000', maskPlaceholder: 'dd/mm/yyyy' }"
    />
  `
})
export class InputMaskPlaceholderExample {}
```

After `123` the first field shows `12/3_/____` and the second `12/3m/yyyy`.

- The field stays empty until the first character, so `Validators.required`
  keeps working. Use the native `placeholder` attribute for the empty field.
- A prefix typed by hand, such as `+48 `, stands without the guide until the
  first character that is not fixed.
- A placeholder of one character fills every slot; a longer one needs one
  character for every character of the pattern, a `\` escape not counted.
- A placeholder character must not be one the mask accepts (`0` for digits).
- A partly filled field holds the guide in its value. With the default
  `cInputMaskModel="raw"` the control holds only the typed characters, `123`;
  with `"formatted"` it holds `12/3_/____`. Check `complete()` before you use it
  (see [Validation](https://coreui.io/input-mask/angular/docs/guides/forms/#validation)).

## Screen readers

With the guide, VoiceOver reads every key differently from a plain field:
Safari reads the whole value with the guide after each key; Chromium reads
"selection replaced" plus the character, and after Backspace names the guide
character that came back. Leave it off where that matters. See
[Accessibility](https://coreui.io/input-mask/angular/docs/guides/accessibility/).

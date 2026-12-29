# Angular Input Mask Editing

> What typing, deleting, pasting and undo do in a masked field.

- **Typing.** A character the pattern does not accept changes nothing: not the
  value, not the caret, not a selected range. An edit never changes a character
  it did not target, so typing into a full field does not push characters out.
- **Typed separators and prefixes.** The user may type the fixed characters as
  well: `12/31/2026` and `+48 123 456 789` typed by hand give what they give
  pasted. Typed ones stay in the field, also after blur, and do not change
  `raw`. Digits that turn out not to be the prefix are data: `+41` typed into
  `+48 000 000 000` gives `+48 41`. So is a text that starts with a digit:
  `481234567` gives `+48 481 234 567`.
- **Deleting.** Fixed characters cannot be deleted on their own: Backspace
  right after one removes the character before it, Delete right before one
  removes the character after it. Those the user typed at the end of the value
  can: Backspace removes the last one, and a removal further left takes the
  typed ones after it too.
- **Paste.** Pasted text may be formatted, unformatted or carry noise:
  `+48 123 456 789`, `48123456789` and `tel: 123-456-789` give the same value.
  The digits of a prefix are left out only when the whole prefix is there:
  `812 345 678` keeps all nine digits.
  Of text longer than the free slots, the part that fits is kept; the
  characters after the caret are never pushed out.
- **Undo and redo** are the library's own, 100 steps, with Ctrl+Z and
  Ctrl+Shift+Z (Cmd on Apple platforms) and, outside Apple platforms, Ctrl+Y. A script that writes `value` breaks the
  browser's history, which is why the library keeps one.
- **Events.** Typing sends the browser's own `input` and `change` events. Undo
  and redo send an `input` event from the library, and so does `change` on
  blur when the browser would not send one.
- **The form control** gets one value for every accepted edit, undo and redo
  included. A refused character sends it nothing.

## Rejected input

`cInputMaskReject` fires with `{ text, state }` when the mask refuses a whole
insertion, such as a typed character or a pasted text of which nothing fits. It
does not fire for a fixed character typed where the mask shows it, for a paste
of which a part was accepted, for a value read as a whole, such as autofill, or
while an IME composition is open. A rejected character is silent for VoiceOver
in Chromium, so this is where the page can tell the user:

```ts
import { Component, signal } from '@angular/core'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-reject-example',
  imports: [InputMaskDirective],
  template: `
    <input
      class="form-control mb-2"
      id="imReject"
      aria-label="Code, 6 digits"
      aria-describedby="imRejectStatus"
      cInputMask="000-000"
      (cInputMaskReject)="reject()"
      (cInputMaskValueChange)="status.set('')"
    />
    <div id="imRejectStatus" role="status">{{ status() }}</div>
  `
})
export class InputMaskRejectExample {
  readonly status = signal('')

  reject() {
    this.status.set('Digits only')
  }
}
```

`text` is the refused text: do not read it out for a password field.

## Composition

While an IME composition is open the mask does not touch the field. When the
composition ends it reads what was committed and formats it, and the form
control gets one value.

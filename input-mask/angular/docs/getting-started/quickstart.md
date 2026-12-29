# Angular Input Mask Quickstart

> Mask a phone field in Angular, read its raw value and react to edits.

## 1. An input

Any `<input>` of type `text`, `tel`, `search`, `url` or `password`. The
directive goes on the input itself, next to `cFormControl` of
`@coreui/angular` or any other directive that styles it:

```html
<input cFormControl type="tel" />
```

## 2. A mask

```ts
import { Component } from '@angular/core'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  imports: [InputMaskDirective],
  template: `<input cFormControl type="tel" cInputMask="+48 000 000 000" />`
})
export class PhoneField {}
```

`0` is a digit; every other character of the pattern is fixed. See
[Patterns & tokens](https://coreui.io/input-mask/angular/docs/guides/patterns/).

## 3. The values

The directive is exported as `cInputMask`, and its values are signals:

```html
<input type="tel" cInputMask="+48 000 000 000" #phone="cInputMask" />
```

```ts
phone.formatted() // '+48 123 456 789'
phone.raw()       // '123456789'
phone.complete()  // true
```

`cInputMaskValueChange` fires once for every accepted edit, with
`{ formatted, raw, complete, selection }`:

```ts
import { Component, signal } from '@angular/core'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-quickstart-example',
  imports: [InputMaskDirective],
  template: `
    <input
      class="form-control mb-2"
      id="imQuickPhone"
      type="tel"
      aria-label="Phone number, 9 digits"
      cInputMask="+48 000 000 000"
      (cInputMaskValueChange)="raw.set($event.raw)"
    />
    <div>
      Raw: <output id="imQuickRaw">{{ raw() }}</output>
    </div>
  `
})
export class InputMaskQuickstartExample {
  readonly raw = signal('')
}
```

With a form control, the control holds the raw value. See
[Forms](https://coreui.io/input-mask/angular/docs/guides/forms/).

## 4. Remove it

An empty `cInputMask`, `''` or `null`, removes the mask. The field keeps its
value and becomes a plain input again; a form control then gets the text of the
field. When the view of the directive is destroyed, the mask is destroyed with
it.

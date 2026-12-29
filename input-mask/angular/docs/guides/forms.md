# Angular Input Mask Forms

> Use a masked input with Reactive Forms, ngModel and Signal Forms, and check that it is complete.

The directive is the `ControlValueAccessor` of the input, so Reactive Forms,
`ngModel` and Signal Forms write to the mask and read from it, not from the
field. By default the control holds the raw value:

```ts
import { JsonPipe } from '@angular/common'
import { Component, signal, viewChild } from '@angular/core'
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-forms-example',
  imports: [InputMaskDirective, JsonPipe, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="send()">
      <label class="form-label" for="imFormPhone">Phone</label>
      <input
        class="form-control mb-2"
        id="imFormPhone"
        type="tel"
        required
        aria-describedby="imFormResult"
        cInputMask="+48 000 000 000"
        formControlName="phone"
      />
      <button class="btn btn-primary me-2" type="submit">Send</button>
      <button class="btn btn-secondary" type="button" (click)="reset()">Reset</button>
      <dl class="row mt-3 mb-0">
        <dt class="col-sm-3">value</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imFormValue">{{
            form.controls.phone.value | json
          }}</span>
        </dd>
        <dt class="col-sm-3">complete</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imFormComplete">{{ mask().complete() }}</span>
        </dd>
        <dt class="col-sm-3">valid</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imFormValid">{{ form.controls.phone.valid }}</span>
        </dd>
        <dt class="col-sm-3">errors</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imFormErrors">{{
            form.controls.phone.errors | json
          }}</span>
        </dd>
      </dl>
      <output class="d-block mt-2" id="imFormResult">{{ result() }}</output>
    </form>
  `
})
export class InputMaskFormsExample {
  readonly form = new FormGroup({
    phone: new FormControl('', {
      nonNullable: true,
      validators: Validators.required
    })
  })
  readonly mask = viewChild.required(InputMaskDirective)
  readonly result = signal('')

  send() {
    const mask = this.mask()

    this.result.set(mask.complete() ? `Sent ${mask.raw()}` : 'Fill in the whole number')
  }

  reset() {
    this.form.reset()
    this.result.set('')
  }
}
```

## What the control holds

With `cInputMaskModel="raw"`, the default, the control holds the characters
the user typed into the slots of the mask: for `+48 000 000 000` nine digits,
without the prefix and the spaces. A value written to the control is read the
same way, so a stored `+48 123 456 789` would be read as the digits
`481234567`: for stored formatted values use `"formatted"`.

With `cInputMaskModel="formatted"` the control holds the text of the field,
`+48 123 456 789`, and a written value may be formatted text or bare
characters. When the fixed characters of a mask are characters its slots
accept (`0400`), a partial formatted value such as `142` is read as bare
characters.

```html
<input type="tel" cInputMask="+48 000 000 000" cInputMaskModel="formatted" [formControl]="phone" />
```

## ngModel

```ts
import { Component, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  imports: [FormsModule, InputMaskDirective],
  template: `<input type="tel" cInputMask="+48 000 000 000" [(ngModel)]="phone" />`
})
export class PhoneField {
  readonly phone = signal('')
}
```

## Signal Forms

`[formField]` uses the directive as its accessor:

```ts
import { Component, signal } from '@angular/core'
import { FormField, form } from '@angular/forms/signals'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  imports: [FormField, InputMaskDirective],
  template: `<input type="tel" cInputMask="+48 000 000 000" [formField]="fields.phone" />`
})
export class PhoneField {
  readonly data = signal({ phone: '' })
  readonly fields = form(this.data)
}
```

Angular puts the `maxLength` and `minLength` rules of a schema on the field as
native properties, where they count the displayed text. With the raw model,
write the length rule with `validate`, or the browser stops the typing at that
many characters of the formatted text: `maxLength(path.phone, 9)` ends the
field at `+48 123 4`.

## Reset

`reset()` of the control or of the form writes its value as any other write
does, and the undo history is cleared. A native reset button leaves the field
and the control as Angular leaves them for a plain input.

## Values written by your code

A value the control writes is shown formatted and the form stays pristine,
also with `ngModel`. `null` and `undefined` give an empty field, a number its
digits.

The control keeps what was written, also when it does not fit the mask, until
the user edits the field or the mask changes. Changing the mask of a field that
holds a value sends the control the new value, the way an edit does: the
control becomes dirty, and with `updateOn: 'blur'` the value waits for the
blur.

On an input with no forms directive, a value bound with `[value]` is shown
formatted, also when the binding changes.

## Validation

The directive sets no validity of its own. `complete()` and `raw()` of the
directive describe what the field shows: check `complete()` and send `raw()`,
as the example does on submit. The control can hold a value your code wrote
that the field does not show, until the first edit (see
[Values written by your code](#values-written-by-your-code)), and with
`updateOn: 'blur'` it follows the field only on blur. `valid` and `errors` in
the example come from the required rule alone. A prefix typed by hand and
nothing after it, `+48 `, leaves a control that holds the raw value empty; with
`cInputMaskModel="formatted"` it is a value for the required rule.

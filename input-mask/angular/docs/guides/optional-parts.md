# Angular Input Mask Optional Parts & Phone Numbers

> Parts a user may leave out, values of any length and phone numbers of several countries, in Angular.

A pattern has no syntax for a part that may be missing. List the lengths
instead: [`listMask`](https://coreui.io/input-mask/angular/docs/guides/lists/) shows the first pattern that holds what was
typed, so a longer one takes over when the value outgrows the shorter.

Keep the list in a field of the component, as in the examples; see
[Lists & regular expressions](https://coreui.io/input-mask/angular/docs/guides/lists/).

## An optional part

```ts
import { Component } from '@angular/core'
import { listMask } from '@coreui/input-mask'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-optional-parts-zip-example',
  imports: [InputMaskDirective],
  template: `<input class="form-control" inputmode="numeric" autocomplete="postal-code" aria-label="ZIP code, 5 or 9 digits" [cInputMask]="zip" />`
})
export class InputMaskOptionalPartsZipExample {
  readonly zip = listMask(['00000', '00000-0000'])
}
```

- `complete` is `true` with five digits and with nine, and `false` between them.
- The sixth digit brings the `-`, and Backspace over that digit takes it away
  again. A `-` typed by hand after five digits waits for the rest, so `12345-` is
  not complete.
- Put the shorter pattern first, and the optional part at the end. The pattern is
  chosen from the whole value, so with `['00/00', '00-00/00']` a fifth digit turns
  `12/34` into `12-34/5`.

## A value of any length

Make the list with a loop. An IBAN has from 15 to 34 characters, shown in groups
of four:

```js
const patterns = Array.from({ length: 20 }, (_, index) =>
  '*'.repeat(index + 15).match(/.{1,4}/g).join(' ')
)
const iban = listMask(patterns, {
  tokens: {
    '*': { test: /[A-Z\d]/, transform: character => character.toUpperCase() }
  }
})
```

It is `complete` from 15 characters on, and not while a space typed after the
last group waits for the next one. Every place takes a letter or a digit, so the
user can correct any of them. The mask knows neither the length and layout of an
IBAN in each country nor its check digits, so validate the whole raw value on
submit.

## Phone numbers of several countries

For one country use one pattern, `+48 000 000 000`, and ask for the number without
the code: `48512345678` typed there shows `+48 485 123 456`, because digits typed
without the `+` are the number.

For several countries, literals cannot tell them apart, so the digits of the
country code are tokens: `P` takes only a `4` and `L` only an `8`, and `+PL` holds
the numbers that begin with 48.

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { listMask } from '@coreui/input-mask'
import { InputMaskDirective } from '@coreui/angular-input-mask'

const tokens = {
  P: /4/,
  L: /8/,
  F: /3/,
  U: /1/
}
const phones = listMask([
  '+PL 000 000 000',
  '+FF 0 00 00 00 00',
  '+U (000) 000-0000',
  `+${'0'.repeat(30)}`
], { tokens })

@Component({
  selector: 'docs-input-mask-optional-parts-phone-example',
  imports: [InputMaskDirective, ReactiveFormsModule],
  template: `<label class="form-label" for="imCountryPhone">Phone number with the country code</label>
    <input class="form-control" id="imCountryPhone" type="tel" autocomplete="tel" aria-describedby="imCountryPhoneResult" #mask="cInputMask" [cInputMask]="phones" [formControl]="control" />
    <output class="form-text d-block" id="imCountryPhoneResult">{{ mask.complete() ? 'Complete: +' + control.value : '' }}</output>`
})
export class InputMaskOptionalPartsPhoneExample {
  readonly phones = phones
  readonly control = new FormControl('', { nonNullable: true })
}
```

| Typed or pasted | Field | `complete` |
| --- | --- | --- |
| `48123456789`, `+48 123 456 789` | `+48 123 456 789` | `true` |
| `33123456789` | `+33 1 23 45 67 89` | `true` |
| `+49 151 23456789` | `+4915123456789` | `false` |
| `512345678`, no country code | `+512345678` | `false` |

- **The last pattern** takes the numbers of every other country, without groups.
  Without it such a number is bent to a listed country: `4915123456789` typed
  shows `+48 9`, and pasted it shows `+1 (512) 345-6789`, which is even complete.
  The pattern has 30 places, more than a phone number has digits, so `complete`
  stays `false`, and you check that number yourself.
- **A digit too many** goes to the last pattern too: `481234567890` shows
  `+481234567890` and is not complete.
- **The country code** has to be typed, so ask for it in the label. A number
  without it can even be complete, as one of another country: `131 2555 0123`
  shows `+1 (312) 555-0123`.
- **Other ways to write the code** are not understood. `0048` is not read as
  `+48`, and the `(0)` of `+33 (0)1 23 45 67 89` is read as a digit of the number.
- **An extension** belongs in a field of its own. Here its digits join the number:
  `+48 123 456 789 ext. 12` shows `+4812345678912`, which is not complete.
- **The control** has the digits without the `+`: send `+` and its value.

The mask does not know which numbers exist. To check them, or to group the
numbers of every country, use a library with the numbering plans, such as
libphonenumber-js.

# Angular Input Mask Dates & Times

> Dates and 24-hour times in Angular, typed in the order you choose and kept as ISO strings.

`dateMask` from `@coreui/input-mask` makes a mask for a date, a time or both, in numbers. The
day, the month and the year each keep their own digits, so correcting one does
not move the others. The raw value is an ISO string: `16/05/2019` is
`2019-05-16`.

Give it to `cInputMask` as it is, and keep it in a field of the component, as in
the examples: `cInputMask` is compared by identity, and a changed mask clears
the undo history.

## A date

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { dateMask } from '@coreui/input-mask'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-dates-birthday-example',
  imports: [InputMaskDirective, ReactiveFormsModule],
  template: `<label class="form-label" for="imBirthday">Date of birth, DD/MM/YYYY</label>
    <input class="form-control" id="imBirthday" inputmode="decimal" autocomplete="bday" aria-describedby="imBirthdayResult" #mask="cInputMask" [cInputMask]="birthday" [formControl]="control" />
    <output class="form-text d-block" id="imBirthdayResult">
      @if (mask.complete()) {
        Control value {{ control.value }}
      } @else if (control.value.length === 10) {
        This date does not exist or is before 1900
      }
    </output>`
})
export class InputMaskDatesBirthdayExample {
  readonly birthday = dateMask({ format: 'dd/MM/yyyy', min: '1900-01-01' })
  readonly control = new FormControl('', { nonNullable: true })
}
```

- **Separators.** The field puts them between the digits, and the user can type
  them too: `/`, `.`, `-`, `:`, `,` or a space ends the day or the month, and a
  single digit then gets a zero in front, so `1/2/2026` becomes `01/02/2026`.
  Nothing else adds or changes a digit: `4` stays `4`.
- **Dates that do not exist** stay as typed. `31/02/2026` is not `complete`, and
  neither is a date outside `min` and `max`. The mask refuses a digit only when
  there is no room for it, so the user can correct the day and the month in any
  order.
- **Backspace** removes one digit and moves nothing between the day, the month
  and the year: after the day of `16/05/2019` it gives `1/05/2019`.
- **Text pasted** into an empty field or over the whole value is read in the
  order of the field, with any of the separators and with or without the zeros,
  or as an ISO date: `2026-12-31` becomes `31/12/2026`. The order is never
  guessed: `12/31/2026` stays as it is and is not `complete`. Pasted into a part
  of the value, the text goes in as if typed. A text that does not fit whole, such
  as one with the name of a month or a time the format does not have, is refused,
  and `cInputMaskReject` emits.

## The raw value

With the raw model, the default, the control holds the raw value, and a value
you write to the control is read as one: `control.setValue('2019-05-16')` shows
`16/05/2019`.

| `format` | Text | Raw value |
| --- | --- | --- |
| `dd/MM/yyyy` | `16/05/2019` | `2019-05-16` |
| `MM/yyyy` | `05/2019` | `2019-05` |
| `HH:mm` | `09:30` | `09:30` |
| `dd/MM/yyyy HH:mm` | `16/05/2019 09:30` | `2019-05-16T09:30` |

- A complete raw value has the units in ISO order, whatever the order of the
  format. For the four formats above it is what the native `date`, `month`, `time`
  and `datetime-local` inputs hold. Two of them compare as strings.
- `new Date('2019-05-16')` is midnight in UTC, which is still the 15th in
  America. Build a local date from the parts, or send the string as it is.
- An unfinished value keeps its gaps: `16/05` is `-05-16`. Use the raw value
  when it is `complete`.
- To tell a date that does not exist or is out of range from one that is not
  finished, look at the length: only a field with every digit in place gives
  ten characters for a date and five for `HH:mm`. The example above does that.
- With `cInputMaskModel="formatted"` a value you write is read the way a paste
  is read, so it can be an ISO date: the field shows `16/05/2019`, and the
  control keeps `2019-05-16` until the user edits the field. From then on it
  holds the text.

## A time

```ts
import { Component } from '@angular/core'
import { dateMask } from '@coreui/input-mask'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-dates-time-example',
  imports: [InputMaskDirective],
  template: `<label class="form-label" for="imTime">Arrival, 08:00 to 17:30</label>
    <input class="form-control" id="imTime" inputmode="decimal" [cInputMask]="arrival" />`
})
export class InputMaskDatesTimeExample {
  readonly arrival = dateMask({ format: 'HH:mm', min: '08:00', max: '17:30' })
}
```

Times are written on the 24-hour clock. `9:30` becomes `09:30`, and `0:30` is
half past midnight. `min` cannot be later than `max`, so opening hours past
midnight need a check of your own.

## Options

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `format` | `string` | - | The order and the separators of the field: `yyyy`, `MM`, `dd`, `HH`, `mm` and `ss`, each at most once, with a separator between any two. `\` makes the next letter a part of the separator. |
| `max` | `string` | - | The latest complete value, written like a complete raw value of the format: `'2026-12-31'`, `'18:00'`. |
| `min` | `string` | - | The earliest complete value, written like `max`. |

- `format` takes `yyyy`, `MM`, `dd`, `HH`, `mm` and `ss` in any order, with a
  separator between any two. A letter inside a separator needs a `\`:
  `'dd \\d\\e MM'` in a JavaScript string shows `16 de 05`. Any other letter throws a
  `TypeError`, so `DD/MM/YYYY` of another library does not pass for a format.
- Text after the last token, as in `dd.MM.yyyy.`, appears when the last part has
  all its digits.
- The format is not taken from the locale. Choose it, and say it in the label:
  nothing in `03/04/2026` tells the day from the month.
- `min` and `max` count in, and are written like a complete raw value of the
  format, whatever its order: `'2026-12-31'` for `dd/MM/yyyy`, `'18:00'` for
  `HH:mm`. Anything else throws a `TypeError`.

## Keyboards

The mask sets no `inputmode`. `decimal`, as in the examples, asks a phone for
digits with a `.` or a `,`, and the field takes either for its separator:
`1.2.2026` becomes `01/02/2026`. With `numeric` the keyboard of an iPhone has
digits only: `01022026` works, because the field adds the separators, but a date
or a time without the zeros cannot be typed, and `930` reads as `93:0`.

## Not supported

A year of two digits, a 12-hour clock, names of months, a guide (`maskPlaceholder`), changing the
day with the arrow keys, a `Date` value, and a calendar to pick from. Use a
[pattern](https://coreui.io/input-mask/angular/docs/guides/patterns/) for something that only looks like a date, such as
the expiry date of a card.

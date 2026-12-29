# Angular Input Mask

> Add an input mask to Angular form fields. Format phone numbers, dates, card numbers and prices as the user types, and read the raw value.

An input mask formats the value while the user types and gives you the raw value without the formatting. CoreUI Input Mask is a separate, free package. Its `cInputMask` directive works on an `<input>` of type `text`, `tel`, `search`, `url` or `password`, with `cFormControl` for the CoreUI styles, and with Reactive, template-driven and Signal Forms.

## Installation

```bash
npm install @coreui/angular-input-mask @coreui/input-mask
```

The package needs Angular 22.

## Usage

Add `InputMaskDirective` to the component's `imports` and pass a pattern to `cInputMask`. In a pattern, `0` is a digit and every other character here stays as written. Export the directive as `cInputMask` to read `formatted()`, the text in the field, `raw()`, the value without the fixed characters, and `complete()`, which is `true` once the whole pattern is filled.

## Examples

### Credit card

### Date

`dateMask` checks that the date exists and fits between `min` and `max`. The raw value is an ISO string, such as `2019-05-16`, and the form control holds it too. The field keeps an impossible date as typed, so the user can correct any part of it. That date is never `complete`, and the example shows a message instead of the raw value.

### Price

`numberMask` groups the thousands and adds the currency symbol. The raw value is a plain number in text, such as `1234.5`.

## Full documentation

The [Input Mask documentation for Angular](https://coreui.io/input-mask/angular/docs/) covers every option, including:

- [patterns and your own tokens](https://coreui.io/input-mask/angular/docs/guides/patterns/)
- [dates and times](https://coreui.io/input-mask/angular/docs/guides/dates/), [numbers and currencies](https://coreui.io/input-mask/angular/docs/guides/numbers/) and [lists of patterns](https://coreui.io/input-mask/angular/docs/guides/lists/)
- [forms and validation](https://coreui.io/input-mask/angular/docs/guides/forms/)
- [accessibility](https://coreui.io/input-mask/angular/docs/guides/accessibility/)
- [the `cInputMask` directive](https://coreui.io/input-mask/angular/docs/api/input-mask-directive/)

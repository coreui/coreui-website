# Bootstrap 6 Input Mask

> Add an input mask to Bootstrap form fields. Format phone numbers, dates, card numbers and prices as the user types, and read the raw value.

An input mask formats the value while the user types and gives you the raw value without the formatting. CoreUI Input Mask is a separate, free package. It adds a mask to an `<input>` you already have, such as a `.form-control`, and changes none of its markup.

## Installation

Load the script from a CDN. Dates and numbers come in files of their own, so add them only when you use `dateMask` or `numberMask`.

```html
<script src="https://cdn.jsdelivr.net/npm/@coreui/input-mask@0.1.0/dist/coreui-input-mask.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@coreui/input-mask@0.1.0/dist/coreui-input-mask-date.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@coreui/input-mask@0.1.0/dist/coreui-input-mask-number.min.js"></script>
```

With a bundler, install the package from npm and import the functions you need:

```sh
npm install @coreui/input-mask
```

```js
import { createMask, dateMask, numberMask } from '@coreui/input-mask'
```

The examples on this page use the scripts from the CDN, which add the globals `CoreUIInputMask`, `CoreUIInputMaskDate` and `CoreUIInputMaskNumber`. With the npm package, call the imported functions directly, and call `initInputMasks()` once if you use the data attribute.

## Usage

### Via data attributes

Put the pattern in `data-coreui-input-mask`. The script adds the mask once the page has loaded.

```html
<input type="tel" class="form-control" data-coreui-input-mask="+1 (000) 000-0000" aria-label="Phone number, 10 digits">
```

### Via JavaScript

Call `createMask` with the field and a pattern. In a pattern, `0` is a digit and every other character here stays as written. `onValueChange` receives the text in the field as `formatted`, the value without the fixed characters as `raw`, and `complete`, which is `true` once the whole pattern is filled.

```html
<label for="input-mask-phone" class="form-label">Phone number, 10 digits</label>
<input type="tel" class="form-control" id="input-mask-phone" autocomplete="tel">
<div class="mt-2">Raw value: <span id="input-mask-phone-result"></span></div>
```

```js
const phone = document.getElementById('input-mask-phone')
const phoneResult = document.getElementById('input-mask-phone-result')

CoreUIInputMask.createMask(phone, {
  mask: '+1 (000) 000-0000',
  onValueChange(state) {
    phoneResult.textContent = state.raw
  }
})
```

## Examples

### Credit card

```html
<label for="input-mask-credit-card" class="form-label">Card number, 16 digits</label>
<input type="text" class="form-control" id="input-mask-credit-card" inputmode="numeric" autocomplete="cc-number">
```

```js
const creditCard = document.getElementById('input-mask-credit-card')

CoreUIInputMask.createMask(creditCard, { mask: '0000 0000 0000 0000' })
```

### Date

`dateMask` checks that the date exists and fits between `min` and `max`. The raw value is an ISO string, such as `2019-05-16`. The field keeps an impossible date as typed, so the user can correct any part of it. That date is never `complete`, and the example shows a message instead of the raw value.

```html
<label for="input-mask-date" class="form-label">Date of birth, MM/DD/YYYY</label>
<input type="text" class="form-control" id="input-mask-date" inputmode="decimal" autocomplete="bday" aria-describedby="input-mask-date-result">
<output class="d-block mt-2" id="input-mask-date-result"></output>
```

```js
const birthday = document.getElementById('input-mask-date')
const birthdayResult = document.getElementById('input-mask-date-result')

CoreUIInputMask.createMask(birthday, {
  mask: CoreUIInputMaskDate.dateMask({ format: 'MM/dd/yyyy', min: '1900-01-01' }),
  onValueChange({ complete, raw }) {
    if (complete) {
      birthdayResult.textContent = `Raw value: ${raw}`
    } else {
      birthdayResult.textContent = raw.length === 10 ? 'This date does not exist or is before 1900' : ''
    }
  }
})
```

### Price

`numberMask` groups the thousands and adds the currency symbol. The raw value is a plain number in text, such as `1234.5`.

```html
<label for="input-mask-price" class="form-label">Price in US dollars</label>
<input type="text" class="form-control" id="input-mask-price" inputmode="decimal">
<div class="mt-2">Raw value: <span id="input-mask-price-result"></span></div>
```

```js
const price = document.getElementById('input-mask-price')
const priceResult = document.getElementById('input-mask-price-result')

CoreUIInputMask.createMask(price, {
  mask: CoreUIInputMaskNumber.numberMask({ currency: 'USD', min: 0 }),
  onValueChange(state) {
    priceResult.textContent = state.raw
  }
})
```

## Full documentation

The [Input Mask documentation](https://coreui.io/input-mask/docs/) covers every option, including:

- [patterns and your own tokens](https://coreui.io/input-mask/docs/guides/patterns/)
- [dates and times](https://coreui.io/input-mask/docs/guides/dates/), [numbers and currencies](https://coreui.io/input-mask/docs/guides/numbers/) and [lists of patterns](https://coreui.io/input-mask/docs/guides/lists/)
- [data attributes](https://coreui.io/input-mask/docs/guides/data-attributes/)
- [accessibility](https://coreui.io/input-mask/docs/guides/accessibility/)
- [the `createMask` API](https://coreui.io/input-mask/docs/api/create-mask/)

# Vue Input Mask

> Add an input mask to Vue form fields. Format phone numbers, dates, card numbers and prices as the user types, and read the raw value.

An input mask formats the value while the user types and gives you the raw value without the formatting. CoreUI Input Mask is a separate, free package. Its `useInputMask` composable adds a mask to `<CFormInput>`, and the `v-input-mask` directive adds one to a plain `<input>`.

## Installation

```bash tab={"label":"Npm"}
npm install @coreui/vue-input-mask @coreui/input-mask
```

```bash tab={"label":"Yarn"}
yarn add @coreui/vue-input-mask @coreui/input-mask
```

## Usage

Put a template ref on the field and pass it to `useInputMask` with a pattern. In a pattern, `0` is a digit and every other character here stays as written. `onValueChange` receives the text in the field as `formatted`, the value without the fixed characters as `raw`, and `complete`, which is `true` once the whole pattern is filled.

```html
<script setup>
import { ref } from 'vue'
import { CFormInput } from '@coreui/vue'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref()
const raw = ref('')

useInputMask(field, {
  mask: '+1 (000) 000-0000',
  onValueChange: (state) => {
    raw.value = state.raw
  },
})
</script>

<template>
  <CFormInput
    id="inputMaskPhone"
    ref="field"
    type="tel"
    label="Phone number, 10 digits"
    autocomplete="tel"
  />
  <div class="mt-2">Raw value: {{ raw }}</div>
</template>
```

`useInputMask` finds the field through the `inputRef` that `<CFormInput>` exposes since version 5.24.0. In an older version, wrap `<CFormInput>` in an element and put the template ref on that element.

On a plain `<input>` the directive is enough:

```vue
<script setup>
import { vInputMask } from '@coreui/vue-input-mask'
</script>

<template>
  <input v-input-mask="'+1 (000) 000-0000'" class="form-control" type="tel" aria-label="Phone number, 10 digits">
</template>
```

## Examples

### Credit card

```html
<script setup>
import { ref } from 'vue'
import { CFormInput } from '@coreui/vue'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref()

useInputMask(field, { mask: '0000 0000 0000 0000' })
</script>

<template>
  <CFormInput
    id="inputMaskCreditCard"
    ref="field"
    type="text"
    label="Card number, 16 digits"
    inputmode="numeric"
    autocomplete="cc-number"
  />
</template>
```

### Date

`dateMask` checks that the date exists and fits between `min` and `max`. The raw value is an ISO string, such as `2019-05-16`. The field keeps an impossible date as typed, so the user can correct any part of it. That date is never `complete`, and the example shows a message instead of the raw value. Make the mask once, in `<script setup>`, not in the template.

```html
<script setup>
import { ref } from 'vue'
import { CFormInput } from '@coreui/vue'
import { dateMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref()
const result = ref('')

useInputMask(field, {
  mask: dateMask({ format: 'MM/dd/yyyy', min: '1900-01-01' }),
  onValueChange: ({ complete, raw }) => {
    if (complete) {
      result.value = `Raw value: ${raw}`
    } else {
      result.value = raw.length === 10 ? 'This date does not exist or is before 1900' : ''
    }
  },
})
</script>

<template>
  <CFormInput
    id="inputMaskDate"
    ref="field"
    type="text"
    label="Date of birth, MM/DD/YYYY"
    inputmode="decimal"
    autocomplete="bday"
    aria-describedby="inputMaskDateResult"
  />
  <output id="inputMaskDateResult" class="d-block mt-2">{{ result }}</output>
</template>
```

### Price

`numberMask` groups the thousands and adds the currency symbol. The raw value is a plain number in text, such as `1234.5`.

```html
<script setup>
import { ref } from 'vue'
import { CFormInput } from '@coreui/vue'
import { numberMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref()
const raw = ref('')

useInputMask(field, {
  mask: numberMask({ currency: 'USD', min: 0 }),
  onValueChange: (state) => {
    raw.value = state.raw
  },
})
</script>

<template>
  <CFormInput
    id="inputMaskPrice"
    ref="field"
    type="text"
    label="Price in US dollars"
    inputmode="decimal"
  />
  <div class="mt-2">Raw value: {{ raw }}</div>
</template>
```

## Full documentation

The [Input Mask documentation for Vue](https://coreui.io/input-mask/vue/docs/) covers every option, including:

- [patterns and your own tokens](https://coreui.io/input-mask/vue/docs/guides/patterns/)
- [dates and times](https://coreui.io/input-mask/vue/docs/guides/dates/), [numbers and currencies](https://coreui.io/input-mask/vue/docs/guides/numbers/) and [lists of patterns](https://coreui.io/input-mask/vue/docs/guides/lists/)
- [controlled fields and forms](https://coreui.io/input-mask/vue/docs/guides/forms/)
- [accessibility](https://coreui.io/input-mask/vue/docs/guides/accessibility/)
- [the `useInputMask` API](https://coreui.io/input-mask/vue/docs/api/use-input-mask/) and [the `v-input-mask` directive](https://coreui.io/input-mask/vue/docs/api/v-input-mask/)

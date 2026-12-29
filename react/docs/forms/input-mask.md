# React Input Mask

> Add an input mask to React form fields. Format phone numbers, dates, card numbers and prices as the user types, and read the raw value.

An input mask formats the value while the user types and gives you the raw value without the formatting. CoreUI Input Mask is a separate, free package. Its `useInputMask` hook adds a mask to `<CFormInput>` or to a plain `<input>`.

## Installation

```bash tab={"label":"Npm"}
npm install @coreui/react-input-mask @coreui/input-mask
```

```bash tab={"label":"Yarn"}
yarn add @coreui/react-input-mask @coreui/input-mask
```

## Usage

Pass a pattern to `useInputMask` and give the returned `ref` to the field. In a pattern, `0` is a digit and every other character here stays as written. `onValueChange` receives the text in the field as `formatted`, the value without the fixed characters as `raw`, and `complete`, which is `true` once the whole pattern is filled.

```html
import React, { useState } from 'react'
import { CFormInput } from '@coreui/react'
import { useInputMask } from '@coreui/react-input-mask'

export const InputMaskExample = () => {
  const [raw, setRaw] = useState('')
  const { ref } = useInputMask({
    mask: '+1 (000) 000-0000',
    onValueChange: (state) => setRaw(state.raw),
  })

  return (
    <>
      <CFormInput
        ref={ref}
        type="tel"
        id="inputMaskPhone"
        label="Phone number, 10 digits"
        autoComplete="tel"
      />
      <div className="mt-2">Raw value: {raw}</div>
    </>
  )
}
```

## Examples

### Credit card

```html
import React from 'react'
import { CFormInput } from '@coreui/react'
import { useInputMask } from '@coreui/react-input-mask'

export const InputMaskCreditCardExample = () => {
  const { ref } = useInputMask({ mask: '0000 0000 0000 0000' })

  return (
    <CFormInput
      ref={ref}
      type="text"
      id="inputMaskCreditCard"
      label="Card number, 16 digits"
      inputMode="numeric"
      autoComplete="cc-number"
    />
  )
}
```

### Date

`dateMask` checks that the date exists and fits between `min` and `max`. The raw value is an ISO string, such as `2019-05-16`. The field keeps an impossible date as typed, so the user can correct any part of it. That date is never `complete`, and the example shows a message instead of the raw value. Make the mask once, outside the component.

```html
import React, { useState } from 'react'
import { CFormInput } from '@coreui/react'
import { dateMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'

const birthday = dateMask({ format: 'MM/dd/yyyy', min: '1900-01-01' })

export const InputMaskDateExample = () => {
  const [result, setResult] = useState('')
  const { ref } = useInputMask({
    mask: birthday,
    onValueChange: ({ complete, raw }) => {
      if (complete) {
        setResult(`Raw value: ${raw}`)
      } else {
        setResult(raw.length === 10 ? 'This date does not exist or is before 1900' : '')
      }
    },
  })

  return (
    <>
      <CFormInput
        ref={ref}
        type="text"
        id="inputMaskDate"
        label="Date of birth, MM/DD/YYYY"
        inputMode="decimal"
        autoComplete="bday"
        aria-describedby="inputMaskDateResult"
      />
      <output className="d-block mt-2" id="inputMaskDateResult">
        {result}
      </output>
    </>
  )
}
```

### Price

`numberMask` groups the thousands and adds the currency symbol. The raw value is a plain number in text, such as `1234.5`.

```html
import React, { useState } from 'react'
import { CFormInput } from '@coreui/react'
import { numberMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'

const price = numberMask({ currency: 'USD', min: 0 })

export const InputMaskPriceExample = () => {
  const [raw, setRaw] = useState('')
  const { ref } = useInputMask({
    mask: price,
    onValueChange: (state) => setRaw(state.raw),
  })

  return (
    <>
      <CFormInput
        ref={ref}
        type="text"
        id="inputMaskPrice"
        label="Price in US dollars"
        inputMode="decimal"
      />
      <div className="mt-2">Raw value: {raw}</div>
    </>
  )
}
```

## Full documentation

The [Input Mask documentation for React](https://coreui.io/input-mask/react/docs/) covers every option, including:

- [patterns and your own tokens](https://coreui.io/input-mask/react/docs/guides/patterns/)
- [dates and times](https://coreui.io/input-mask/react/docs/guides/dates/), [numbers and currencies](https://coreui.io/input-mask/react/docs/guides/numbers/) and [lists of patterns](https://coreui.io/input-mask/react/docs/guides/lists/)
- [controlled fields and forms](https://coreui.io/input-mask/react/docs/guides/forms/)
- [accessibility](https://coreui.io/input-mask/react/docs/guides/accessibility/)
- [the `useInputMask` API](https://coreui.io/input-mask/react/docs/api/use-input-mask/)

# React Input Mask Numbers & Currency

> Numbers and currency amounts in React, shown the way the locale writes them.

`numberMask` from `@coreui/input-mask` makes a mask for a number or a currency
amount; pass it as `mask`. The field shows the value the way
`Intl.NumberFormat` writes it in the locale, and the group separators move as
digits are typed. The raw value is the number as an exact decimal string:
`$1,234.50` is `1234.50`.

Make the mask once, outside the component, as in the examples. `mask` is
compared by identity after each render; a new mask on every render updates the
mask on every render and clears the undo history. See
[Options that change](https://coreui.io/input-mask/react/docs/api/use-input-mask/#options-that-change).

## A currency amount

`currency` takes an ISO 4217 code, and the locale places the symbol, its
spacing and the sign. `locale` is `en-US` when it is omitted, not the language
of the browser, so server rendering and the browser show the same text. The
example pads the fraction when the field loses focus:

```html
import { createStateFromRaw, numberMask, unformat } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'
import { useState } from 'react'

const price = numberMask({ currency: 'USD', min: 0 })
const padded = (text: string) => createStateFromRaw(price, price.pad(unformat(text, price))).formatted

export const InputMaskPriceExample = () => {
  const [text, setText] = useState('')
  const [raw, setRaw] = useState('')
  const [complete, setComplete] = useState(false)
  const { ref } = useInputMask({
    mask: price,
    onValueChange(state) {
      setRaw(state.raw)
      setComplete(state.complete)
    }
  })

  return (
    <>
      <input
        ref={ref}
        className="form-control"
        inputMode="decimal"
        aria-label="Price in US dollars"
        value={text}
        onChange={event => setText(event.currentTarget.value)}
        onBlur={event => setText(padded(event.currentTarget.value))}
      />
      <div className="form-text" id="imPriceResult">
        {raw ? `${complete ? 'Complete' : 'Not complete'}, raw value ${raw}` : ''}
      </div>
    </>
  )
}
```

- **The decimal.** A typed `.` or `,` is the decimal in every locale: a touch
  keyboard has one decimal key, and the device, not the page, decides which
  character it types. Typing `1,234` by hand in a USD field therefore gives
  `$1.23`, and the `4` is refused.
- **Pasted text** is read the way the locale writes it: `1,234` pasted into
  the field above is `1234`. Text written with the separators the other way
  round is read too, `1.234,56` as `1234.56`, and a single `.` or `,` that
  does not stand between groups of three is the decimal: `12,5` is `12.5`. The
  text is taken whole or not at all, because a shortened amount would be a
  different amount: `1.234` is refused, as it reads as three fraction digits.
- **Digits.** The fraction takes the currency's digits, two for USD. A digit
  over a full fraction and a letter are refused, and `onReject` is called.
  Arabic-Indic, Persian and full-width digits are read too and kept as ASCII
  digits in the raw value.
- **The sign.** `-` changes the sign wherever the caret is. With `min` at zero
  or above, as in the example, it is refused.
- **Backspace** right after a group separator removes the digit before it.
  When the whole integer part is deleted, `$1,234.56` becomes `$0.56` with the
  `0` selected, so the next digit replaces it.

## The raw value

- `raw` in the state passed to `onValueChange` is `''`, `-` or ASCII digits
  with an optional `.`: `-1234.5`. Digits stay as typed: `007` and `12.00` are
  kept. There is no grouping and no currency in it.
- `complete` is `true` for a number within `min` and `max`. `''`, `-` and
  `12.` are never complete. Apart from the minus sign that a `min` of zero or
  more refuses, `min` and `max` decide `complete` only: a value outside them
  is kept as typed, not clamped.
- `pad(raw)` fills the fraction with zeros up to `minimumFractionDigits`:
  `5`, `5.` and `5.1` give `5.00`, `5.00` and `5.10` in USD. The library never
  pads on its own, not while typing, not on blur, not in `format`.
- The text you write into `value` is read the way the locale writes it, so
  `1.234` written into a `de-DE` field is 1234. To write a raw value, write the
  text `createStateFromRaw` gives for it, as the example does after `pad`.
  The example reads the raw value from the field with `unformat`, not from
  the state: `onValueChange` runs right after the event that caused it, so a
  blur can come before it.
- A value written into the field that the mask cannot read, such as
  `1234.567` in a USD field, counts as empty, and the next edit starts a new
  value. Pasted, the same text is refused. The mask does not round: round a
  value to the fraction digits of the field before you write it.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `pad` | `(raw: string) => string` | - | Fills the fraction of a raw value with zeros up to `minimumFractionDigits`; touches no field. |

## Options

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `currency` | `string` | - | An ISO 4217 code: the symbol, its spacing and the sign go where the locale puts them. Not with `prefix` or `suffix`. |
| `decimalSeparator` | `string` | - | Replaces the locale's decimal separator in the text. |
| `groupSeparator` | `string` | - | Replaces the locale's group separator in the text; `''` turns grouping off. |
| `locale` | `string` | - | The locale of `Intl.NumberFormat`; `en-US` when omitted or not supported. |
| `max` | `string \| number` | - | The largest complete value, a decimal string or a safe integer. |
| `maximumFractionDigits` | `number` | - | The most fraction digits; unlimited without `currency`, the currency's with it. |
| `maximumIntegerDigits` | `number` | - | The most integer digits; unlimited by default. |
| `min` | `string \| number` | - | The smallest complete value, a decimal string or a safe integer; from zero up a minus sign is refused. |
| `minimumFractionDigits` | `number` | - | The fraction digits `pad` fills up to; 0 without `currency`, the currency's with it, at most `maximumFractionDigits`. |
| `prefix` | `string` | - | Text put right before the first digit. |
| `suffix` | `string` | - | Text put right after the last number character. |

`prefix` and `suffix` put text the locale does not give around the number. A
percentage is a `suffix`, and the raw value is the number shown: `12.5` for
`12.5%`.

```html
import { numberMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'

const share = numberMask({
  suffix: '%',
  maximumFractionDigits: 1,
  min: 0,
  max: 100
})

export const InputMaskShareExample = () => {
  const { ref } = useInputMask({ mask: share })

  return <input ref={ref} className="form-control" inputMode="decimal" aria-label="Share, 0 to 100 percent" />
}
```

- `maximumFractionDigits: 0` makes an integer field, and `maximumIntegerDigits`
  limits the integer part.
- `groupSeparator: ''` turns grouping off in the text; pasted text with the
  locale's group separators is still read as such. `decimalSeparator` and
  `groupSeparator` replace the locale's characters: with `','` and `'.'` the
  field shows `1.234,5`.
- `locale` takes a numbering system: `ar-EG` shows Arabic-Indic digits, and
  `en-US-u-nu-fullwide` full-width ones.
- `min` and `max` take a decimal string or a safe integer. A number with a
  fraction throws, because it is not always the decimal you wrote:
  `99999999999999.99` is stored as `99999999999999.98`.
- Options that contradict each other throw a `TypeError`: `currency` with a
  `prefix` or `suffix` that is not empty, `min` above `max`, a separator, prefix or suffix that
  holds a digit or a minus sign. A currency or a locale that `Intl.NumberFormat`
  refuses throws its `RangeError`.

## Keyboards

The mask sets no `inputMode`. Use `numeric` for an integer field without
negative values, `decimal` for a field with a fraction and without negative
values, and `text` when a minus sign has to be typed: the numeric and decimal
keyboards of an iPhone have no minus key.

## Not supported

Negative amounts in parentheses, a sign after the number, digits that enter
from the right as on a cash register, compact and scientific notation,
rounding, stepping with the arrow keys or the wheel, and a `Number` value.
Read `raw` and convert it where the precision of a `Number` is enough. In the
locales that put the sign after the amount, such as `fy-NL` with a currency,
the field takes no negative value.

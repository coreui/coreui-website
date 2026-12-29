# React Input Mask Lists & Regular Expressions

> Several patterns in one field, and a regular expression for the whole value, in React.

A field that takes several formats gets a **list of patterns**; a value with no
fixed layout gets a **regular expression**. Both are made by a function from
`@coreui/input-mask` and passed as `mask`.

Make the mask once, outside the component, as in the examples. `mask` is
compared by identity after each render, like `tokens`; a new list on every
render updates the mask on every render, and a changed mask clears the undo
history. See [Options that change](https://coreui.io/input-mask/react/docs/api/use-input-mask/#options-that-change).

## A list of patterns

`listMask` takes the patterns in the order they are tried. The field shows the
first one that holds what was typed: eleven digits show as a CPF, the twelfth
switches to a CNPJ, and Backspace brings the CPF back.

```html
import { listMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'

const taxId = listMask(['000.000.000-00', '00.000.000/0000-00'])

export const InputMaskListExample = () => {
  const { ref } = useInputMask({ mask: taxId })

  return <input ref={ref} className="form-control" inputMode="numeric" aria-label="CPF, 11 digits, or CNPJ, 14 digits" />
}
```

`complete` follows the pattern on screen: the field is complete when that
pattern is full. Pasted text, a default value or a value set from outside goes
to the pattern that keeps every digit of it, then to the one whose separators
match the text, then to the one that reads more, then to the earlier one in the
list. `11.222.333/0001-81` and `11222333000181` both show as the CNPJ.

`tokens` and `maskPlaceholder` go to `listMask`, not next to it, and apply to
every pattern; the placeholder is one character:

```js
const cards = listMask(['TU00 000000 00000', '0000 0000 0000 0000'], {
  tokens: { T: /3/, U: /[47]/ },
  maskPlaceholder: '_'
})
```

### Order and literals

The list is not sorted. A pattern that holds every value a later one holds
hides it: with `['0000', '000']` the second is never shown, with
`['000', '0000']` both are.

Literals never choose a pattern. With `+48` and `+49` written as literals the
country is lost when the digits fit both; put the distinguishing digit in a
token instead:

```js
listMask(['+4E 000 000 000', '+4N 000 000 0000'], { tokens: { E: /8/, N: /9/ } })
```

The user types the country digit, `8` or `9`, or the whole prefix: `+4` stays in
the field and waits for the digit that decides.

For a part that may be missing, an IBAN or the phone numbers of several countries,
see [Optional parts & phones](https://coreui.io/input-mask/react/docs/guides/optional-parts/).

A first token gives a pattern priority, not exclusivity: a sixteenth digit
after `37` goes to the general card pattern above.

### Text that fits two ways

Two raw values can show the same text. With `['040', '0000']`, typing `12`
and typing `142` both show `142`, the first complete and the second not; a
reader that sees only the text reads `12`. Free text can also fit in a way no
order settles: with `['+1 000', '00000']` the text `1234` reads as `+1 234`.
Check the raw value when the difference matters.

When the pattern changes, the whole value is rewritten and the separators move.
VoiceOver reads only part of the new value and does not say that the format
changed, so name both formats in the label (see
[Accessibility](https://coreui.io/input-mask/react/docs/guides/accessibility/)).

## A regular expression

`regexpMask` takes two expressions, each matched against the whole value:
`accept` for every value a user passes through while typing, and `complete` for
the values that count as finished.

```html
import { regexpMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'

const pin = regexpMask({ accept: /\d{0,6}/, complete: /\d{4,6}/ })

export const InputMaskRegexpExample = () => {
  const { ref } = useInputMask({ mask: pin })

  return <input ref={ref} className="form-control" inputMode="numeric" aria-label="PIN, 4 to 6 digits" />
}
```

- The field shows what was typed: there are no literals and no placeholder.
- A typed character is kept when the value still matches `accept`. Pasted text
  is taken whole when it matches, otherwise character by character: `12x345`
  pasted into the PIN above gives `12345`.
- `accept` has to match every step on the way: `/\d{4}/` alone would refuse the
  first digit. The empty value is always allowed, so Backspace can clear the
  field.
- Nothing is inserted. A separator the expression requires is typed by the
  user: with `accept: /\d{0,5}(-\d{0,4})?/`, pasted `123456789` gives `12345`
  and `123456-7890` gives `12345-7890`.
- The `g` and `y` flags are dropped, `m` throws a `TypeError`, and a lone
  surrogate is never accepted.

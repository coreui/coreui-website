# React Input Mask Patterns & Tokens

> The pattern syntax of CoreUI Input Mask and how to add your own tokens.

A pattern is a string. Each character is one slot: a **token**, which the user
fills, or a **literal**, which the mask shows.

| Character | Accepts |
| --- | --- |
| `0` | a digit, `0`–`9` |
| `a` | a letter in any script |
| `*` | a letter or a digit |
| `\` | makes the next character a literal |
| anything else | a literal |

```tsx
useInputMask({ mask: '+48 000 000 000' }) // phone
useInputMask({ mask: '00-000' })          // Polish postal code
useInputMask({ mask: 'aa 0000' })         // two letters, four digits
useInputMask({ mask: '\\0 00' })          // a literal 0, then two digits
```

Literals appear together with the character that follows them: typing `4` into
an empty `+48 000 000 000` gives `+48 4`. The user may type them too: `+48 123`
gives `+48 123`, and `12/` stays `12/` in `00/00/0000`. A literal typed by hand
is in `formatted` and not in `raw`. Digits that turn out not to be the prefix
are data: `+41` gives `+48 41`.

A pattern with no token, or one that ends in a lone `\`, throws a `TypeError`.

A pattern counts characters and does not know what they mean: `00/00/0000` takes
`99/99/9999`. For a date that has to exist, use
[`dateMask`](https://coreui.io/input-mask/react/docs/guides/dates/).

## Custom tokens

`tokens` adds or replaces token characters. A token is a regular expression
tested against one character, or an object with `test` and a `transform` that
runs first:

```html
import { useInputMask } from '@coreui/react-input-mask'

const tokens = {
  X: { test: /[0-9A-F]/, transform: (char: string) => char.toUpperCase() }
}

export const InputMaskTokensExample = () => {
  const { ref } = useInputMask({ mask: '#XXXXXX', tokens })

  return <input ref={ref} className="form-control" aria-label="Color, 6 hex digits" />
}
```

`tokens` is compared by identity after each render, so define it outside the
component, as above, or in `useMemo`. See
[Options that change](https://coreui.io/input-mask/react/docs/api/use-input-mask/#options-that-change).

A token key is one character, and `\` cannot be one. A `transform` has to
return one character; `ß` upper-cased to `SS` is not accepted.

## One character, one slot

A token holds one Unicode code point. Characters built from several, such as a
letter with a combining mark or most emoji sequences, are offered one code
point at a time.

# Vue Input Mask Patterns & Tokens

> The pattern syntax of CoreUI Input Mask and how to add your own tokens in Vue.

A pattern is a string. Each character is one slot: a **token**, which the user
fills, or a **literal**, which the mask shows.

| Character | Accepts |
| --- | --- |
| `0` | a digit, `0`–`9` |
| `a` | a letter in any script |
| `*` | a letter or a digit |
| `\` | makes the next character a literal |
| anything else | a literal |

```js
useInputMask(field, { mask: '+48 000 000 000' }) // phone
useInputMask(field, { mask: '00-000' })          // Polish postal code
useInputMask(field, { mask: 'aa 0000' })         // two letters, four digits
useInputMask(field, { mask: '\\0 00' })          // a literal 0, then two digits
```

Literals appear together with the character that follows them: typing `4` into
an empty `+48 000 000 000` gives `+48 4`. The user may type them too: `+48 123`
gives `+48 123`, and `12/` stays `12/` in `00/00/0000`. A literal typed by hand
is in `formatted` and not in `raw`. Digits that turn out not to be the prefix
are data: `+41` gives `+48 41`.

A pattern with no token, or one that ends in a lone `\`, is refused with a
`TypeError`, which Vue passes to its error handler. A refused pattern on a
field that has no mask yet leaves the field unmasked until the pattern is
valid. When the pattern of a working mask changes to a refused one, the old
mask stays, and the error is reported again on every render until the pattern
is valid.

A pattern counts characters and does not know what they mean: `00/00/0000` takes
`99/99/9999`. For a date that has to exist, use
[`dateMask`](https://coreui.io/input-mask/vue/docs/guides/dates/).

## Custom tokens

`tokens` adds or replaces token characters. A token is a regular expression
tested against one character, or an object with `test` and a `transform` that
runs first:

```html
<script setup>
import { ref } from 'vue'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref(null)

useInputMask(field, {
  mask: '#XXXXXX',
  tokens: {
    X: { test: /[0-9A-F]/, transform: char => char.toUpperCase() }
  }
})
</script>

<template>
  <input ref="field" class="form-control" id="imColor" aria-label="Color, 6 hex digits">
</template>
```

A token key is one character, and `\` cannot be one. A `transform` has to
return one character; `ß` upper-cased to `SS` is not accepted.

## One character, one slot

A token holds one Unicode code point. Characters built from several, such as a
letter with a combining mark or most emoji sequences, are offered one code
point at a time.

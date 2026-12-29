# Angular Input Mask Patterns & Tokens

> The pattern syntax of CoreUI Input Mask for Angular and how to add your own tokens.

A pattern is a string. Each character is one slot: a **token**, which the user
fills, or a **literal**, which the mask shows.

| Character | Accepts |
| --- | --- |
| `0` | a digit, `0`–`9` |
| `a` | a letter in any script |
| `*` | a letter or a digit |
| `\` | makes the next character a literal |
| anything else | a literal |

```html
<input type="tel" cInputMask="+48 000 000 000" />
<input cInputMask="00-000" />
<input cInputMask="aa 0000" />
<input cInputMask="\0 00" />
```

A phone number, a Polish postal code, two letters and four digits, and a
literal `0` followed by two digits. In a TypeScript string the backslash is
escaped: `'\\0 00'`.

Literals appear together with the character that follows them: typing `4` into
an empty `+48 000 000 000` gives `+48 4`. The user may type them too: `+48 123`
gives `+48 123`, and `12/` stays `12/` in `00/00/0000`. A literal typed by hand
is in `formatted` and not in `raw`. Digits that turn out not to be the prefix
are data: `+41` gives `+48 41`.

A pattern with no token, or one that ends in a lone `\`, throws a `TypeError`.
A refused pattern on a field that has no mask yet leaves the field unmasked.
When the pattern of a working mask changes to a refused one, the old mask stays
until a valid pattern comes.

A pattern counts characters and does not know what they mean: `00/00/0000` takes
`99/99/9999`. For a date that has to exist, use
[`dateMask`](https://coreui.io/input-mask/angular/docs/guides/dates/).

## Custom tokens

`tokens` adds or replaces token characters. Pass the pattern and its tokens as
one object. A token is a regular expression tested against one character, or an
object with `test` and a `transform` that runs first:

```ts
import { Component } from '@angular/core'
import { type InputMaskConfig, InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  selector: 'docs-input-mask-patterns-tokens-example',
  imports: [InputMaskDirective],
  template: `<input class="form-control" id="imColor" aria-label="Color, 6 hex digits" [cInputMask]="color" />`
})
export class InputMaskPatternsTokensExample {
  readonly color: InputMaskConfig = {
    mask: '#XXXXXX',
    tokens: {
      X: { test: /[0-9A-F]/, transform: char => char.toUpperCase() }
    }
  }
}
```

A token key is one character, and `\` cannot be one. A `transform` has to
return one character; `ß` upper-cased to `SS` is not accepted.

The directive compares `tokens` by identity and updates the mask when the
object changes, so keep it in a field of the component, as above.

## One character, one slot

A token holds one Unicode code point. Characters built from several, such as a
letter with a combining mark or most emoji sequences, are offered one code
point at a time.

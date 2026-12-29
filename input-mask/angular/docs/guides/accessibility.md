# Angular Input Mask Accessibility

> What CoreUI Input Mask for Angular does for assistive technology and what has been measured.

The directive adds no element, no role and no ARIA attribute, and it announces
nothing itself. The input keeps its own label, description and validity, so
label it as any other field.

- **Typing without the placeholder** reads as in a plain field until the
  library rewrites the value: the character that brings a separator, a
  rejected character, Backspace over a separator.
- **Typing with the placeholder** reads differently from a plain field on every
  key. Safari reads the whole value with the guide after each key. Chromium
  reads "selection replaced" plus the character, and after Backspace names the
  guide character that came back instead of the removed one. The placeholder is
  off by default for this reason.
- **Lists of patterns.** When a typed or removed character changes the
  pattern, the library rewrites the whole value and the separators move, and
  nothing says that the format changed. With the CPF/CNPJ list, the twelfth
  digit reads as `.345.678/9012` in Chromium, the value from the first changed
  character, and as `2`, `9012` in Safari; Backspace back to the CPF reads the
  changed part in Chromium and the whole value in Safari. Name the formats in
  the label; see [Lists & regular expressions](https://coreui.io/input-mask/angular/docs/guides/lists/).
- **Regular expressions.** A dropped character is silent in Chromium; Safari
  reads the typed character and the value.
- **Numbers.** A digit that adds or moves a group separator reads in Chromium
  as the value from the first character that changed (`,234` for the fourth
  digit of `1,234`). Safari reads the whole value, sometimes after the typed
  digit, and in `pl-PL` the typed digit and the group at the caret (`5`,
  `345` for `12 345`). Backspace over a separator reads the same way. A minus
  typed after the digits puts the sign in front of them, silently in
  Chromium; Safari reads the new value. See [Numbers & currency](https://coreui.io/input-mask/angular/docs/guides/numbers/).
- **Dates.** The field does not say that a date does not exist or is out of
  range. Write it next to the field in a live region, such as an `<output>`, and
  link it with `aria-describedby`; see [Dates & times](https://coreui.io/input-mask/angular/docs/guides/dates/#the-raw-value). Dates were not measured
  with a screen reader.
- **Rejected characters.** A rejected character is silent for VoiceOver in
  Chromium. Use `cInputMaskReject` to say so in a live region; see
  [Editing](https://coreui.io/input-mask/angular/docs/guides/editing/#rejected-input).
- **Format hints.** A pattern is not a description. Tell users what to type in
  the label or in a description linked with `aria-describedby`.

## Measured

VoiceOver on macOS 14, in Chromium 161 and Safari 17.6, once, with and without
the placeholder, once for a list of patterns and a regular expression and
once for numbers (typing and Backspace, no paste; for numbers not a minus typed
first), recorded for the engine, `@coreui/input-mask`, which the
directive uses. Not measured: how the guide characters are pronounced, NVDA,
JAWS, TalkBack, iOS.

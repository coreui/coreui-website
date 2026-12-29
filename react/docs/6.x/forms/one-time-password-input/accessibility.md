# React One-Time Password Input Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI React One-Time Password Input, ensuring compliance with WAI-ARIA guidelines.

## Accessibility

The control is one text input, so assistive technology announces one field with one name, role and value. The slots are drawn only and hidden with `aria-hidden`.

- **Name**: name the input with `label`, `aria-label` or `aria-labelledby`, and add context with `text` or `aria-describedby`.
- **Autofill and keyboard**: the input gets `autoComplete="one-time-code"`, the `inputMode` of the type and turns off autocorrect and autocapitalize, unless you pass them.
- **Groups**: the separator is drawn only; assistive technology reads the code as one string.
- **Masking**: with `mask` the input is a password field, so the characters are not read out and the code cannot be copied.
- **Server rendering**: the HTML from the server is a plain input; the slots are drawn once the component runs in the browser.
- **Verification flow**: give codes a generous expiry ([WCAG 2.2.1 Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)) and do not make users enter a code again that they already gave in the same process ([WCAG 3.3.7 Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)).

### Keyboard support

| Key | Action |
| --- | --- |
| <kbd>Arrow Right</kbd> / <kbd>Arrow Left</kbd> | Move to the next or the previous slot. In a right-to-left layout they follow the drawn slots. |
| <kbd>Backspace</kbd> | Delete the character before the caret, or the selected slot |
| <kbd>Delete</kbd> | Delete the character after the caret, or the selected slot |
| <kbd>Tab</kbd> | Enter the field on the first empty slot, or leave it |
| <kbd>Ctrl</kbd> + <kbd>V</kbd> / <kbd>Cmd</kbd> + <kbd>V</kbd> | Paste a code; a complete code replaces the field |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> / <kbd>Cmd</kbd> + <kbd>Z</kbd> | Undo typing or a paste |

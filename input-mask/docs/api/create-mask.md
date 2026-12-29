# createMask

> Options and instance of createMask, the DOM adapter of CoreUI Input Mask.

```ts
createMask(element: HTMLInputElement, options: string | InputMaskOptions): InputMask
```

`options` is a pattern string or an object. Calling `createMask` again on the
same element updates its instance and returns it.

## Options

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `mask` | `string \| MaskKind` | - | The pattern: `0` a digit, `a` a letter, `*` a letter or a digit, `\` makes the next character a literal, anything else is a literal. Or a kind made by `dateMask`, `listMask`, `numberMask` or `regexpMask`, which carries its own options. |
| `maskPlaceholder` | `string` | - | A guide shown in the empty slots while the user types. One character fills every slot; a longer guide needs one character for every character of the pattern, a `\` escape not counted. |
| `onReject` | `(text: string, state: MaskState) => void` | - | Called when the mask refuses a whole insertion: a typed character, or a paste of which nothing fits. Not called for a fixed character typed where the mask shows it, a partly accepted paste, a whole-value read or during an IME composition. |
| `onValueChange` | `(state: MaskState) => void` | - | Called once for every user edit, undo or redo that changed the raw value or the text. |
| `tokens` | `Record<string, TokenDefinition>` | - | Adds or replaces token characters. Each key is one character of the pattern. |

## Instance

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `complete` | `boolean` | - | `true` when the value is finished: every slot filled, the `complete` expression matched, or a number within `min` and `max`. |
| `destroy` | `() => void` | - | Removes the mask; the field keeps its value. |
| `formatted` | `string` | - | What the field shows. |
| `raw` | `string` | - | The value without literals: the characters in the slots, or the decimal string of a number. |
| `setRaw` | `(raw: string) => void` | - | Reads data only into the mask. Fires no event; a changed value clears the undo history. |
| `setValue` | `(text: string) => void` | - | Reads formatted or unformatted text into the mask. Fires no event; a changed value clears the undo history. |
| `state` | `MaskState` | - | `{ raw, formatted, selection, complete }`. |
| `sync` | `() => void` | - | Writes a value your code put into `input.value` back formatted and clears the undo history. |
| `update` | `(options: string \| InputMaskOptions \| MaskKind) => void` | - | Changes the mask or options and refits the raw value. Fires no event; a changed value or a changed mask clears the undo history. |

A form reset and a value written from outside also clear the undo history.

# useInputMask

> Options and result of useInputMask, the React hook of CoreUI Input Mask.

```ts
useInputMask(options: UseInputMaskOptions): UseInputMaskResult
```

The hook causes no render of its own. `onValueChange` and `onReject` are
called right after the event that caused them has finished, so a state update
made in them cannot interrupt React's own handling of that event.

## Options

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `mask` | `string \| MaskKind` | - | The pattern: `0` a digit, `a` a letter, `*` a letter or a digit, `\` makes the next character a literal, anything else is a literal. Or a kind made by `dateMask`, `listMask`, `numberMask` or `regexpMask`, which carries its own options. |
| `maskPlaceholder` | `string` | - | A guide shown in the empty slots while the user types. One character fills every slot; a longer guide needs one character for every character of the pattern, a `\` escape not counted. |
| `onReject` | `(text: string, state: MaskState) => void` | - | Called when the mask refuses a whole insertion: a typed character, or a paste of which nothing fits. Not called for a fixed character typed where the mask shows it, a partly accepted paste, a whole-value read or during an IME composition. |
| `onValueChange` | `(state: MaskState) => void` | - | Called after a user edit, undo or redo that changes the raw value or the text, and also when a default value, a new mask or a value set from outside changes the formatted text, the raw value or whether it is complete. |
| `resolveElement` | `((node: unknown) => HTMLInputElement \| null)` | - | Finds the input in what `ref` received, for a component whose input the default lookup does not find. |
| `tokens` | `Record<string, TokenDefinition>` | - | Adds or replaces token characters. Each key is one character of the pattern. |

## Options that change

`mask`, `tokens` and `maskPlaceholder` are compared by identity after each
render. A change updates the mask, refits the raw value to it and clears the
undo history, so a `tokens` object or a mask from `dateMask`, `listMask`, `numberMask` or
`regexpMask` written inline makes undo stop working. Keep them outside the
component or in `useMemo`:

```tsx
const tokens = { X: /[0-9a-f]/i }

function Hex() {
  const { ref } = useInputMask({ mask: 'XX-XX', tokens })

  return <input ref={ref} />
}
```

Callbacks can be new functions on every render; the latest ones are called.

## Result

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ref` | `RefCallback<unknown>` | - | A callback ref for an input, an element that contains one, or a handle with an `input` property. |

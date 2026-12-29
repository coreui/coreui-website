# vInputMask

> Element and value of vInputMask, the Vue directive of CoreUI Input Mask.

```ts
vInputMask: ObjectDirective<HTMLElement, string | MaskKind | VueInputMaskOptions>
```

```vue
<script setup>
import { vInputMask } from '@coreui/vue-input-mask'
</script>

<template>
  <input v-input-mask="'+48 000 000 000'">
  <input v-input-mask="{ mask: '00/00/0000', maskPlaceholder: '_' }">
</template>
```

## Element

The directive masks the input it is placed on, or the first input of type
`text`, `tel`, `search`, `url` or `password` inside the element. On a
component it applies to the component's root element. A component with
several root nodes, such as `CFormInput` without a floating label, cannot take
a directive: put it on an element around the component, or use
[useInputMask](https://coreui.io/input-mask/vue/docs/api/use-input-mask/).

When the input inside the element is replaced, the mask moves to the new one.
When the element unmounts, the mask is removed and the field keeps its value.

## Value

A pattern string, a mask made by `dateMask`, `listMask`, `numberMask` or `regexpMask`, or
the options of `useInputMask`. A new value, or options changed in place, update
the mask. A pattern and `maskPlaceholder` are compared by value, so an equal
string written inline in the template changes nothing when the component renders
again. `tokens` and a mask from `dateMask`, `listMask`, `numberMask` or `regexpMask` are
compared by identity: written inline, they update the mask on every render, and
a changed mask clears the undo history, so keep them outside the template.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `mask` | `string \| MaskKind` | - | The pattern: `0` a digit, `a` a letter, `*` a letter or a digit, `\` makes the next character a literal, anything else is a literal. Or a kind made by `dateMask`, `listMask`, `numberMask` or `regexpMask`, which carries its own options. |
| `maskPlaceholder` | `string` | - | A guide shown in the empty slots while the user types. One character fills every slot; a longer guide needs one character for every character of the pattern, a `\` escape not counted. |
| `onReject` | `(text: string, state: MaskState) => void` | - | Called when the mask refuses a whole insertion: a typed character, or a paste of which nothing fits. Not called for a fixed character typed where the mask shows it, a partly accepted paste, a whole-value read or during an IME composition. |
| `onValueChange` | `(state: MaskState) => void` | - | Called after a user edit, undo or redo that changes the raw value or the text, and also when a default value, a new mask or a value the model writes changes the formatted text, the raw value or whether it is complete. |
| `resolveElement` | `((target: unknown) => HTMLInputElement \| null)` | - | Finds the input in the target, for a component whose input the default lookup does not find. |
| `tokens` | `Record<string, TokenDefinition>` | - | Adds or replaces token characters. Each key is one character of the pattern. |

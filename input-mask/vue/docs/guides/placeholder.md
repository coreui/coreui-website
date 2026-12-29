# Vue Input Mask Placeholder

> Show the rest of the mask while the user types.

Off by default. With `maskPlaceholder`, the rest of the mask stays visible
while the user types:

```html
<script setup>
import { vInputMask } from '@coreui/vue-input-mask'
</script>

<template>
  <input
    v-input-mask="{ mask: '00/00/0000', maskPlaceholder: '_' }"
    class="form-control mb-2"
    id="imPlaceholderUnderscore"
    aria-label="Date of birth, DD/MM/YYYY"
  >
  <input
    v-input-mask="{ mask: '00/00/0000', maskPlaceholder: 'dd/mm/yyyy' }"
    class="form-control"
    id="imPlaceholderLetters"
    aria-label="Start date, DD/MM/YYYY"
  >
</template>
```

```js
useInputMask(field, { mask: '00/00/0000', maskPlaceholder: '_' })          // 12/3_/____
useInputMask(field, { mask: '00/00/0000', maskPlaceholder: 'dd/mm/yyyy' }) // 12/3m/yyyy
```

- The field stays empty until the first character, so `required` keeps
  working. Use the native `placeholder` attribute for the empty field.
- A prefix typed by hand, such as `+48 `, stands without the guide until the
  first character that is not fixed.
- A placeholder of one character fills every slot; a longer one needs one
  character for every character of the pattern, a `\` escape not counted.
- A placeholder character must not be one the mask accepts (`0` for digits).
- A partly filled field holds the guide in its value and in its `v-model`
  text. Check `complete` before you use it.

## Screen readers

With the guide, VoiceOver reads every key differently from a plain field:
Safari reads the whole value with the guide after each key; Chromium reads
"selection replaced" plus the character, and after Backspace names the guide
character that came back. Leave it off where that matters. See
[Accessibility](https://coreui.io/input-mask/vue/docs/guides/accessibility/).

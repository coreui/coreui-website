# Vue Input Mask Quickstart

> Mask a phone field with the composable or the directive, read its raw value and react to edits.

## 1. An input

Any `<input>` of type `text`, `tel`, `search`, `url` or `password`, with a
template ref:

```vue
<input ref="field" type="tel">
```

## 2. A mask

```vue
<script setup>
import { ref } from 'vue'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref(null)

useInputMask(field, { mask: '+48 000 000 000' })
</script>
```

Or with the directive, without a ref:

```vue
<script setup>
import { vInputMask } from '@coreui/vue-input-mask'
</script>

<template>
  <input v-input-mask="'+48 000 000 000'" type="tel">
</template>
```

`0` is a digit; every other character of the pattern is fixed. See
[Patterns & tokens](https://coreui.io/input-mask/vue/docs/guides/patterns/).

The directive works on an input, on an element around one and on a component
with one root element. The composable also takes a component that exposes its
input as `inputRef`, and any component through `resolveElement`. See
[useInputMask](https://coreui.io/input-mask/vue/docs/api/use-input-mask/) and [vInputMask](https://coreui.io/input-mask/vue/docs/api/v-input-mask/).

## 3. The values

`onValueChange` receives the state of the field:

```js
useInputMask(field, {
  mask: '+48 000 000 000',
  onValueChange(state) {
    state.formatted // '+48 123 456 789'
    state.raw       // '123456789'
    state.complete  // true
  }
})
```

`v-model` on the input holds the formatted text. See [Forms](https://coreui.io/input-mask/vue/docs/guides/forms/).

`onValueChange` is called after an edit that changes the raw value or the text,
and also when a default value, a new mask or a value written from outside, such
as by `v-model`, changes the formatted text, the raw value or whether it is
complete (see [Options](https://coreui.io/input-mask/vue/docs/api/use-input-mask/#options)):

```html
<script setup>
import { ref } from 'vue'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref(null)
const raw = ref('')

useInputMask(field, {
  mask: '+48 000 000 000',
  onValueChange(state) {
    raw.value = state.raw
  }
})
</script>

<template>
  <input ref="field" class="form-control mb-2" id="imQuickPhone" type="tel" aria-label="Phone number, 9 digits">
  <div>Raw: <output id="imQuickRaw">{{ raw }}</output></div>
</template>
```

## 4. Remove it

The mask is removed when the component unmounts, or when the effect scope that
called `useInputMask` stops. The field keeps its value and becomes a plain
input again. When the ref moves to another input, the mask moves with it.

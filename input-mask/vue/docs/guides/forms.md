# Vue Input Mask Forms

> Use v-model, submit, reset and validate a masked field in a Vue form.

A masked field submits what it shows, the formatted text, and `v-model` holds
the same text. Take the raw value from `onValueChange`:

```html
<script setup>
import { ref } from 'vue'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref(null)
const phone = ref('')
const raw = ref('')
const complete = ref(false)
const result = ref('')

useInputMask(field, {
  mask: '+48 000 000 000',
  onValueChange(state) {
    raw.value = state.raw
    complete.value = state.complete
  }
})

const submit = () => {
  result.value = complete.value ? `Sent ${raw.value}` : 'Fill in the whole number'
}

const reset = () => {
  phone.value = ''
  result.value = ''
}
</script>

<template>
  <form id="imForm" @submit.prevent="submit" @reset="reset">
    <label class="form-label" for="imFormPhone">Phone</label>
    <input ref="field" v-model="phone" class="form-control mb-2" id="imFormPhone" name="phone" type="tel" required aria-describedby="imFormResult">
    <button class="btn btn-primary" type="submit">Send</button>
    <button class="btn btn-secondary ms-2" type="reset">Reset</button>
    <output class="d-block mt-2" id="imFormResult">{{ result }}</output>
  </form>
</template>
```

## v-model

`v-model` works as usual and holds the text the field displays. A model value
that is not formatted is formatted in the field and written back to the model.
The write reaches the model like an edit, through one `input` event of the
field, which a component such as `CFormInput` emits as `update:modelValue`. A
handler that clears a validation state there also clears a state from the
server when the page loads. To keep it, give the field a formatted value, for
example with [`format(value, mask)`](https://coreui.io/input-mask/vue/docs/api/functions/). For a pattern with
`tokens` or `maskPlaceholder`, pass
`compileMask(pattern, { tokens, maskPlaceholder })` as the mask.
A rejected character leaves the model as it was. This is checked with a plain
string model; the `.lazy`, `.trim` and `.number` modifiers are not.

`onValueChange` also reports a change made without an edit: a default value,
a new mask or a value the model writes that changes the formatted text, the raw
value or whether it is complete.

## Reset

A form reset restores the field's default value and the mask formats it again.
The undo history is cleared. `v-model` does not see a reset, so set the model
in the form's `reset` handler, as the example does.

To reset to a value that is not empty, cancel the native reset with
`@reset.prevent` and set the model in the handler. Without it the browser puts
back the field's default value after your handler has run, and `v-model` never
sets that default, so the field ends empty while the model holds your value.

## Values written by your code

Write the model:

```js
phone.value = '123456789' // the field shows '+48 123 456 789'
```

The model then holds `'+48 123 456 789'`, and `onValueChange` reports the raw
value `'123456789'`.

## Validation

`complete` is `true` when every slot is filled. The mask sets no validity of
its own, so combine it with `setCustomValidity()`:

```js
useInputMask(field, {
  mask: '+48 000 000 000',
  onValueChange(state) {
    field.value.setCustomValidity(state.complete || state.formatted === '' ? '' : 'Fill in the whole number')
  }
})
```

A prefix typed by hand and nothing after it, `+48 `, is a value for `required`
and for the submitted form, while `raw` is empty. This check catches it.

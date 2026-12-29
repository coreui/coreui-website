# Vue Input Mask Playground

> Try a pattern and a placeholder and watch the formatted value, the raw value, completeness and the selection.

Change the pattern or the placeholder and type into the field.

```html
<script setup>
import { onBeforeUnmount, onMounted, ref, shallowRef, watchEffect } from 'vue'
import { compileMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/vue-input-mask'

const pattern = ref('+48 000 000 000')
const guide = ref('')
const error = ref('')
const field = ref(null)
const text = ref('')
const raw = ref('')
const complete = ref(false)
const selection = ref('')
const rejected = ref('')
const options = shallowRef()

watchEffect(() => {
  const next = { mask: pattern.value, maskPlaceholder: guide.value || undefined }

  try {
    compileMask(next.mask, next)
    options.value = {
      ...next,
      onValueChange(state) {
        raw.value = state.raw
        complete.value = state.complete
        rejected.value = ''
      },
      onReject(value) {
        rejected.value = value
      }
    }
    error.value = ''
  } catch (error_) {
    error.value = error_.message
  }
})

useInputMask(field, options)

const readSelection = () => {
  if (field.value) {
    selection.value = `${field.value.selectionStart}–${field.value.selectionEnd}`
  }
}

onMounted(() => {
  readSelection()
  document.addEventListener('selectionchange', readSelection)
})

onBeforeUnmount(() => {
  document.removeEventListener('selectionchange', readSelection)
})
</script>

<template>
  <div class="row g-3">
    <div class="col-md-6">
      <label class="form-label" for="imPlaygroundPattern">Pattern</label>
      <input
        v-model="pattern"
        :class="['form-control', 'font-monospace', { 'is-invalid': error }]"
        id="imPlaygroundPattern"
        spellcheck="false"
        aria-describedby="imPlaygroundError"
        :aria-invalid="error ? 'true' : null"
      >
      <div class="invalid-feedback" id="imPlaygroundError">{{ error }}</div>
    </div>
    <div class="col-md-6">
      <label class="form-label" for="imPlaygroundPlaceholder">Placeholder</label>
      <input
        v-model="guide"
        class="form-control font-monospace"
        id="imPlaygroundPlaceholder"
        spellcheck="false"
        placeholder="none"
      >
    </div>
    <div class="col-12">
      <label class="form-label" for="imPlaygroundField">Field</label>
      <input ref="field" v-model="text" class="form-control" id="imPlaygroundField" type="text">
    </div>
    <dl class="col-12 row mt-3 mb-0">
      <dt class="col-sm-3">formatted</dt>
      <dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundFormatted">{{ JSON.stringify(text) }}</span></dd>
      <dt class="col-sm-3">raw</dt>
      <dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundRaw">{{ JSON.stringify(raw) }}</span></dd>
      <dt class="col-sm-3">complete</dt>
      <dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundComplete">{{ complete }}</span></dd>
      <dt class="col-sm-3">selection</dt>
      <dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundSelection">{{ selection }}</span></dd>
      <dt class="col-sm-3">last rejected</dt>
      <dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundRejected">{{ rejected && JSON.stringify(rejected) }}</span></dd>
    </dl>
  </div>
</template>
```

Characters of the pattern: `0` a digit, `a` a letter, `*` a letter or a digit,
`\` makes the next character fixed. A placeholder character must not be one
the pattern accepts.

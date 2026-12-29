# Vue Input Mask Introduction

> CoreUI Input Mask for Vue adds a mask to an input you already render, with a composable or a directive: no wrapper component, no extra DOM, no CSS.

CoreUI Input Mask formats what people type into an `<input>` as they type it:
phone numbers, postal codes, card numbers, dates, IDs. The Vue package adds it
to an input you already render, a native one or the input of a component such
as CoreUI's `CFormInput`, with the composable `useInputMask` or the directive
`v-input-mask`. It adds no element, no class and no stylesheet of its own.

```html
<script setup>
import { vInputMask } from '@coreui/vue-input-mask'
</script>

<template>
  <input v-input-mask="'+48 000 000 000'" class="form-control" type="tel" aria-label="Phone number, 9 digits">
</template>
```

## What it does

- Keeps two values for every field: `formatted`, what the field shows and what
  `v-model` holds, and `raw`, the characters the user typed into the slots of
  the mask.
- Rejects a character the pattern does not accept without moving the caret or
  changing the value, and tells the page through `onReject`.
- Leaves the field empty until the user types, so `required` works as on a
  plain input.
- Keeps its own undo and redo history.
- Does nothing during server rendering; `format()` formats a value there.

## Packages

| Package | For |
| --- | --- |
| `@coreui/input-mask` | Vanilla JavaScript, the engine and the script-tag build |
| `@coreui/react-input-mask` | React 18 and 19 |
| `@coreui/vue-input-mask` | Vue 3.4 and later |
| `@coreui/angular-input-mask` | Angular 22 |

All four are MIT licensed. The first release covers fixed patterns, lists of
patterns, regular expressions, numbers and dates.

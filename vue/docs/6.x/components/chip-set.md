# Vue Chip Set Component

> Vue Chip Set component groups chips into an accessible list, or a keyboard-navigable grid when they can be removed.

## Overview

The CoreUI **Vue Chip Set component** groups [chips](https://coreui.io/vue/docs/components/chip/) into one container. Static chips form a list. With `removable` the set becomes a grid that manages roving focus and keyboard navigation.

To let users choose from a list use a [Chip Filter](https://coreui.io/vue/docs/forms/chip-filter/), and to let them type values use a [Chip Input](https://coreui.io/vue/docs/forms/chip-input/).

- Arrow-key navigation between chips, with <kbd>Home</kbd>/<kbd>End</kbd> jumping to the edges.
- Moving focus to a neighboring chip, or to the set once no enabled chip is left, when the focused chip is removed.
- A flexible, wrapping layout with a configurable gap.

The chip set forwards `removable`, `disabled`, `removeIcon`, and `ariaRemoveLabel` to every chip it manages, so you set them once on the set. A chip can only turn its own remove button off with `:removable="false"`.

## Basic chip set

Pass a `chips` array to render the chips from data. Each item is a string or an object with a `value`, an optional `label`, and any `CChip` props (so per-chip overrides work).

```html
<template>
  <CChipSet :chips="['Apple', 'Banana', 'Cherry', 'Date']" />
</template>

<script setup>
import { CChipSet } from '@coreui/vue'
</script>
```

You can also place `CChip` in the default slot instead of passing `chips`:

```vue
<CChipSet>
  <CChip value="apple">Apple</CChip>
  <CChip value="banana">Banana</CChip>
  <CChip value="cherry">Cherry</CChip>
  <CChip value="date">Date</CChip>
</CChipSet>
```

## Removable chips

Set `removable` to add a remove button to every chip. When the focused chip is removed, focus moves to a neighboring chip. Once no enabled chip is left, focus moves to the set itself, which holds `tabindex="-1"` until focus leaves it. Focus stays where it is when the parent keeps the chip or moves focus somewhere else.

Bind the list with `v-model:chips` and the set removes chips for you, keeping your data in sync:

```html
<template>
  <CChipSet v-model:chips="chips" aria-label="Applied filters" removable />
</template>

<script setup>
import { ref } from 'vue'
import { CChipSet } from '@coreui/vue'

const chips = ref([
  { value: 'filter-one', label: 'Filter one' },
  { value: 'filter-two', label: 'Filter two' },
  { value: 'filter-three', label: 'Filter three', disabled: true },
])
</script>
```

A one-way `:chips` binding drops a removed chip itself until you pass new chips; `@remove` tells you which one went:

```vue
<CChipSet removable :chips="chips" @remove="(value) => console.log(value)" />
```

## Usage with v-model

`v-model:chips` keeps the list in step with your state:

```vue
<CChipSet removable v-model:chips="chips" />
```

## Keyboard support

When a chip inside a chip set is focused:

| Key | Action |
| --- | --- |
| `Backspace` / `Delete` | Remove the focused chip (when `removable` is enabled) |
| `←` | Move focus to the previous chip |
| `→` | Move focus to the next chip |
| `↑` / `↓` | Move focus to the previous or next chip (removable sets) |
| `Home` | Move focus to the first chip |
| `End` | Move focus to the last chip |
| a printable character | Move focus to the next chip whose label starts with what you typed; repeating a letter moves through the chips that start with it |

Disabled chips are skipped while navigating. In right-to-left layouts `←` and `→` are mirrored.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CChipSet /&gt;](./api/#cchipset)
- [&lt;CChip /&gt;](https://coreui.io/vue/docs/components/chip/api/#cchip)

# Vue Scroll Area Playground

> Choose when scrollbars appear and watch the thumb adapt to a changing list.

Choose **scroll** and move the pointer over the list. Scroll to reveal the track, then change **Hide delay** and try again. Choose **Short list** to compare **auto** and **always** without overflow. **Reset** restores eight items.

Use **Reserve space** to move the track beside the content and **RTL** to switch sides.

```html
<script setup lang="ts">
import { CScrollArea } from '@coreui/vue-scroll-area'
import '@coreui/scroll-area/styles.css'
import { ref } from 'vue'
const visibility = ref<'hover' | 'scroll' | 'auto' | 'always'>('hover')
const delay = ref(600)
const size = ref(0)
const drag = ref(true)
const click = ref(true)
const rtl = ref(false)
const stable = ref(false)
const count = ref(8)
</script>
<template>
  <div class="d-flex flex-wrap align-items-center gap-3 mb-3">
    <label
      >Visibility<select class="form-select form-select-sm" v-model="visibility">
        <option value="hover">hover</option>
        <option value="scroll">scroll</option>
        <option value="auto">auto</option>
        <option value="always">always</option>
      </select></label
    >
    <label
      >Hide delay<select class="form-select form-select-sm" v-model.number="delay">
        <option value="0">0 ms</option>
        <option value="300">300 ms</option>
        <option value="600">600 ms</option>
        <option value="1200">1200 ms</option>
      </select></label
    >
    <label
      >Thumb length<select class="form-select form-select-sm" v-model.number="size">
        <option value="0">Automatic</option>
        <option value="24">24 px</option>
        <option value="48">48 px</option>
      </select></label
    >
    <label><input class="form-check-input" type="checkbox" v-model="drag" /> Drag thumb</label>
    <label><input class="form-check-input" type="checkbox" v-model="click" /> Click track</label>
    <button type="button" class="btn btn-outline-primary btn-sm" @click="count = 2">Short list</button>
    <label><input class="form-check-input" type="checkbox" v-model="stable" /> Reserve space</label>
    <label><input class="form-check-input" type="checkbox" v-model="rtl" /> RTL</label>
    <button class="btn btn-outline-primary btn-sm" type="button" @click="count++">Add item</button>
    <button class="btn btn-outline-primary btn-sm" type="button" @click="count = 8">Reset</button>
  </div>
  <CScrollArea
    aria-label="Queue"
    :visibility="visibility"
    :auto-hide-delay="delay"
    :min-thumb-size="size || 24"
    :max-thumb-size="size"
    :thumb-drag="drag"
    :track-click="click"
    :dir="rtl ? 'rtl' : 'ltr'"
    orientation="vertical"
    :scrollbar-gutter="stable ? 'stable' : 'overlay'"
    class="border rounded"
    style="height: 10rem"
  >
    <ol class="py-2 mb-0" style="line-height: 2rem">
      <li v-for="i in count" :key="i">Task {{ i }}</li>
    </ol>
  </CScrollArea>
</template>
```

## Visibility

| Mode | When the scrollbar appears |
| --- | --- |
| `hover` (default) | On hover, keyboard focus, scrolling or dragging. |
| `scroll` | On scrolling or dragging. Hover and focus alone leave it hidden. |
| `auto` | Whenever content overflows on that axis. |
| `always` | On each enabled axis. A full, inactive thumb indicates that the content fits. |

For `hover` and `scroll`, `autoHideDelay` sets the wait before fading starts. The default is 600 ms. Zero removes the wait. The [fade duration](https://coreui.io/scroll-area/vue/docs/guides/customizing/) is independent. System scrollbars follow device settings.

## Changing options

Bind `visibility` and `autoHideDelay` to component state. The viewport stays mounted when options change.

## Thumb size and interaction

Choose **auto** visibility and **48 px** for **Thumb length**. Add items to compare the fixed length with **Automatic**. The example sets both limits to the selected length. The default `minThumbSize` is 24 px and the minimum is capped at half the track. A `maxThumbSize` of 0 removes the upper limit. A positive maximum must be at least the minimum.

Turn off **Click track** to disable paging outside the thumb. Turn off **Drag thumb** to disable dragging independently. The `trackClick` and `thumbDrag` options leave wheel and keyboard scrolling available.

## Changing the content

Scroll Area remeasures after text edits, added or removed children and changes in size. A long word in a table cell can reveal a horizontal track even if the surrounding box stays the same size.

See [Orientation](https://coreui.io/scroll-area/vue/docs/guides/orientation/) for horizontal and two-axis examples.

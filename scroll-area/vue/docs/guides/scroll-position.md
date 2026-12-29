# Vue Scroll Area Scroll position

> Load more rows at the bottom, read the scroll position and return to the top.

## Infinite scroll

Scroll to the bottom to append ten older versions at a time, up to 50. The example uses local data. When fetching pages, ignore requests while a fetch is in progress and stop after the last page.

`@edge-reached` fires when an edge comes within `overflowEdgeThreshold` pixels. `@edge-left` fires when it moves farther away. The handler receives `top`, `bottom`, `start` or `end`. In RTL, `start` is on the right.

The first measurement is silent. Appending rows moves the bottom away from the viewport, so reaching it again can load another page. Make sure the first page fills the viewport with enough content to scroll.

Browsers can round the scroll range at different zoom levels. Once you scroll away from the start, Scroll Area treats the last CSS pixel as the end when reporting progress and edge events.

## Read the offset

The viewport owns the scroll position. The `@scroll` handler receives the native scroll event. Read `scrollTop` or `scrollLeft` in the handler. This example rounds the vertical offset for display.

```html
<script setup lang="ts">
import { CScrollArea, type ScrollAreaHandle } from '@coreui/vue-scroll-area'
import '@coreui/scroll-area/styles.css'
import { ref, useTemplateRef } from 'vue'
const area = useTemplateRef<ScrollAreaHandle>('area')
const count = ref(10)
const offset = ref(0)
const progress = ref(0)
function measure() {
  progress.value = Math.round(area.value!.getScrollProgress().y * 100)
  offset.value = Math.round(area.value!.viewport.scrollTop)
}
</script>
<template>
  <CScrollArea
    ref="area"
    aria-label="History"
    orientation="vertical"
    class="border rounded"
    style="height: 8rem"
    @edge-reached="
      (edge) => {
        if (edge === 'bottom') count = Math.min(count + 10, 50)
      }
    "
    @scroll="measure"
    @edge-left="measure"
  >
    <ul class="mb-0">
      <li v-for="i in count" :key="i">Version {{ 51 - i }}</li>
    </ul>
  </CScrollArea>
  <button class="btn btn-primary btn-sm mt-2" type="button" @click="area?.scrollToEdge('top')">
    Back to top
  </button>
  <button
    type="button"
    class="btn btn-outline-primary btn-sm ms-2 mt-2"
    @click="area?.scrollToEdge('bottom')"
  >
    Go to bottom
  </button>
  <span class="ms-2">{{ progress }}%</span>
  <span class="ms-2">{{ offset }} px</span>
  <span class="ms-2" role="status">{{ count }} of 50</span>
</template>
```

## Move the viewport

Call `area.value.scrollToEdge('top')` to return to the beginning. **Go to bottom** scrolls to the last loaded row, which can load another page. Pass `'smooth'` or `'instant'` as the second argument to override the default `'auto'`. Use `'start'` and `'end'` on horizontal lists. Start is on the right in RTL. The other axis keeps its position.

## Read the progress

After mounting, `area.value.getScrollProgress()` returns `{ x, y }`. Each fraction runs from 0 at the start to 1 at the end. An axis without a scroll range or disabled by orientation returns 0. Read the value again when more rows load because the same offset now represents a smaller fraction of the list.

See the [API reference](https://coreui.io/scroll-area/vue/docs/api/scroll-area/) for the complete list of options.

# Scroll Area Scroll position

> Load more rows at the bottom, read the scroll position and return to the top.

## Infinite scroll

Scroll to the bottom to append ten older versions at a time, up to 50. The example uses local data. When fetching pages, ignore requests while a fetch is in progress and stop after the last page.

`edgeReached.coreui.scroll-area` fires when an edge comes within `overflowEdgeThreshold` pixels. `edgeLeft.coreui.scroll-area` fires when it moves farther away. Listen on the root and read `event.detail.edge` for `top`, `bottom`, `start` or `end`. In RTL, `start` is on the right.

The first measurement is silent. Appending rows moves the bottom away from the viewport, so reaching it again can load another page. Make sure the first page fills the viewport with enough content to scroll.

Browsers can round the scroll range at different zoom levels. Once you scroll away from the start, Scroll Area treats the last CSS pixel as the end when reporting progress and edge events.

## Read the offset

The viewport owns the scroll position. Listen for `scroll` on `area.viewport`. Read `scrollTop` or `scrollLeft` in the handler. This example rounds the vertical offset for display.

```html
<div id="history" class="scroll-area border rounded" style="height: 8rem">
  <div class="scroll-area-viewport" role="group" aria-label="History" tabindex="0">
    <ul class="scroll-area-content mb-0"></ul>
  </div>
</div>
<button id="back" class="btn btn-primary btn-sm mt-2" type="button">Back to top</button>
<button id="bottom" type="button" class="btn btn-outline-primary btn-sm ms-2 mt-2">Go to bottom</button>
<span id="progress" class="ms-2">0%</span>
<span id="position" class="ms-2">0 px</span>
<span id="loaded" role="status" class="ms-2"></span>
```

```js
import { ScrollArea } from '@coreui/scroll-area'
import '@coreui/scroll-area/styles.css'
const root = document.querySelector('#history')
const list = root.querySelector('ul')
const loaded = document.querySelector('#loaded')
function loadMore() {
  const count = list.children.length
  if (count >= 50) return
  for (let i = count; i < count + 10; i++) {
    const item = document.createElement('li')
    item.textContent = 'Version ' + (50 - i)
    list.append(item)
  }
  loaded.textContent = list.children.length + ' of 50'
}
loadMore()
const area = new ScrollArea(root, { orientation: 'vertical' })
root.addEventListener('edgeReached.coreui.scroll-area', (event) => {
  if (event.detail.edge === 'bottom') loadMore()
})
const position = document.querySelector('#position')
const progress = document.querySelector('#progress')
function measure() {
  progress.textContent = Math.round(area.getScrollProgress().y * 100) + '%'
  position.textContent = Math.round(area.viewport.scrollTop) + ' px'
}
area.viewport.addEventListener('scroll', measure)
root.addEventListener('edgeLeft.coreui.scroll-area', measure)
document.querySelector('#bottom').addEventListener('click', () => area.scrollToEdge('bottom'))
document.querySelector('#back').addEventListener('click', () => area.scrollToEdge('top'))
```

## Move the viewport

Call `area.scrollToEdge('top')` to return to the beginning. **Go to bottom** scrolls to the last loaded row, which can load another page. Pass `'smooth'` or `'instant'` as the second argument to override the default `'auto'`. Use `'start'` and `'end'` on horizontal lists. Start is on the right in RTL. The other axis keeps its position.

## Read the progress

After mounting, `area.getScrollProgress()` returns `{ x, y }`. Each fraction runs from 0 at the start to 1 at the end. An axis without a scroll range or disabled by orientation returns 0. Read the value again when more rows load because the same offset now represents a smaller fraction of the list.

See the [API reference](https://coreui.io/scroll-area/docs/api/scroll-area/) for the complete list of options.

# Scroll Area Playground

> Choose when scrollbars appear and watch the thumb adapt to a changing list.

Choose **scroll** and move the pointer over the list. Scroll to reveal the track, then change **Hide delay** and try again. Choose **Short list** to compare **auto** and **always** without overflow. **Reset** restores eight items.

Use **Reserve space** to move the track beside the content and **RTL** to switch sides.

```html
<div class="d-flex flex-wrap align-items-center gap-3 mb-3">
  <label
    >Visibility<select class="form-select form-select-sm" id="mode">
      <option value="hover">hover</option>
      <option value="scroll">scroll</option>
      <option value="auto">auto</option>
      <option value="always">always</option>
    </select></label
  >
  <label
    >Hide delay<select class="form-select form-select-sm" id="delay">
      <option value="0">0 ms</option>
      <option value="300">300 ms</option>
      <option value="600" selected>600 ms</option>
      <option value="1200">1200 ms</option>
    </select></label
  >
  <label
    >Thumb length<select class="form-select form-select-sm" id="size">
      <option value="0">Automatic</option>
      <option value="24">24 px</option>
      <option value="48">48 px</option>
    </select></label
  >
  <label><input class="form-check-input" type="checkbox" id="drag" checked /> Drag thumb</label>
  <label><input class="form-check-input" type="checkbox" id="click" checked /> Click track</label>
  <button type="button" class="btn btn-outline-primary btn-sm" id="short">Short list</button>
  <label><input id="stable" class="form-check-input" type="checkbox" /> Reserve space</label>
  <label><input id="rtl" class="form-check-input" type="checkbox" /> RTL</label>
  <button id="add" class="btn btn-outline-primary btn-sm" type="button">Add item</button>
  <button id="reset" class="btn btn-outline-primary btn-sm" type="button">Reset</button>
</div>
<div class="scroll-area border rounded" id="queue" style="height: 10rem">
  <div class="scroll-area-viewport" role="group" aria-label="Queue" tabindex="0">
    <ol class="scroll-area-content py-2 mb-0" style="line-height: 2rem"></ol>
  </div>
</div>
```

```js
import { ScrollArea } from '@coreui/scroll-area'
import '@coreui/scroll-area/styles.css'

const root = document.querySelector('#queue')
const list = root.querySelector('ol')
const mode = document.querySelector('#mode')
const delay = document.querySelector('#delay')
const stable = document.querySelector('#stable')
const rtl = document.querySelector('#rtl')
const area = new ScrollArea(root, { orientation: 'vertical' })
const size = document.querySelector('#size')
const drag = document.querySelector('#drag')
const click = document.querySelector('#click')

function add() {
  const item = document.createElement('li')
  item.textContent = 'Task ' + (list.children.length + 1)
  list.append(item)
}

function reset() {
  list.replaceChildren()
  for (let i = 0; i < 8; i++) add()
  area.scrollToEdge('top')
}

mode.addEventListener('change', () => area.setVisibility(mode.value))
delay.addEventListener('change', () => area.setAutoHideDelay(Number(delay.value)))
size.addEventListener('change', () => {
  const length = Number(size.value)
  area.setThumbSizeLimits(length || 24, length)
})
drag.addEventListener('change', () => {
  if (drag.checked) area.enableThumbDrag()
  else area.disableThumbDrag()
})
click.addEventListener('change', () => {
  if (click.checked) area.enableTrackClick()
  else area.disableTrackClick()
})
stable.addEventListener('change', () => area.setScrollbarGutter(stable.checked ? 'stable' : 'overlay'))
rtl.addEventListener('change', () => {
  root.dir = rtl.checked ? 'rtl' : 'ltr'
})
document.querySelector('#short').addEventListener('click', () => {
  list.replaceChildren()
  add()
  add()
})
document.querySelector('#add').addEventListener('click', add)
document.querySelector('#reset').addEventListener('click', reset)
reset()
```

## Visibility

| Mode | When the scrollbar appears |
| --- | --- |
| `hover` (default) | On hover, keyboard focus, scrolling or dragging. |
| `scroll` | On scrolling or dragging. Hover and focus alone leave it hidden. |
| `auto` | Whenever content overflows on that axis. |
| `always` | On each enabled axis. A full, inactive thumb indicates that the content fits. |

For `hover` and `scroll`, `autoHideDelay` sets the wait before fading starts. The default is 600 ms. Zero removes the wait. The [fade duration](https://coreui.io/scroll-area/docs/guides/customizing/) is independent. System scrollbars follow device settings.

## Changing options

Use setters on the instance to keep the same viewport and listeners. For example, `area.setVisibility('scroll')` changes the mode and `area.setThumbSizeLimits(24, 48)` updates both limits together. Changing the threshold or layout establishes a new edge state without emitting edge events.

## Thumb size and interaction

Choose **auto** visibility and **48 px** for **Thumb length**. Add items to compare the fixed length with **Automatic**. The example sets both limits to the selected length. The default `minThumbSize` is 24 px and the minimum is capped at half the track. A `maxThumbSize` of 0 removes the upper limit. A positive maximum must be at least the minimum.

Turn off **Click track** to disable paging outside the thumb. Turn off **Drag thumb** to disable dragging independently. The `trackClick` and `thumbDrag` options leave wheel and keyboard scrolling available.

## Changing the content

Scroll Area remeasures after text edits, added or removed children and changes in size. A long word in a table cell can reveal a horizontal track even if the surrounding box stays the same size.

See [Orientation](https://coreui.io/scroll-area/docs/guides/orientation/) for horizontal and two-axis examples.

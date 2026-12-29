# Scroll Area Quickstart

> Make a list scroll vertically and keep its place in the tab order.

## Constrain the height

After [installation](https://coreui.io/scroll-area/docs/getting-started/installation/), give the root a height or place it in a bounded flex or grid layout. If it grows with the list, there is nothing to scroll. A flex child may need `min-height: 0`.

## Add the list

Give the root one direct viewport and the viewport one direct content element. Keep the list and its items together inside the content element.
With `vertical`, text must fit or wrap within the available width.

```html
<div id="Quickstart" class="scroll-area border rounded" style="height: 9rem">
  <div class="scroll-area-viewport" role="group" aria-label="Activity" tabindex="0">
    <div class="scroll-area-content">
      <ol class="mb-0 py-2" style="line-height: 2rem">
        <li>Draft created</li>
        <li>Images uploaded</li>
        <li>Review requested</li>
        <li>Revision submitted</li>
        <li>Changes approved</li>
        <li>Draft published</li>
      </ol>
    </div>
  </div>
</div>
```

```js
import { ScrollArea } from '@coreui/scroll-area'
import '@coreui/scroll-area/styles.css'

const root = document.querySelector('#Quickstart')
new ScrollArea(root, { orientation: 'vertical' })
```

## Try the scrollbar

Hover over the list, focus it with Tab or scroll its contents. The thumb appears while you interact.
By default, the tracks start fading out after 600 ms of inactivity once the pointer and focus leave. Change the wait with `autoHideDelay` or [try another visibility mode](https://coreui.io/scroll-area/docs/getting-started/playground/). Both fades take 150 ms by default and respect reduced motion.
Set `visibility: 'auto'` to keep them visible whenever the list overflows.

Change options on the same instance, for example with `area.setVisibility('auto')`. See the [playground](https://coreui.io/scroll-area/docs/getting-started/playground/). Dispose of the instance before removing the root.

Experiment with the settings in the [playground](https://coreui.io/scroll-area/docs/getting-started/playground/).

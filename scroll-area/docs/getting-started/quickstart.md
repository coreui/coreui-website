# Scroll Area Quickstart

> Make a list scroll vertically and keep its place in the tab order.

## Constrain the height

After [installation](https://coreui.io/scroll-area/docs/getting-started/installation/), give the root a height or place it in a bounded flex or grid layout. If it grows with the list, there is nothing to scroll. A flex child may need `min-height: 0`.

## Add the list

Put the list in a `<div>` and pass that `<div>` to `ScrollArea`. The viewport and the content element are generated around the list. The `scroll-area` class is optional and lets the root scroll natively until the script runs.
With `vertical`, text must fit or wrap within the available width.

```html
<div id="Quickstart" class="scroll-area border rounded" aria-label="Activity" style="height: 9rem">
  <ol class="mb-0 py-2" style="line-height: 2rem">
    <li>Draft created</li>
    <li>Images uploaded</li>
    <li>Review requested</li>
    <li>Revision submitted</li>
    <li>Changes approved</li>
    <li>Draft published</li>
  </ol>
</div>
```

```js
import { ScrollArea } from '@coreui/scroll-area'
import '@coreui/scroll-area/styles.css'

const root = document.querySelector('#Quickstart')
new ScrollArea(root, { orientation: 'vertical' })
```

## Add content later

Append to `area.content`, not to the root. Nodes added directly to the root sit beside the viewport and do not scroll. Call `dispose()` before replacing the contents of the root.

## Write the markup yourself

Write the viewport and the content element when the elements must stay in place, for example to make the list itself the content element.

```html
<div class="scroll-area" style="height: 9rem">
  <div class="scroll-area-viewport" role="group" aria-label="Activity" tabindex="0">
    <ol class="scroll-area-content">
      <li>Draft created</li>
      <li>Images uploaded</li>
    </ol>
  </div>
</div>
```

The markup is generated only in a plain `<div>`. A list, an element with a `role` or an editable element throws a `TypeError`.

In browsers without `moveBefore()`, such as Safari, moving an `iframe` reloads it. Write the markup yourself around embedded frames.

## Try the scrollbar

Hover over the list, focus it with Tab or scroll its contents. The thumb appears while you interact.
By default, the tracks start fading out after 600 ms of inactivity once the pointer and focus leave. Change the wait with `autoHideDelay` or [try another visibility mode](https://coreui.io/scroll-area/docs/getting-started/playground/). Both fades take 150 ms by default and respect reduced motion.
Set `visibility: 'auto'` to keep them visible whenever the list overflows.

Change options on the same instance, for example with `area.setVisibility('auto')`. See the [playground](https://coreui.io/scroll-area/docs/getting-started/playground/). Dispose of the instance before removing the root.

Experiment with the settings in the [playground](https://coreui.io/scroll-area/docs/getting-started/playground/).

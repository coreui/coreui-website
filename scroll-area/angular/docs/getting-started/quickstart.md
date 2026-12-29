# Angular Scroll Area Quickstart

> Make a list scroll vertically and keep its place in the tab order.

## Constrain the height

After [installation](https://coreui.io/scroll-area/angular/docs/getting-started/installation/), give the root a height or place it in a bounded flex or grid layout. If it grows with the list, there is nothing to scroll. A flex child may need `min-height: 0`.

## Add the list

Put the list inside `c-scroll-area`. The component manages the viewport and content wrapper.
With `vertical`, text must fit or wrap within the available width.

```ts
import { Component } from '@angular/core'
import { ScrollAreaComponent } from '@coreui/angular-scroll-area'
@Component({
  selector: 'docs-scroll-area-quickstart',
  imports: [ScrollAreaComponent],
  template: `<c-scroll-area
    ariaLabel="Activity"
    class="border rounded"
    style="height: 9rem"
    orientation="vertical"
    ><ol class="mb-0 py-2" style="line-height: 2rem">
      <li>Draft created</li>
      <li>Images uploaded</li>
      <li>Review requested</li>
      <li>Revision submitted</li>
      <li>Changes approved</li>
      <li>Draft published</li>
    </ol></c-scroll-area
  >`,
})
export class ScrollAreaQuickstartExample {}
```

## Try the scrollbar

Hover over the list, focus it with Tab or scroll its contents. The thumb appears while you interact.
By default, the tracks start fading out after 600 ms of inactivity once the pointer and focus leave. Change the wait with `autoHideDelay` or [try another visibility mode](https://coreui.io/scroll-area/angular/docs/getting-started/playground/). Both fades take 150 ms by default and respect reduced motion.
Set `visibility="auto"` to keep them visible whenever the list overflows.

The component keeps the viewport when its options change.

Experiment with the settings in the [playground](https://coreui.io/scroll-area/angular/docs/getting-started/playground/).

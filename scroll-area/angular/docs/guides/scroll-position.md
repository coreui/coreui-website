# Angular Scroll Area Scroll position

> Load more rows at the bottom, read the scroll position and return to the top.

## Infinite scroll

Scroll to the bottom to append ten older versions at a time, up to 50. The example uses local data. When fetching pages, ignore requests while a fetch is in progress and stop after the last page.

`(edgeReached)` fires when an edge comes within `overflowEdgeThreshold` pixels. `(edgeLeft)` fires when it moves farther away. The handler receives `top`, `bottom`, `start` or `end`. In RTL, `start` is on the right.

The first measurement is silent. Appending rows moves the bottom away from the viewport, so reaching it again can load another page. Make sure the first page fills the viewport with enough content to scroll.

Browsers can round the scroll range at different zoom levels. Once you scroll away from the start, Scroll Area treats the last CSS pixel as the end when reporting progress and edge events.

## Read the offset

The viewport owns the scroll position. The `(viewportScroll)` handler receives the native scroll event. Read `scrollTop` or `scrollLeft` in the handler. This example rounds the vertical offset for display.

```ts
import { Component, signal } from '@angular/core'
import { ScrollAreaComponent } from '@coreui/angular-scroll-area'
@Component({
  selector: 'docs-scroll-area-position',
  imports: [ScrollAreaComponent],
  template: ` <c-scroll-area
      #area
      ariaLabel="History"
      orientation="vertical"
      class="border rounded"
      style="height: 8rem"
      (edgeReached)="$event === 'bottom' && loadMore()"
      (viewportScroll)="measure(area)"
      (edgeLeft)="measure(area)"
    >
      <ul class="mb-0">
        @for (version of versions.slice(0, count()); track version) {
          <li>Version {{ version }}</li>
        }
      </ul>
    </c-scroll-area>
    <button class="btn btn-primary btn-sm mt-2" type="button" (click)="area.scrollToEdge('top')">
      Back to top
    </button>
    <button
      class="btn btn-outline-primary btn-sm ms-2 mt-2"
      type="button"
      (click)="area.scrollToEdge('bottom')"
    >
      Go to bottom
    </button>
    <span class="ms-2">{{ progress() }}%</span>
    <span class="ms-2">{{ offset() }} px</span>
    <span class="ms-2" role="status">{{ count() }} of 50</span>`,
})
export class ScrollAreaPositionExample {
  readonly versions = Array.from({ length: 50 }, (_, i) => 50 - i)
  readonly count = signal(10)
  loadMore() {
    this.count.update((value) => Math.min(value + 10, 50))
  }
  readonly offset = signal(0)
  readonly progress = signal(0)
  measure(area: ScrollAreaComponent) {
    this.progress.set(Math.round(area.getScrollProgress().y * 100))
    this.offset.set(Math.round(area.viewport.scrollTop))
  }
}
```

## Move the viewport

Call `area.scrollToEdge('top')` to return to the beginning. **Go to bottom** scrolls to the last loaded row, which can load another page. Pass `'smooth'` or `'instant'` as the second argument to override the default `'auto'`. Use `'start'` and `'end'` on horizontal lists. Start is on the right in RTL. The other axis keeps its position.

## Read the progress

After mounting, `area.getScrollProgress()` returns `{ x, y }`. Each fraction runs from 0 at the start to 1 at the end. An axis without a scroll range or disabled by orientation returns 0. Read the value again when more rows load because the same offset now represents a smaller fraction of the list.

See the [API reference](https://coreui.io/scroll-area/angular/docs/api/scroll-area/) for the complete list of options.

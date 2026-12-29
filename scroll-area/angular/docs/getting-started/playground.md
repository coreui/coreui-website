# Angular Scroll Area Playground

> Choose when scrollbars appear and watch the thumb adapt to a changing list.

Choose **scroll** and move the pointer over the list. Scroll to reveal the track, then change **Hide delay** and try again. Choose **Short list** to compare **auto** and **always** without overflow. **Reset** restores eight items.

Use **Reserve space** to move the track beside the content and **RTL** to switch sides.

```ts
import { Component, signal } from '@angular/core'
import { ScrollAreaComponent } from '@coreui/angular-scroll-area'
@Component({
  selector: 'docs-scroll-area-playground',
  imports: [ScrollAreaComponent],
  template: ` <div class="d-flex flex-wrap align-items-center gap-3 mb-3">
      <label
        >Visibility<select
          class="form-select form-select-sm"
          #mode
          (change)="visibility.set(modes[mode.selectedIndex])"
        >
          <option value="hover">hover</option>
          <option value="scroll">scroll</option>
          <option value="auto">auto</option>
          <option value="always">always</option>
        </select></label
      >
      <label
        >Hide delay<select
          class="form-select form-select-sm"
          #delaySelect
          [value]="delay()"
          (change)="delay.set(+delaySelect.value)"
        >
          <option value="0">0 ms</option>
          <option value="300">300 ms</option>
          <option value="600">600 ms</option>
          <option value="1200">1200 ms</option>
        </select></label
      >
      <label
        >Thumb length<select
          class="form-select form-select-sm"
          #lengthSelect
          (change)="size.set(+lengthSelect.value)"
        >
          <option value="0">Automatic</option>
          <option value="24">24 px</option>
          <option value="48">48 px</option>
        </select></label
      >
      <label
        ><input
          class="form-check-input"
          type="checkbox"
          #dragToggle
          [checked]="drag()"
          (change)="drag.set(dragToggle.checked)"
        />
        Drag thumb</label
      >
      <label
        ><input
          class="form-check-input"
          type="checkbox"
          #clickToggle
          [checked]="clickTrack()"
          (change)="clickTrack.set(clickToggle.checked)"
        />
        Click track</label
      >
      <button type="button" class="btn btn-outline-primary btn-sm" (click)="items.set([1, 2])">
        Short list
      </button>
      <label
        ><input
          #reserve
          class="form-check-input"
          type="checkbox"
          (change)="stable.set(reserve.checked)"
        />
        Reserve space</label
      >
      <label
        ><input
          #direction
          class="form-check-input"
          type="checkbox"
          (change)="rtl.set(direction.checked)"
        />
        RTL</label
      >
      <button class="btn btn-outline-primary btn-sm" type="button" (click)="add()">Add item</button>
      <button class="btn btn-outline-primary btn-sm" type="button" (click)="reset()">Reset</button>
    </div>
    <c-scroll-area
      ariaLabel="Queue"
      [visibility]="visibility()"
      [autoHideDelay]="delay()"
      [minThumbSize]="size() || 24"
      [maxThumbSize]="size()"
      [thumbDrag]="drag()"
      [trackClick]="clickTrack()"
      [attr.dir]="rtl() ? 'rtl' : 'ltr'"
      orientation="vertical"
      [scrollbarGutter]="stable() ? 'stable' : 'overlay'"
      class="border rounded"
      style="height:10rem"
    >
      <ol class="py-2 mb-0" style="line-height:2rem">
        @for (i of items(); track i) {
          <li>Task {{ i }}</li>
        }
      </ol>
    </c-scroll-area>`,
})
export class ScrollAreaPlaygroundExample {
  readonly modes = ['hover', 'scroll', 'auto', 'always'] as const
  readonly visibility = signal<(typeof this.modes)[number]>('hover')
  readonly delay = signal(600)
  readonly size = signal(0)
  readonly drag = signal(true)
  readonly clickTrack = signal(true)
  readonly rtl = signal(false)
  readonly stable = signal(false)
  readonly items = signal(Array.from({ length: 8 }, (_, i) => i + 1))
  add() {
    this.items.update((items) => [...items, items.length + 1])
  }
  reset() {
    this.items.set(Array.from({ length: 8 }, (_, i) => i + 1))
  }
}
```

## Visibility

| Mode | When the scrollbar appears |
| --- | --- |
| `hover` (default) | On hover, keyboard focus, scrolling or dragging. |
| `scroll` | On scrolling or dragging. Hover and focus alone leave it hidden. |
| `auto` | Whenever content overflows on that axis. |
| `always` | On each enabled axis. A full, inactive thumb indicates that the content fits. |

For `hover` and `scroll`, `autoHideDelay` sets the wait before fading starts. The default is 600 ms. Zero removes the wait. The [fade duration](https://coreui.io/scroll-area/angular/docs/guides/customizing/) is independent. System scrollbars follow device settings.

## Changing options

Bind `visibility` and `autoHideDelay` to component state. The viewport stays mounted when options change.

## Thumb size and interaction

Choose **auto** visibility and **48 px** for **Thumb length**. Add items to compare the fixed length with **Automatic**. The example sets both limits to the selected length. The default `minThumbSize` is 24 px and the minimum is capped at half the track. A `maxThumbSize` of 0 removes the upper limit. A positive maximum must be at least the minimum.

Turn off **Click track** to disable paging outside the thumb. Turn off **Drag thumb** to disable dragging independently. The `trackClick` and `thumbDrag` options leave wheel and keyboard scrolling available.

## Changing the content

Scroll Area remeasures after text edits, added or removed children and changes in size. A long word in a table cell can reveal a horizontal track even if the surrounding box stays the same size.

See [Orientation](https://coreui.io/scroll-area/angular/docs/guides/orientation/) for horizontal and two-axis examples.

# Scroll Area ScrollArea

> Options, events and access to the scrolling element in JavaScript.

```ts
import { ScrollArea } from '@coreui/scroll-area'

const area = ScrollArea.getOrCreateInstance(root, { orientation: 'vertical' })
```

## Options

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `autoHideDelay` | `number` | `600` | Delay in milliseconds before hover or scroll tracks start fading out. Accepts values from 0 to 2147483647. |
| `maxThumbSize` | `number` | `0` | Maximum thumb length in pixels. Zero removes the upper limit. A positive maximum must be at least minThumbSize. |
| `minThumbSize` | `number` | `24` | Minimum thumb length in pixels, capped at half the track on short tracks. |
| `orientation` | `'vertical' \| 'horizontal' \| 'both'` | `both` | Enable the specified axes. The other axis is hidden in a single-axis layout. |
| `overflowEdgeThreshold` | `number` | `0` | Show each edge attribute when the remaining distance exceeds this number of pixels. Use a finite, non-negative value. |
| `scrollbarGutter` | `'overlay' \| 'stable'` | `overlay` | Use `stable` to reserve space for each enabled custom scrollbar, even while hidden. With `overlay`, tracks sit over the content. |
| `thumbDrag` | `boolean` | `true` | Allow dragging the thumb. |
| `trackClick` | `boolean` | `true` | Scroll one viewport when the track outside the thumb is clicked. |
| `visibility` | `'hover' \| 'scroll' \| 'auto' \| 'always'` | `hover` | Choose hover, scroll, auto or always. |

Options passed at creation take precedence over `data-coreui-min-thumb-size`, `data-coreui-max-thumb-size`, `data-coreui-thumb-drag`, `data-coreui-track-click`, `data-coreui-visibility`, `data-coreui-auto-hide-delay`, `data-coreui-orientation`, `data-coreui-overflow-edge-threshold` and `data-coreui-scrollbar-gutter`. Use `true` or `false` for thumb dragging and track clicks, and a non-negative number of pixels for the threshold.

## Instance

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `HTMLElement` | - | The element that holds the scrolled children. Add and remove content here. |
| `viewport` | `HTMLElement` | - | The native scrolling element. Use its `scrollTop`, `scrollLeft` and `scrollTo()`. |
| `getOrCreateInstance` | `(root: HTMLElement, options?: ScrollAreaOptions) => ScrollArea` | - | Return the existing instance or create one. Options apply only at creation. |
| `constructor` | `(root: HTMLElement, options?: ScrollAreaOptions) => ScrollArea` | - | Create a scroll area on a plain div or on a root with its own viewport and content element. |
| `getScrollProgress` | `() => { x: number; y: number; }` | - | Return logical x and y fractions from 0 to 1. Inactive axes return 0. |
| `scrollToEdge` | `(edge: ScrollAreaEdge, behavior?: ScrollBehavior) => void` | - | Scroll to top, bottom, start or end on one axis. The optional behavior is auto, instant or smooth. |
| `setOrientation` | `(value: NonNullable<ScrollAreaOptions['orientation']>) => void` | - | Change the enabled axes without replacing the viewport. |
| `setScrollbarGutter` | `(value: NonNullable<ScrollAreaOptions['scrollbarGutter']>) => void` | - | Switch between overlay and stable spacing. |
| `setOverflowEdgeThreshold` | `(value: number) => void` | - | Change the edge threshold in pixels without firing edge events. |
| `setThumbSizeLimits` | `(min: number, max: number) => void` | - | Apply the minimum and maximum lengths together in pixels. Zero disables the maximum. |
| `setMinThumbSize` | `(value: number) => void` | - | Change the minimum thumb length in pixels. |
| `setMaxThumbSize` | `(value: number) => void` | - | Change the maximum thumb length in pixels. Zero removes the limit. |
| `setVisibility` | `(value: NonNullable<ScrollAreaOptions['visibility']>) => void` | - | Switch between hover, scroll, auto and always. |
| `setAutoHideDelay` | `(value: number) => void` | - | Change the delay before tracks start fading out, in milliseconds. |
| `enableThumbDrag` | `() => void` | - | Allow dragging the thumb. |
| `disableThumbDrag` | `() => void` | - | Stop dragging and ignore thumb presses. |
| `enableTrackClick` | `() => void` | - | Allow clicks on the track to scroll one page. |
| `disableTrackClick` | `() => void` | - | Ignore track clicks while preserving wheel and touch scrolling. |
| `update` | `() => void` | - | Measure immediately, for example after a stylesheet changes the scroll range without a resize or DOM mutation. |
| `dispose` | `() => void` | - | Disconnect observers, remove the tracks and any generated markup and return the root to its state before the start. |

`ScrollArea.getOrCreateInstance()` is a static method. Calling it again leaves the existing options in place. The constructor throws a `TypeError` on duplicate initialization, invalid options, incomplete markup or a root other than a plain `<div>` without markup of its own. It throws before changing the page. Calling `dispose()` twice is safe. See [Write the markup yourself](https://coreui.io/scroll-area/docs/getting-started/quickstart/#write-the-markup-yourself).

Use the setters above to update a live area. Use `setThumbSizeLimits(min, max)` when the two new limits would conflict with the old ones. An invalid change leaves the previous setting in place. See [Thumb size and interaction](https://coreui.io/scroll-area/docs/getting-started/playground/#thumb-size-and-interaction).

## Events

Listen for the native `scroll` event on `area.viewport`. Remove your own listeners before teardown. See [Scroll position](https://coreui.io/scroll-area/docs/guides/scroll-position/).

## Edge events

`edgeReached.coreui.scroll-area` fires when an edge comes within `overflowEdgeThreshold` pixels. `edgeLeft.coreui.scroll-area` fires when it moves farther away. Listen on the root and read `event.detail.edge` for `top`, `bottom`, `start` or `end`. In RTL, `start` is on the right.

Each crossing fires once. Initial measurement and axes without overflow are silent. Resizing or editing content can also cross the threshold. These events do not bubble. See [Infinite scroll](https://coreui.io/scroll-area/docs/guides/scroll-position/#infinite-scroll).

## Layout changes

Changes to the size, text, child elements and inherited `dir` are measured automatically. Use `update()` when an external stylesheet changes the scroll range without a resize or DOM mutation. See [Right to left](https://coreui.io/scroll-area/docs/guides/rtl/) and [Customizing](https://coreui.io/scroll-area/docs/guides/customizing/).

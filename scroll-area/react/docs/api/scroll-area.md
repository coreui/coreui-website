# React Scroll Area CScrollArea

> Options, events and access to the scrolling element in React.

## Component

```jsx
import { CScrollArea } from '@coreui/react-scroll-area'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | - | Accessible name for the viewport. |
| `ariaLabelledby` | `string` | - | IDs of the elements that name the viewport. Takes precedence over a direct label. |
| `autoHideDelay` | `number` | `600` | Delay in milliseconds before hover or scroll tracks start fading out. Accepts values from 0 to 2147483647. |
| `maxThumbSize` | `number` | `0` | Maximum thumb length in pixels. Zero removes the upper limit. A positive maximum must be at least minThumbSize. |
| `minThumbSize` | `number` | `24` | Minimum thumb length in pixels, capped at half the track on short tracks. |
| `onEdgeLeft` | `((edge: ScrollAreaEdge) => void)` | - | Fires when the distance from an edge exceeds the threshold. Receives top, bottom, start or end. |
| `onEdgeReached` | `((edge: ScrollAreaEdge) => void)` | - | Fires when the distance to an edge drops to or below the threshold. Receives top, bottom, start or end. |
| `onScroll` | `((event: Event) => void)` | - | Receives the original scroll event from the viewport. |
| `orientation` | `'vertical' \| 'horizontal' \| 'both'` | `both` | Enable the specified axes. The other axis is hidden in a single-axis layout. |
| `overflowEdgeThreshold` | `number` | `0` | Show each edge attribute when the remaining distance exceeds this number of pixels. Use a finite, non-negative value. |
| `scrollbarGutter` | `'overlay' \| 'stable'` | `overlay` | Use `stable` to reserve space for each enabled custom scrollbar, even while hidden. With `overlay`, tracks sit over the content. |
| `thumbDrag` | `boolean` | `true` | Allow dragging the thumb. |
| `trackClick` | `boolean` | `true` | Scroll one viewport when the track outside the thumb is clicked. |
| `visibility` | `'hover' \| 'scroll' \| 'auto' \| 'always'` | `hover` | Choose hover, scroll, auto or always. |

## Accessing the viewport

Pass a `ref` created with `useRef<ScrollAreaHandle>(null)` to `CScrollArea`.
Once mounted, `area.current.viewport` is the scrolling element. Use its native `scrollTo()` and `scrollBy()` methods. See [Scroll position](https://coreui.io/scroll-area/react/docs/guides/scroll-position/).

Call `area.current.update()` for an immediate measurement after a layout change.

## Reference methods

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `viewport` | `HTMLElement` | - | The native scrolling element. Use its `scrollTop`, `scrollLeft` and `scrollTo()`. |
| `getScrollProgress` | `() => { x: number; y: number; }` | - | Return logical x and y fractions from 0 to 1. Inactive axes return 0. |
| `scrollToEdge` | `(edge: ScrollAreaEdge, behavior?: ScrollBehavior) => void` | - | Scroll to top, bottom, start or end on one axis. The optional behavior is auto, instant or smooth. |
| `update` | `() => void` | - | Measure immediately, for example after a stylesheet changes the scroll range without a resize or DOM mutation. |

Use the component props to update options on the same instance. See [Thumb size and interaction](https://coreui.io/scroll-area/react/docs/getting-started/playground/#thumb-size-and-interaction).

## Edge events

`onEdgeReached` fires when an edge comes within `overflowEdgeThreshold` pixels. `onEdgeLeft` fires when it moves farther away. The handler receives `top`, `bottom`, `start` or `end`. In RTL, `start` is on the right.

Each crossing fires once. Initial measurement and axes without overflow are silent. Resizing or editing content can also cross the threshold. See [Infinite scroll](https://coreui.io/scroll-area/react/docs/guides/scroll-position/#infinite-scroll).

## Layout changes

Changes to the size, text, child elements and inherited `dir` are measured automatically. Use `update()` when an external stylesheet changes the scroll range without a resize or DOM mutation. See [Right to left](https://coreui.io/scroll-area/react/docs/guides/rtl/) and [Customizing](https://coreui.io/scroll-area/react/docs/guides/customizing/).

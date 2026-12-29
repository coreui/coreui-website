# React Scroll Area Scroll position

> Load more rows at the bottom, read the scroll position and return to the top.

## Infinite scroll

Scroll to the bottom to append ten older versions at a time, up to 50. The example uses local data. When fetching pages, ignore requests while a fetch is in progress and stop after the last page.

`onEdgeReached` fires when an edge comes within `overflowEdgeThreshold` pixels. `onEdgeLeft` fires when it moves farther away. The handler receives `top`, `bottom`, `start` or `end`. In RTL, `start` is on the right.

The first measurement is silent. Appending rows moves the bottom away from the viewport, so reaching it again can load another page. Make sure the first page fills the viewport with enough content to scroll.

Browsers can round the scroll range at different zoom levels. Once you scroll away from the start, Scroll Area treats the last CSS pixel as the end when reporting progress and edge events.

## Read the offset

The viewport owns the scroll position. The `onScroll` handler receives the native scroll event. Read `scrollTop` or `scrollLeft` in the handler. This example rounds the vertical offset for display.

```html
import { CScrollArea, type ScrollAreaHandle } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'
import { useRef, useState } from 'react'
export function ScrollAreaPositionExample() {
  const area = useRef<ScrollAreaHandle>(null)
  const [count, setCount] = useState(10)
  const [offset, setOffset] = useState(0)
  const [progress, setProgress] = useState(0)
  function measure() {
    const handle = area.current!
    setOffset(Math.round(handle.viewport.scrollTop))
    setProgress(Math.round(handle.getScrollProgress().y * 100))
  }
  return (
    <>
      <CScrollArea
        ref={area}
        ariaLabel="History"
        orientation="vertical"
        className="border rounded"
        style={{ height: '8rem' }}
        onEdgeReached={(edge) => {
          if (edge === 'bottom') setCount((previous) => Math.min(previous + 10, 50))
        }}
        onScroll={measure}
        onEdgeLeft={measure}
      >
        <ul className="mb-0">
          {Array.from({ length: count }, (_, i) => (
            <li key={i}>Version {50 - i}</li>
          ))}
        </ul>
      </CScrollArea>
      <button
        className="btn btn-primary btn-sm mt-2"
        type="button"
        onClick={() => area.current?.scrollToEdge('top')}
      >
        Back to top
      </button>
      <button
        type="button"
        className="btn btn-outline-primary btn-sm ms-2 mt-2"
        onClick={() => area.current?.scrollToEdge('bottom')}
      >
        Go to bottom
      </button>
      <span className="ms-2">{progress}%</span>
      <span className="ms-2">{offset} px</span>
      <span className="ms-2" role="status">
        {count} of 50
      </span>
    </>
  )
}
```

## Move the viewport

Call `area.current.scrollToEdge('top')` to return to the beginning. **Go to bottom** scrolls to the last loaded row, which can load another page. Pass `'smooth'` or `'instant'` as the second argument to override the default `'auto'`. Use `'start'` and `'end'` on horizontal lists. Start is on the right in RTL. The other axis keeps its position.

## Read the progress

After mounting, `area.current.getScrollProgress()` returns `{ x, y }`. Each fraction runs from 0 at the start to 1 at the end. An axis without a scroll range or disabled by orientation returns 0. Read the value again when more rows load because the same offset now represents a smaller fraction of the list.

See the [API reference](https://coreui.io/scroll-area/react/docs/api/scroll-area/) for the complete list of options.

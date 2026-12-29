# React Scroll Area Playground

> Choose when scrollbars appear and watch the thumb adapt to a changing list.

Choose **scroll** and move the pointer over the list. Scroll to reveal the track, then change **Hide delay** and try again. Choose **Short list** to compare **auto** and **always** without overflow. **Reset** restores eight items.

Use **Reserve space** to move the track beside the content and **RTL** to switch sides.

```html
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'
import { useState } from 'react'

export function ScrollAreaPlaygroundExample() {
  const [visibility, setVisibility] = useState<'hover' | 'scroll' | 'auto' | 'always'>('hover')
  const [size, setSize] = useState(0)
  const [drag, setDrag] = useState(true)
  const [click, setClick] = useState(true)
  const [delay, setDelay] = useState(600)
  const [rtl, setRtl] = useState(false)
  const [stable, setStable] = useState(false)
  const [count, setCount] = useState(8)
  return (
    <>
      <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
        <label>
          Visibility
          <select
            className="form-select form-select-sm"
            value={visibility}
            onChange={(event) => setVisibility(event.target.value as typeof visibility)}
          >
            <option value="hover">hover</option>
            <option value="scroll">scroll</option>
            <option value="auto">auto</option>
            <option value="always">always</option>
          </select>
        </label>
        <label>
          Hide delay
          <select
            className="form-select form-select-sm"
            value={delay}
            onChange={(event) => setDelay(Number(event.target.value))}
          >
            <option value="0">0 ms</option>
            <option value="300">300 ms</option>
            <option value="600">600 ms</option>
            <option value="1200">1200 ms</option>
          </select>
        </label>
        <label>
          Thumb length
          <select
            className="form-select form-select-sm"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          >
            <option value="0">Automatic</option>
            <option value="24">24 px</option>
            <option value="48">48 px</option>
          </select>
        </label>
        <label>
          <input
            className="form-check-input"
            type="checkbox"
            checked={drag}
            onChange={(e) => setDrag(e.target.checked)}
          />{' '}
          Drag thumb
        </label>
        <label>
          <input
            className="form-check-input"
            type="checkbox"
            checked={click}
            onChange={(e) => setClick(e.target.checked)}
          />{' '}
          Click track
        </label>
        <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => setCount(2)}>
          Short list
        </button>
        <label>
          <input
            className="form-check-input"
            type="checkbox"
            checked={stable}
            onChange={(event) => setStable(event.target.checked)}
          />{' '}
          Reserve space
        </label>
        <label>
          <input
            className="form-check-input"
            type="checkbox"
            checked={rtl}
            onChange={(event) => setRtl(event.target.checked)}
          />{' '}
          RTL
        </label>
        <button
          className="btn btn-outline-primary btn-sm"
          type="button"
          onClick={() => setCount(count + 1)}
        >
          Add item
        </button>
        <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => setCount(8)}>
          Reset
        </button>
      </div>
      <CScrollArea
        ariaLabel="Queue"
        visibility={visibility}
        autoHideDelay={delay}
        minThumbSize={size || 24}
        maxThumbSize={size}
        thumbDrag={drag}
        trackClick={click}
        dir={rtl ? 'rtl' : 'ltr'}
        orientation="vertical"
        scrollbarGutter={stable ? 'stable' : 'overlay'}
        className="border rounded"
        style={{ height: '10rem' }}
      >
        <ol className="py-2 mb-0" style={{ lineHeight: '2rem' }}>
          {Array.from({ length: count }, (_, i) => (
            <li key={i}>Task {i + 1}</li>
          ))}
        </ol>
      </CScrollArea>
    </>
  )
}
```

## Visibility

| Mode | When the scrollbar appears |
| --- | --- |
| `hover` (default) | On hover, keyboard focus, scrolling or dragging. |
| `scroll` | On scrolling or dragging. Hover and focus alone leave it hidden. |
| `auto` | Whenever content overflows on that axis. |
| `always` | On each enabled axis. A full, inactive thumb indicates that the content fits. |

For `hover` and `scroll`, `autoHideDelay` sets the wait before fading starts. The default is 600 ms. Zero removes the wait. The [fade duration](https://coreui.io/scroll-area/react/docs/guides/customizing/) is independent. System scrollbars follow device settings.

## Changing options

Bind `visibility` and `autoHideDelay` to component state. The viewport stays mounted when options change.

## Thumb size and interaction

Choose **auto** visibility and **48 px** for **Thumb length**. Add items to compare the fixed length with **Automatic**. The example sets both limits to the selected length. The default `minThumbSize` is 24 px and the minimum is capped at half the track. A `maxThumbSize` of 0 removes the upper limit. A positive maximum must be at least the minimum.

Turn off **Click track** to disable paging outside the thumb. Turn off **Drag thumb** to disable dragging independently. The `trackClick` and `thumbDrag` options leave wheel and keyboard scrolling available.

## Changing the content

Scroll Area remeasures after text edits, added or removed children and changes in size. A long word in a table cell can reveal a horizontal track even if the surrounding box stays the same size.

See [Orientation](https://coreui.io/scroll-area/react/docs/guides/orientation/) for horizontal and two-axis examples.

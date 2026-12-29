# React Virtual Scroller Component

> React Virtual Scroller renders only the children near its viewport, so a list of thousands of rows costs only the rows on screen, while the scrollbar keeps the height of the whole list.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

`CVirtualScroller` mounts only the children near its viewport: the ones in view and half of `visibleItems` more on each side. The rest stay unmounted, and spacers in their place keep the scrollbar at the height of the whole list. Every child is measured once it renders, and again when the list gets another width, so rows of different heights keep their offsets; the viewport is as tall as its first `visibleItems` children (10 by default).

The data itself is not loaded in parts — all children are passed at once and only their rendering is deferred.

`activeIndex` keeps one child in the DOM wherever the list is scrolled, and when it changes the scroller scrolls the least it takes to show it — this is how a keyboard-driven list keeps its highlighted row reachable. After a change of width, such as a rotated phone, the active child stays in view if it was in view before. Otherwise the child that holds the focus does, and with neither of them in view the first child in view keeps its place. `onScroll` reports the position, counted from 1, of the first child in view.

## Virtual scroll (10000 Items)

```html
import React, { useState } from 'react'
import { CVirtualScroller } from '@coreui/react-pro'

export const VirtualScrollerExample = () => {
  const [, setIndex] = useState(0)
  return (
    <CVirtualScroller
      className="border p-4 rounded"
      visibleItems={20}
      onScroll={(currentItemIndex) => setIndex(currentItemIndex)}
    >
      {Array.from({ length: 10_000 }, (_, i) => (
        <div key={i}>Option {i + 1}</div>
      ))}
    </CVirtualScroller>
  )
}
```

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CVirtualScroller /&gt;](./api/#cvirtualscroller)

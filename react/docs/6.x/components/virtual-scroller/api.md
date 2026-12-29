# React Virtual Scroller Component API

> Explore the API reference for the React Virtual Scroller component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CVirtualScroller

```jsx
import { CVirtualScroller } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activeIndex` | `number` | - | The index of the child kept in the DOM wherever the list is scrolled. When it changes, the React Virtual Scroller component scrolls the least it takes to show that child. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `onScroll` | `((currentItemIndex: number) => void)` | - | Callback fired when the list scrolls, with the position of the first child in view, counted from 1. |
| `visibleItems` | `number` | `10` | The number of children the viewport shows. The height of the viewport is measured from them. |

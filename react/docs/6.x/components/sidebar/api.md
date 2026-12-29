# React Sidebar Component API

> Explore the API reference for the React Sidebar component and discover how to effectively utilize its props for customization.

## CSidebar

```jsx
import { CSidebar } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the component. |
| `colorScheme` | `'dark' \| 'light'` | - | Pin the sidebar to one color scheme whatever the page uses, so a dark navigation column can sit on a light page. |
| `defaultShow` | `boolean` | - | The initial state of an uncontrolled sidebar from the `lg` breakpoint up — read once on mount. Defaults to shown, or to closed for an `overlaid` sidebar. |
| `defaultShowMobile` | `boolean` | - | The initial state of an uncontrolled sidebar below the `lg` breakpoint — read once on mount. Defaults to closed. |
| `narrow` | `boolean` | - | Make sidebar narrow. |
| `onHide` | `(() => void)` | - | Callback fired when a measurement after mount finds the sidebar outside the viewport. It follows what is on screen, not the `show` request, and does not fire on mount. |
| `onInViewportChange` | `((inViewport: boolean) => void)` | - | Callback fired when the sidebar enters or leaves the viewport — the sidebar is off-canvas on narrow screens, so this reports whether it is on screen, not the `show` state. |
| `onShow` | `(() => void)` | - | Callback fired when the sidebar is measured inside the viewport: on mount, on resize and after its transition. It follows what is on screen, not the `show` request. |
| `onShowChange` | `((show: boolean) => void)` | - | Callback fired when the sidebar requests a change of `show`: Escape, a click on the backdrop or on a navigation link of an open `overlaid` sidebar, and the viewport narrowing below `lg` while it is open. In controlled mode update `show` yourself, or the sidebar stays as it is. |
| `onShowMobileChange` | `((show: boolean) => void)` | - | Callback fired when the sidebar requests a change of `showMobile`: Escape, a click on the backdrop or on a navigation link, and the viewport widening to `lg` while it is open. In controlled mode update `showMobile` yourself, or the sidebar stays as it is. |
| `onVisibleChange` | `((visible: boolean) => void)` | - | Event emitted after visibility of component changed. |
| `overlaid` | `boolean` | - | Set sidebar to overlaid variant: closed by default and, when shown, a modal panel over the page at every width, with a transparent backdrop from the `lg` breakpoint up. |
| `placement` | `'start' \| 'end'` | - | Components placement, there’s no default placement. |
| `position` | `"fixed" \| "sticky"` | - | Place sidebar in non-static positions. |
| `show` | `boolean` | - | Control the sidebar from the `lg` breakpoint up: shown in the page layout or hidden, or, for an `overlaid` sidebar, open over the page or closed. Below `lg` the sidebar follows `showMobile`. |
| `showMobile` | `boolean` | - | Control the sidebar below the `lg` breakpoint, where it opens over the page as a modal dialog. Widening the viewport to `lg` closes it and calls `onShowMobileChange(false)`. |
| `size` | `"sm" \| "lg" \| "xl"` | - | Size the component small, large, or extra large. |
| `unfoldable` | `boolean` | - | Expand narrowed sidebar on hover. |
| `visible` | `boolean` | - | Toggle the visibility of sidebar component. Sets the starting state from the `lg` breakpoint up; a later change sets the state of the current width only. |

## CSidebarBrand

```jsx
import { CSidebarBrand } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `(ElementType & "symbol") \| (ElementType & "object") \| (ElementType & "a") \| (ElementType & "slot") \| (ElementType & "style") \| ... 175 more ...` | `a` | Component used for the root node. Either a string to use a HTML element or a component. |
| `className` | `string` | - | A string of all className you want applied to the component. |

## CSidebarFooter

```jsx
import { CSidebarFooter } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the component. |

## CSidebarHeader

```jsx
import { CSidebarHeader } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the component. |

## CSidebarNav

```jsx
import { CSidebarNav } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `(ElementType & "symbol") \| (ElementType & "object") \| (ElementType & "ul") \| (ElementType & "slot") \| (ElementType & "style") \| ... 175 more ...` | `ul` | Component used for the root node. Either a string to use a HTML element or a component. |
| `className` | `string` | - | A string of all className you want applied to the component. |
| `compact` | `boolean` | - | Make navigation more compact by cutting link padding in half. |
| `variant` | `"tree"` | - | Sets the navigation variant. |

## CSidebarToggler

```jsx
import { CSidebarToggler } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the component. |

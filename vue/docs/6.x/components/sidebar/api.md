# Vue Sidebar Component API

> Explore the API reference for the Vue Sidebar component and discover how to effectively utilize its props for customization.

## CSidebar

```jsx
import { CSidebar } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `colorScheme` | `string` | `undefined` | Pin the sidebar to one color scheme whatever the page uses, so a dark navigation column can sit on a light page. |
| `narrow` | `boolean` | - | Make sidebar narrow. |
| `overlaid` | `boolean` | - | Set sidebar to overlaid variant: closed by default and, when shown, a modal panel over the page at every width, with a transparent backdrop from the `lg` breakpoint up. |
| `placement` | `string` | `undefined` | Components placement, there’s no default placement. |
| `position` | `string` | - | Place sidebar in non-static positions. |
| `show` | `boolean` | `undefined` | Control the sidebar from the `lg` breakpoint up: shown in the page layout or hidden, or, for an `overlaid` sidebar, open over the page or closed. Defaults to shown, or to closed for an `overlaid` sidebar. Below `lg` the sidebar follows `showMobile`. |
| `showMobile` | `boolean` | `undefined` | Control the sidebar below the `lg` breakpoint, where it opens over the page as a modal dialog. Defaults to closed. Widening the viewport to `lg` closes it and emits `update:showMobile` with `false`. |
| `size` | `string` | - | Size the component small, large, or extra large. |
| `unfoldable` | `boolean` | - | Expand narrowed sidebar on hover. |
| `visible` | `boolean` | `undefined` | Toggle the visibility of sidebar component. Sets the starting state from the `lg` breakpoint up; a later change sets the state of the current width only. |

### Events

| Name | Description |
| --- | --- |
| `hide` | Callback fired when a measurement after mount finds the sidebar outside the viewport. It follows what is on screen, not the `show` request, and does not fire on mount. |
| `in-viewport-change` | Event emitted when the sidebar enters or leaves the viewport — the sidebar is off-canvas on narrow screens, so this reports whether it is on screen, not the `show` state. |
| `show` | Callback fired when the sidebar is measured inside the viewport: on mount, on resize and after its transition. It follows what is on screen, not the `show` request. |
| `update:show` | Callback fired when the sidebar requests a change of `show`: Escape, a click on the backdrop or a navigation link of an open `overlaid` sidebar, and the viewport narrowing below `lg` while it is open. When `show` is bound with `v-model`, update it yourself, or the sidebar stays as it is. |
| `update:showMobile` | Callback fired when the sidebar requests a change of `showMobile`: Escape, a click on the backdrop or a navigation link, and the viewport widening to `lg` while it is open. When `showMobile` is bound with `v-model`, update it yourself, or the sidebar stays as it is. |
| `visible-change` | Event emitted after visibility of component changed. |

## CSidebarBrand

```jsx
import { CSidebarBrand } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'div'` | Component used for the root node. Either a string to use a HTML element or a component. |
| `href` | `string` | - | The href attribute specifies the URL of the page the link goes to. |

## CSidebarFooter

```jsx
import { CSidebarFooter } from '@coreui/vue'
```

## CSidebarHeader

```jsx
import { CSidebarHeader } from '@coreui/vue'
```

## CSidebarNav

```jsx
import { CSidebarNav } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `'ul'` | Component used for the root node. Either a string to use a HTML element or a component. |
| `compact` | `boolean` | - | Make navigation more compact by cutting link padding in half. |
| `variant` | `'tree'` | `undefined` | Sets the navigation variant. |

## CSidebarToggler

```jsx
import { CSidebarToggler } from '@coreui/vue'
```

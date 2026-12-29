# React Offcanvas Component API

> Explore the API reference for the React Offcanvas component and discover how to effectively utilize its props for customization.

## COffcanvas

```jsx
import { COffcanvas } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `boolean` | `true` | Remove animation to create an offcanvas that simply appears rather than slides into view. |
| `backdrop` | `boolean \| "static"` | `true` | Apply a backdrop on body while offcanvas is open. `'static'` keeps it open on a backdrop click and bounces it instead. A click counts only when it lands on the backdrop, outside the offcanvas's box: both the press and the release for a pointer, the click itself otherwise. Clicking the offcanvas's border does nothing. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `dark` | `boolean` | - | Sets a darker color scheme. |
| `defaultShow` | `boolean` | - | The initial open state of an uncontrolled offcanvas — read once on mount. |
| `keyboard` | `boolean` | `true` | Closes the offcanvas when escape key is pressed. With `false`, no Escape closes it; one that clears a search field or closes a popover inside it does only that. Give such a dialog a visible close button, because keyboard and screen reader users lose Escape as a way out. With `false`, and whenever it does not open as a modal, the component sets `closedby="none"` on it, so a browser that supports the attribute (Chrome 134, Firefox 141, Safari 27.3) sends it no close request. An older one can still close it on a close request it does not let the page refuse, such as the back gesture on Android; `onHide` and `onHidden` fire then. |
| `onHidden` | `(() => void)` | - | Callback fired once the offcanvas has closed, after its exit transition, or right away when the transition is off. It also fires, without `onHide`, when a form with `method="dialog"` or a direct `close()` call on the element closes it. |
| `onHide` | `(() => void)` | - | Callback fired when the offcanvas starts closing, right before its exit transition. It cannot cancel the close; keep the offcanvas open with `keyboard` and `backdrop` instead, and see `keyboard` for Escape. |
| `onHidePrevented` | `(() => void)` | - | Callback fired when a static backdrop or a disabled `keyboard` refuses a close request. |
| `onShow` | `(() => void)` | - | Callback fired when the offcanvas opens, before its entry transition. It also fires on mount when the offcanvas starts open, and it cannot cancel the open. |
| `onShowChange` | `((show: boolean) => void)` | - | Callback fired when the offcanvas requests an open-state change — a dismiss gesture (Escape, backdrop click) or, in uncontrolled mode, any internal toggle. In controlled mode set `show` from it. |
| `onShown` | `(() => void)` | - | Callback fired when the offcanvas has finished its entry transition, or right after `onShow` when the transition is off. |
| `placement` | `"start" \| "end" \| "top" \| "bottom"` | - | Components placement, there’s no default placement. |
| `responsive` | `boolean \| "sm" \| "md" \| "lg" \| "xl" \| "2xl"` | `true` | Responsive offcanvas property hide content outside the viewport from a specified breakpoint and down. |
| `scroll` | `boolean` | `false` | Allow the page behind the offcanvas to scroll. |
| `show` | `boolean` | - | Control the open state. When set, the offcanvas renders what `show` says and dismiss gestures call `onShowChange`, and the parent closes the offcanvas by flipping the prop. |
| `visible` | `boolean` | - | Toggle the visibility of offcanvas component. |

## COffcanvasBody

```jsx
import { COffcanvasBody } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## COffcanvasHeader

```jsx
import { COffcanvasHeader } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## COffcanvasTitle

```jsx
import { COffcanvasTitle } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `(ElementType & "symbol") \| (ElementType & "object") \| (ElementType & "h5") \| (ElementType & "slot") \| (ElementType & "style") \| ... 175 more ...` | `h5` | Component used for the root node. Either a string to use a HTML element or a component. |
| `className` | `string` | - | A string of all className you want applied to the component. |

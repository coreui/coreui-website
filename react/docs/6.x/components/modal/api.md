# React Modal Component API

> Explore the API reference for the React Modal component and discover how to effectively utilize its props for customization.

## CModal

```jsx
import { CModal } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | `boolean \| "static"` | `true` | Apply a backdrop on body while modal is open. `'static'` keeps the modal open on a backdrop click and bounces it instead. A click counts only when it lands on the backdrop, outside the modal's box: both the press and the release for a pointer, the click itself otherwise. Clicking the modal's border does nothing. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `dark` | `boolean` | - | Flip the modal to the dark color mode, whatever the page around it uses. |
| `defaultShow` | `boolean` | - | The initial open state of an uncontrolled modal — read once on mount. |
| `fullscreen` | `boolean \| "sm" \| "md" \| "lg" \| "xl" \| "2xl"` | - | Set modal to covers the entire user viewport. |
| `keyboard` | `boolean` | `true` | Closes the modal when escape key is pressed. With `false`, no Escape closes it; one that clears a search field or closes a popover inside it does only that. Give such a dialog a visible close button, because keyboard and screen reader users lose Escape as a way out. With `false`, and whenever it does not open as a modal, the component sets `closedby="none"` on it, so a browser that supports the attribute (Chrome 134, Firefox 141, Safari 27.3) sends it no close request. An older one can still close it on a close request it does not let the page refuse, such as the back gesture on Android; `onHide` and `onHidden` fire then. |
| `modal` | `boolean` | `true` | Open the dialog modally, taking over the page. Set it to `false` for a dialog that leaves the rest of the page interactive. |
| `onClose` | `(() => void)` | - | Callback fired once the modal has closed. |
| `onClosePrevented` | `(() => void)` | - | Callback fired when a static backdrop or a disabled `keyboard` refuses a close request. |
| `onHidden` | `(() => void)` | - | Callback fired once the modal has closed, after its exit transition, or right away when the transition is off. It also fires, without `onHide`, when a form with `method="dialog"` or a direct `close()` call on the element closes it. |
| `onHide` | `(() => void)` | - | Callback fired when the modal starts closing, right before its exit transition. It cannot cancel the close; keep the modal open with `keyboard` and `backdrop` instead, and see `keyboard` for Escape. |
| `onHidePrevented` | `(() => void)` | - | Callback fired when a static backdrop or a disabled `keyboard` refuses a close request. |
| `onShow` | `(() => void)` | - | Callback fired when the modal opens, before its entry transition. It also fires on mount when the modal starts open, and it cannot cancel the open. |
| `onShowChange` | `((show: boolean) => void)` | - | Callback fired when the modal requests an open-state change — a dismiss gesture (Escape, backdrop click) or, in uncontrolled mode, any internal toggle. In controlled mode set `show` from it. |
| `onShown` | `(() => void)` | - | Callback fired when the modal has finished its entry transition, or right after `onShow` when the transition is off. |
| `scrollable` | `boolean` | - | Create a scrollable modal that allows scrolling the modal body. |
| `show` | `boolean` | - | Control the open state. When set, the modal renders what `show` says and dismiss gestures call `onShowChange`, and the parent closes the modal by flipping the prop. |
| `size` | `"sm" \| "lg" \| "xl"` | - | Size the component small, large, or extra large. |
| `transition` | `boolean` | `true` | Remove animation to create modal that simply appear rather than fade in to view. |
| `unmountOnClose` | `boolean` | `true` | By default the component is unmounted after close animation, if you want to keep the component mounted set this property to false. |
| `visible` | `boolean` | - | Toggle the visibility of modal component. |

## CModalBody

```jsx
import { CModalBody } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CModalFooter

```jsx
import { CModalFooter } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CModalHeader

```jsx
import { CModalHeader } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaCloseLabel` | `string` | - | Sets the `aria-label` of the close button. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `closeButton` | `boolean` | `true` | Add a close button component to the header. |

## CModalTitle

```jsx
import { CModalTitle } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `(ElementType & "symbol") \| (ElementType & "object") \| (ElementType & "h5") \| (ElementType & "slot") \| (ElementType & "style") \| ... 175 more ...` | `h5` | Component used for the root node. Either a string to use a HTML element or a component. |
| `className` | `string` | - | A string of all className you want applied to the base component. |

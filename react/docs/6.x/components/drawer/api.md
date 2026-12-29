# React Drawer Component API

> Explore the API reference for the React Drawer component and discover how to effectively utilize its props for customization.

## CDrawer

```jsx
import { CDrawer } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `boolean` | `true` | How the drawer comes in. Left out it slides in from its placement; `false` turns the animation off. |
| `backdrop` | `boolean \| "static"` | `true` | Apply a backdrop while the drawer is open. `'static'` keeps it open on a backdrop click and bounces it instead. A click counts only when it lands on the backdrop, outside the drawer's box: both the press and the release for a pointer, the click itself otherwise. Clicking the drawer's border does nothing. |
| `backdropVariant` | `"translucent" \| "scrim"` | - | Pick the backdrop's look: the dark scrim or the translucent tint of the page. Left out, the component keeps its own default. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `dark` | `boolean` | - | Flip the drawer to the dark color mode, whatever the page around it uses. |
| `defaultShow` | `boolean` | - | The initial open state of an uncontrolled drawer — read once on mount. |
| `fitContent` | `boolean` | - | Size the drawer to its content instead of the full edge. |
| `fullscreen` | `boolean` | - | Set the drawer to cover the entire user viewport. |
| `keyboard` | `boolean` | `true` | Closes the drawer when escape key is pressed. With `false`, no Escape closes it; one that clears a search field or closes a popover inside it does only that. Give such a dialog a visible close button, because keyboard and screen reader users lose Escape as a way out. With `false`, and whenever it does not open as a modal, the component sets `closedby="none"` on it, so a browser that supports the attribute (Chrome 134, Firefox 141, Safari 27.3) sends it no close request. An older one can still close it on a close request it does not let the page refuse, such as the back gesture on Android; `onHide` and `onHidden` fire then. |
| `onHidden` | `(() => void)` | - | Callback fired once the drawer has closed, after its exit transition, or right away when the transition is off. It also fires, without `onHide`, when a form with `method="dialog"` or a direct `close()` call on the element closes it. |
| `onHide` | `(() => void)` | - | Callback fired when the drawer starts closing, right before its exit transition. It cannot cancel the close; keep the drawer open with `keyboard` and `backdrop` instead, and see `keyboard` for Escape. |
| `onHidePrevented` | `(() => void)` | - | Callback fired when a static backdrop or a disabled `keyboard` refuses a close request. |
| `onShow` | `(() => void)` | - | Callback fired when the drawer opens, before its entry transition. It also fires on mount when the drawer starts open, and it cannot cancel the open. |
| `onShowChange` | `((show: boolean) => void)` | - | Callback fired when the drawer requests an open-state change — a dismiss gesture (Escape, backdrop click) or, in uncontrolled mode, any internal toggle. In controlled mode set `show` from it. |
| `onShown` | `(() => void)` | - | Callback fired when the drawer has finished its entry transition, or right after `onShow` when the transition is off. |
| `placement` | `"start" \| "end" \| "top" \| "bottom"` | - | The edge the drawer slides in from. A `fullscreen` drawer covers the viewport and needs none. |
| `responsive` | `boolean \| "sm" \| "md" \| "lg" \| "xl" \| "2xl"` | `true` | Hide the drawer outside the viewport from a specified breakpoint and down. |
| `scroll` | `boolean` | `false` | Allow the page behind the drawer to scroll. |
| `sheet` | `boolean` | - | Drop the inset and the rounded corners, so the drawer sits flush against the edge. |
| `show` | `boolean` | - | Control the open state. When set, the drawer renders what `show` says and dismiss gestures call `onShowChange`, and the parent closes the drawer by flipping the prop. |
| `translucent` | `boolean` | - | Blur and saturate whatever is behind the drawer. |
| `visible` | `boolean` | - | Toggle the visibility of the drawer component. |

## CDrawerBody

```jsx
import { CDrawerBody } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CDrawerFooter

```jsx
import { CDrawerFooter } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CDrawerHeader

```jsx
import { CDrawerHeader } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CDrawerTitle

```jsx
import { CDrawerTitle } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

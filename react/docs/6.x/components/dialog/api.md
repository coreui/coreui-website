# React Dialog Component API

> Explore the API reference for the React Dialog component and discover how to effectively utilize its props for customization.

## CDialog

```jsx
import { CDialog } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `boolean \| "slide-up" \| "slide-down"` | `true` | How the dialog comes in. Left out it fades in place, `false` turns the animation off, and a variant name picks one — the value names the variant, so further ones are added to the stylesheet rather than to this prop. |
| `backdrop` | `boolean \| "static"` | `true` | Apply a backdrop while the dialog is open. `'static'` keeps the dialog open on a backdrop click and bounces it instead. A click counts only when it lands on the backdrop, outside the dialog's box: both the press and the release for a pointer, the click itself otherwise. Clicking the dialog's border does nothing. |
| `backdropVariant` | `"scrim" \| "translucent"` | - | Pick the backdrop's look: the dark scrim or the translucent tint of the page. Left out, the component keeps its own default. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `dark` | `boolean` | - | Flip the dialog to the dark color mode, whatever the page around it uses. |
| `defaultShow` | `boolean` | - | The initial open state of an uncontrolled dialog — read once on mount. |
| `fullscreen` | `boolean \| "sm" \| "md" \| "lg" \| "xl" \| "2xl"` | - | Cover the whole viewport — always with `true`, or only below the given breakpoint. |
| `keyboard` | `boolean` | `true` | Closes the dialog when escape key is pressed. With `false`, no Escape closes it; one that clears a search field or closes a popover inside it does only that. Give such a dialog a visible close button, because keyboard and screen reader users lose Escape as a way out. With `false`, and whenever it does not open as a modal, the component sets `closedby="none"` on it, so a browser that supports the attribute (Chrome 134, Firefox 141, Safari 27.3) sends it no close request. An older one can still close it on a close request it does not let the page refuse, such as the back gesture on Android; `onHide` and `onHidden` fire then. |
| `modal` | `boolean` | `true` | Open the dialog modally, taking over the page. Set it to `false` for a dialog that leaves the rest of the page interactive. |
| `onHidden` | `(() => void)` | - | Callback fired once the dialog has closed, after its exit transition, or right away when the transition is off. It also fires, without `onHide`, when a form with `method="dialog"` or a direct `close()` call on the element closes it. |
| `onHide` | `(() => void)` | - | Callback fired when the dialog starts closing, right before its exit transition. It cannot cancel the close; keep the dialog open with `keyboard` and `backdrop` instead, and see `keyboard` for Escape. |
| `onHidePrevented` | `(() => void)` | - | Callback fired when a static backdrop or a disabled `keyboard` refuses a close request. |
| `onShow` | `(() => void)` | - | Callback fired when the dialog opens, before its entry transition. It also fires on mount when the dialog starts open, and it cannot cancel the open. |
| `onShowChange` | `((show: boolean) => void)` | - | Callback fired when the dialog requests an open-state change — a dismiss gesture (Escape, backdrop click) or, in uncontrolled mode, any internal toggle. In controlled mode set `show` from it. |
| `onShown` | `(() => void)` | - | Callback fired when the dialog has finished its entry transition, or right after `onShow` when the transition is off. |
| `scrollable` | `boolean` | - | Create a scrollable dialog that allows scrolling the dialog body. |
| `show` | `boolean` | - | Control the open state. When set, the dialog renders what `show` says and dismiss gestures call `onShowChange`, and the parent closes the dialog by flipping the prop. |
| `size` | `"sm" \| "lg" \| "xl" \| "2xl"` | - | Size the component small, large, extra large, or extra extra large. |
| `unmountOnClose` | `boolean` | `true` | By default the component is unmounted after close animation, if you want to keep the component mounted set this property to false. |
| `visible` | `boolean` | - | Toggle the visibility of the dialog component. |

## CDialogBody

```jsx
import { CDialogBody } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CDialogFooter

```jsx
import { CDialogFooter } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CDialogHeader

```jsx
import { CDialogHeader } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CDialogTitle

```jsx
import { CDialogTitle } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

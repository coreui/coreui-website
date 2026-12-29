# React Popover Component API

> Explore the API reference for the React Popover component and discover how to effectively utilize its props for customization.

## CPopover

```jsx
import { CPopover } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `boolean` | `true` | Adds a fade transition animation to the React Popover. |
| `className` | `string` | - | Custom class name(s) for additional styling. |
| `container` | `Element \| DocumentFragment \| (() => Element \| DocumentFragment \| null) \| null` | `document.body` | Defines the container element to which the React Popover is appended. Inside a modal dialog the popover goes into the dialog, also when this element is outside it. Accepts: - A DOM element (`HTMLElement` or `DocumentFragment`) - A function that returns a single element - `null` (defaults to `document.body`) |
| `content` | `ReactNode` | - | Main content of the React Popover. It can be a string or any valid React node. |
| `defaultShow` | `boolean` | - | The initial visibility of an uncontrolled React Popover — read once on mount. |
| `delay` | `number \| { show: number; hide: number; }` | `0` | Delay (in milliseconds) before showing or hiding the React Popover. - If a number is provided, that delay applies to both "show" and "hide". - If an object is provided, use separate values for "show" and "hide". - Escape and a closing dialog, drawer or menu hide the popover at once, without the delay. |
| `disabled` | `boolean` | - | Disables the React Popover. A disabled popover does not open, closes when it is open and wins over a controlled `show`. |
| `fallbackPlacements` | `'top', 'right', 'bottom', 'left' \| ('top', 'right', 'bottom', 'left')[]` | `['top', 'right', 'bottom', 'left']` | Specifies the fallback placements when the preferred `placement` cannot be met. |
| `floatingConfig` | `Partial<ComputePositionConfig> \| ((defaultFloatingConfig: Partial<ComputePositionConfig>) => Partial<ComputePositionConfig>)` | - | Allows customization of the Floating UI configuration for the React Popover. Can be an object or a function returning a modified configuration. [Learn more](https://floating-ui.com/docs/computePosition#options) |
| `offset` | `[number, number]` | `[0, 8]` | Offset of the React Popover relative to its toggle element, in the form `[x, y]`. |
| `onHidden` | `(() => void)` | - | Callback fired when the React Popover has finished its exit transition. |
| `onHide` | `(() => void)` | - | Callback fired when the popover starts hiding, after the hide delay (at once on Escape and when its dialog, drawer or menu closes) and right before its exit transition. It cannot cancel the change. |
| `onMove` | `((anchor: HTMLElement) => void)` | - | Callback fired when the React Popover starts moving to another anchor, with the new anchor element. Its content is already the new anchor's. |
| `onMoved` | `((anchor: HTMLElement) => void)` | - | Callback fired when the React Popover has finished moving to another anchor, with the new anchor element. |
| `onShow` | `(() => void)` | - | Callback fired when the popover starts showing, after the show delay and right before its entry transition. It cannot cancel the change. |
| `onShowChange` | `((show: boolean) => void)` | - | Callback fired when the React Popover requests a visibility change — a trigger gesture (hover, focus, click), the Escape key, the dialog, drawer or menu it sits in closing or, in uncontrolled mode, any internal toggle. In controlled mode update `show` yourself, or the popover stays as it is. |
| `onShown` | `(() => void)` | - | Callback fired when the React Popover has finished its entry transition. |
| `placement` | `"auto" \| "top" \| "bottom" \| "right" \| "left" \| "end" \| "start" \| (string & {})` | `top` | Placement of the React Popover. Floating UI may override this based on available space. `start` and `end` are logical: they follow the reading direction, so `end` is the right side in LTR and the left side in RTL. `left` and `right` are their deprecated spellings and resolve identically. |
| `show` | `boolean` | - | Control the visibility. When set, the React Popover renders what `show` says (delays still apply as presentation, except that Escape and a closing dialog, drawer or menu hide it at once) and trigger gestures only call `onShowChange` — nothing changes until the parent flips the prop. |
| `title` | `ReactNode` | - | Title for the React Popover header. Can be a string or any valid React node. |
| `trigger` | `'hover' \| 'focus' \| 'click' \| ('hover' \| 'focus' \| 'click')[]` | `click` | Determines which events trigger the visibility of the React Popover. Can be a single trigger or an array of triggers. |
| `visible` | `boolean` | - | Controls the visibility of the React Popover. - `true` shows the popover. - `false` hides the popover. |

## CPopoverAnchor

```jsx
import { CPopoverAnchor } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `ReactNode` | - | Body of the React Popover while this anchor is active. An anchor without a title and content does not open the popover. |
| `title` | `ReactNode` | - | Header of the React Popover while this anchor is active. |

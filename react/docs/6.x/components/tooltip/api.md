# React Tooltip Component API

> Explore the API reference for the React Tooltip component and discover how to effectively utilize its props for customization.

## CTooltip

```jsx
import { CTooltip } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `boolean` | `true` | Enables or disables the CSS fade transition for the React Tooltip. |
| `className` | `string` | - | Adds a custom class name to the React Tooltip container. Useful for overriding default styles or applying additional design choices. |
| `container` | `Element \| DocumentFragment \| (() => Element \| DocumentFragment \| null) \| null` | `document.body` | Appends the React Tooltip to a specific element instead of the default `document.body`. Inside a modal dialog the tooltip goes into the dialog, also when this element is outside it. You may pass: - A DOM element (`HTMLElement` or `DocumentFragment`) - A function that returns a single element - `null` |
| `content` | `ReactNode` | - | Content to be displayed within the React Tooltip. Can be a string or any valid React node. |
| `defaultShow` | `boolean` | - | The initial visibility of an uncontrolled React Tooltip — read once on mount. |
| `delay` | `number \| { show: number; hide: number; }` | `0` | The delay (in milliseconds) before showing or hiding the React Tooltip. - If provided as a number, the delay is applied to both "show" and "hide". - If provided as an object, it should have distinct "show" and "hide" values. - Escape and a closing dialog, drawer or menu hide the tooltip at once, without the delay. |
| `disabled` | `boolean` | - | Disables the React Tooltip. A disabled tooltip does not open, closes when it is open and wins over a controlled `show`. |
| `fallbackPlacements` | `'top', 'right', 'bottom', 'left' \| ('top', 'right', 'bottom', 'left')[]` | `['top', 'right', 'bottom', 'left']` | Array of fallback placements for the React Tooltip to use when the preferred placement cannot be achieved. These placements are tried in order. |
| `floatingConfig` | `Partial<ComputePositionConfig> \| ((defaultFloatingConfig: Partial<ComputePositionConfig>) => Partial<ComputePositionConfig>)` | - | Customize the Floating UI configuration used to position the React Tooltip. Pass either an object or a function returning a modified config. [Learn more](https://floating-ui.com/docs/computePosition#options) |
| `offset` | `[number, number]` | `[0, 6]` | Adjusts the offset of the React Tooltip relative to its target. Expects a tuple `[x-axis, y-axis]`. |
| `onHidden` | `(() => void)` | - | Callback fired when the React Tooltip has finished its exit transition. |
| `onHide` | `(() => void)` | - | Callback fired when the tooltip starts hiding, after the hide delay (at once on Escape and when its dialog, drawer or menu closes) and right before its exit transition. It cannot cancel the change. |
| `onMove` | `((anchor: HTMLElement) => void)` | - | Callback fired when the React Tooltip starts moving to another anchor, with the new anchor element. Its content is already the new anchor's. |
| `onMoved` | `((anchor: HTMLElement) => void)` | - | Callback fired when the React Tooltip has finished moving to another anchor, with the new anchor element. |
| `onShow` | `(() => void)` | - | Callback fired when the tooltip starts showing, after the show delay and right before its entry transition. It cannot cancel the change. |
| `onShowChange` | `((show: boolean) => void)` | - | Callback fired when the React Tooltip requests a visibility change — a trigger gesture (hover, focus, click), the Escape key, the dialog, drawer or menu it sits in closing or, in uncontrolled mode, any internal toggle. In controlled mode update `show` yourself, or the tooltip stays as it is. |
| `onShown` | `(() => void)` | - | Callback fired when the React Tooltip has finished its entry transition. |
| `placement` | `"auto" \| "top" \| "bottom" \| "right" \| "left" \| "end" \| "start" \| (string & {})` | `top` | Initial placement of the React Tooltip. Note that Floating UI middleware may alter this placement automatically if there's insufficient space in the chosen position. `start` and `end` are logical: they follow the reading direction, so `end` is the right side in LTR and the left side in RTL. `left` and `right` are their deprecated spellings and resolve identically. Breakpoint prefixes make it responsive: `top md:end` reads as top below `md` and end from `md` up. The breakpoints are the Sass ones — `sm`, `md`, `lg`, `xl`, `2xl`. |
| `show` | `boolean` | - | Control the visibility. When set, the React Tooltip renders what `show` says (delays still apply as presentation, except that Escape and a closing dialog, drawer or menu hide it at once) and trigger gestures only call `onShowChange` — nothing changes until the parent flips the prop. |
| `trigger` | `'hover' \| 'focus' \| 'click' \| ('hover' \| 'focus' \| 'click')[]` | `['hover', 'focus']` | Determines the events that toggle the visibility of the React Tooltip. Can be a single trigger or an array of triggers. |
| `visible` | `boolean` | - | Controls the visibility of the React Tooltip. - `true` to show the tooltip. - `false` to hide the tooltip. |

## CTooltipAnchor

```jsx
import { CTooltipAnchor } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `ReactNode` | - | Content of the React Tooltip while this anchor is active. An anchor without content does not open the tooltip. |

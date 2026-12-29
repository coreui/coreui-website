# Vue Tooltip Component API

> Explore the API reference for the Vue Tooltip component and discover how to effectively utilize its props for customization.

## CTooltip

```jsx
import { CTooltip } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animation` | `boolean` | `true` | Apply a CSS fade transition to the tooltip. |
| `container` | `HTMLElement \| (() => HTMLElement) \| string` | `'body'` | Appends the vue tooltip to a specific element. You can pass an HTML element or function that returns a single element. By default `document.body`. Inside a modal dialog the tooltip goes into the dialog, also when this element is outside it. |
| `content` | `string` | - | Content for your component. If you want to pass non-string value please use dedicated slot `<template #content>...</template>` |
| `delay` | `number \| { show: number; hide: number }` | `0` | The delay for displaying and hiding the popover (in milliseconds). When a numerical value is provided, the delay applies to both the hide and show actions. The object structure for specifying the delay is as follows: delay: `{ 'show': 500, 'hide': 100 }`. Escape and a closing dialog, drawer or menu hide it at once, without the delay. |
| `disabled` | `boolean` | `false` | Disables the tooltip. A disabled tooltip does not open, closes when it is open and wins over `show`. |
| `fallbackPlacements` | `Placements \| Placements[]` | `() => ['top', 'right', 'bottom', 'left']` | Specify the desired order of fallback placements by providing a list of placements as an array. The placements should be prioritized based on preference. |
| `floatingConfig` | `\| Partial<ComputePositionConfig> \| (( defaultFloatingConfig: Partial<ComputePositionConfig> ) => Partial<ComputePositionConfig>)` | `undefined` | A Floating UI configuration object, or a function that receives the default configuration and returns a modified one, used to customize the positioning of the tooltip. [Read more](https://floating-ui.com/docs/computePosition#options) |
| `offset` | `array` | `[0, 6]` | Offset of the tooltip relative to its target. |
| `placement` | `Placement \| string` | `'top'` | Describes the placement of your component after the Floating UI middleware may have flipped or altered the originally provided placement property. `start` and `end` are logical: they follow the reading direction, so `end` is the right side in LTR and the left side in RTL. `left` and `right` are their deprecated spellings and resolve identically. |
| `show` | `boolean` | `undefined` | Control the visibility. When set, the tooltip renders what `show` says (delays still apply as presentation, except that Escape and a closing dialog, drawer or menu hide it at once) and trigger gestures only emit `update:show` — nothing changes until the parent flips the prop. |
| `trigger` | `Triggers \| Triggers[]` | `() => ['hover', 'focus']` | Sets which event handlers you’d like provided to your toggle prop. You can specify one trigger or an array of them. |
| `visible` | `boolean` | `undefined` | Toggle the visibility of tooltip component. |

### Events

| Name | Description |
| --- | --- |
| `hidden` | Callback fired when the tooltip has finished its exit transition. |
| `hide` | Callback fired when the tooltip starts hiding, after the hide delay (at once on Escape and when its dialog, drawer or menu closes) and right before its exit transition. It cannot cancel the change. |
| `move` | Callback fired when the tooltip starts moving to another anchor, with the new anchor element. Its content is already the new anchor's. |
| `moved` | Callback fired when the tooltip has finished moving to another anchor, with the new anchor element. |
| `show` | Callback fired when the tooltip starts showing, after the show delay and right before its entry transition. It cannot cancel the change. |
| `shown` | Callback fired when the tooltip has finished its entry transition. |
| `update:show` | Callback fired when the tooltip requests a visibility change — a trigger gesture (hover, focus, click), the Escape key, the dialog, drawer or menu it sits in closing or any internal toggle. In controlled mode update `show` yourself, or the tooltip stays as it is. |

## CTooltipAnchor

```jsx
import { CTooltipAnchor } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string` | - | Content of the tooltip while this anchor is active. An anchor without content does not open the tooltip. For a non-string value use the `content` slot. |

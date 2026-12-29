# Vue Collapse Component API

> Explore the API reference for the Vue Collapse component and discover how to effectively utilize its props for customization.

## CCollapse

```jsx
import { CCollapse } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `hiddenUntilFound` | `boolean` | - | Hide the collapsed content with `hidden="until-found"` instead of taking it out of the layout, so the browser's find-in-page searches it and reveals it on a match. `update:show` fires with `true` when it does — set `show` from it, or the stylesheet hides the content the reader was just sent to. |
| `horizontal` | `boolean` | - | Set horizontal collapsing to transition the width instead of height. |
| `show` | `boolean` | `undefined` | Toggle the visibility of component. |
| `visible` | `boolean` | - | Toggle the visibility of component. |

### Events

| Name | Description |
| --- | --- |
| `hidden` | Callback fired when the content has finished collapsing, or right after `hide` when there is no transition. |
| `hide` | Callback fired when the content starts collapsing after `show` turns off. It does not fire on mount and cannot cancel the change. |
| `show` | Callback fired when the content starts expanding after `show` turns on. It also fires once on mount when the content starts expanded, and it cannot cancel the change. |
| `shown` | Callback fired when the content has finished expanding, or right after `show` when there is no transition. It also fires once on mount when the content starts expanded. |
| `update:show` | Callback fired with `true` when find-in-page or a link to its content reveals content hidden with `hiddenUntilFound`. Set `show` from it; the browser's reveal is undone a frame later if `show` does not follow. |

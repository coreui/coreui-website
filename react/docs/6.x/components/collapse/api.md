# React Collapse Component API

> Explore the API reference for the React Collapse component and discover how to effectively utilize its props for customization.

## CCollapse

```jsx
import { CCollapse } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `hiddenUntilFound` | `boolean` | - | Hide the collapsed content with `hidden="until-found"` instead of taking it out of the layout, so the browser's find-in-page searches it and reveals it on a match. `onShowChange` fires with `true` when it does — set `show` from it, or the stylesheet hides the content the reader was just sent to. |
| `horizontal` | `boolean` | - | Set horizontal collapsing to transition the width instead of height. |
| `onHidden` | `(() => void)` | - | Callback fired when the content has finished collapsing, or right after `onHide` when there is no transition. |
| `onHide` | `(() => void)` | - | Callback fired when the content starts collapsing after `show` turns off. It does not fire on mount and cannot cancel the change. |
| `onShow` | `(() => void)` | - | Callback fired when the content starts expanding after `show` turns on. It also fires once on mount when the content starts expanded, and it cannot cancel the change. |
| `onShowChange` | `((show: boolean) => void)` | - | Callback fired with `true` when find-in-page or a link to its content reveals content hidden with `hiddenUntilFound`. Set `show` from it; the panel stays visible for one frame and closes again if `show` does not follow. |
| `onShown` | `(() => void)` | - | Callback fired when the content has finished expanding, or right after `onShow` when there is no transition. It also fires once on mount when the content starts expanded. |
| `show` | `boolean` | - | Toggle the visibility of component. |
| `visible` | `boolean` | - | Toggle the visibility of component. |

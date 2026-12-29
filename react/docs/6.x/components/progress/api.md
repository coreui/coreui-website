# React Progress Component API

> Explore the API reference for the React Progress component and discover how to effectively utilize its props for customization.

## CProgress

```jsx
import { CProgress } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animated` | `boolean` | - | Use to animate the stripes right to left via CSS3 animations. |
| `className` | `string` | - | A string of all className you want applied to the component. |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Paints the bar with a background utility (`.bg-{color}`). It sets the fill alone; use `theme` for a fill with a label color that reads on it. |
| `height` | `number` | - | Sets the height of the component. If you set that value the inner `<CProgressBar>` will automatically resize accordingly. |
| `progressBarClassName` | `string` | - | A string of all className you want applied to the `<CProgressBar/>` component. |
| `segmented` | `boolean` | - | Cuts the track into a row of rounded segments and fills whole segments only. Set `segments` to cap how many, otherwise as many as fit above `--cui-progress-segment-min-width`. |
| `segments` | `number` | - | The most segments a segmented track holds; fewer are drawn when they would get narrower than `--cui-progress-segment-min-width`. |
| `theme` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `value` | `number` | - | The percent to progress the ProgressBar (out of 100). |
| `variant` | `"striped"` | - | Set the progress bar variant to optional striped. |
| `white` | `boolean` | - | Change the default color to white. |

## CProgressBar

```jsx
import { CProgressBar } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animated` | `boolean` | - | Use to animate the stripes right to left via CSS3 animations. |
| `className` | `string` | - | A string of all className you want applied to the component. |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Paints the bar with a background utility (`.bg-{color}`). It sets the fill alone; use `theme` for a fill with a label color that reads on it. |
| `theme` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `value` | `number` | `0` | The percent to progress the ProgressBar. |
| `variant` | `"striped"` | - | Set the progress bar variant to optional striped. |

# Vue Range Slider Component API

> Explore the API reference for the Vue Range Slider component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CRangeSlider

```jsx
import { CRangeSlider } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaThumbLabel` | `string[] \| ((index: number, total: number) => string)` | `undefined` | Accessible names of the thumbs, so a screen reader can tell them apart: an array with one name per thumb, or a function that returns the name of the thumb at `index` out of `total`. Without them, two thumbs are named `"Minimum value"` and `"Maximum value"`, more thumbs `"Value {n}"`, and a single thumb has no name of its own. `aria-label` or `aria-labelledby` names the slider, which is a `group`; a single thumb takes that name, followed by its own when it has one. |
| `clickableTicks` | `boolean` | `true` | Pressing a tick moves the nearest handle to its value, and the handle follows the pointer until it is released. Set `false` to disable. |
| `disabled` | `boolean` | `false` | Disables every handle. |
| `distance` | `number` | `0` | Keeps neighbouring handles at least this many units apart. |
| `max` | `number` | `100` | Specifies the maximum value of the slider. |
| `min` | `number` | `0` | Specifies the minimum value of the slider. |
| `modelValue` | - | - | The value(s) of the slider: a single value or an array for several handles, in ascending order and at least `distance` apart. Bound with `v-model` a move asks your page for the new values, which always come as an array; passed one-way it sets the handles and the user moves them from there until you pass new values. |
| `name` | `string \| string[]` | `''` | Name of each slider input, in order. An array maps one to one, and a shorter array leaves the remaining handles unnamed. A string is suffixed with the handle index, so `"price"` submits `price-0` and `price-1`. Without a name the handles are not submitted with the form. |
| `step` | `number` | `1` | Specifies the interval between legal numbers in the slider. |
| `theme` | `Color` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `ticks` | `Tick[]` | `() => []` | Tick marks under the track. A number is a bare tick at that value; a string is a label placed by its position in the array, the first at `min` and the last at `max`; an object sets `value`, `label`, `className` and `style`, and without a `value` is placed by its position. |
| `tooltipClassName` | `string` | - | Classes for the value tooltips, for example a `theme-{color}` class, since a tooltip does not inherit the `theme` of the slider. |
| `tooltips` | `boolean \| 'always'` | `true` | Shows the current value of each handle: `true` while the handle is hovered, dragged or focused, `'always'` at all times, `false` never. |
| `tooltipsFormat` | `(value: number) => string \| VNode` | `null` | Formats the tooltip content. A string it returns is also the `aria-valuetext` of the handle. |
| `track` | `boolean \| 'fill'` | `'fill'` | Fills the track between the lowest and the highest handle, or up to a single handle. Set `false` to leave the track unfilled. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class on the slider and its handles; `'invalid'` also sets `aria-invalid` on every handle without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`, which a native form reset that changes the value emits as well. |
| `value` | `number \| number[]` | `() => [0]` | The value(s) of the slider when `v-model` is not used — followed whenever you change them, like a one-way `model-value`. Several values go in ascending order, at least `distance` apart. |
| `vertical` | `boolean` | `false` | Stands the slider up: the value grows from the bottom, the tooltips sit at the start and the ticks at the end. |

### Events

| Name | Description |
| --- | --- |
| `change` | Event occurs with the values of every handle when one of them changes. |
| `update:modelValue` | Emit the values of every handle when one of them changes. |

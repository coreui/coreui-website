# Vue Chip Filter Component API

> Explore the API reference for the Vue Chip Filter component and discover how to effectively utilize its props for customization.

## CChipFilter

```jsx
import { CChipFilter } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'div'` | Component used for the root node. Either a string to use a HTML element or a component. |
| `chips` | `(string \| CChipSetItem)[]` | `undefined` | Renders chips from data instead of the default slot. Each item is a string or an object with a `value`, an optional `label`, and any `CChip` props. |
| `disabled` | `boolean` | - | Disables every chip rendered by the component. |
| `feedback` | `string` | - | Feedback for the current `validationState`, rendered only while the state is set and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `string` | - | Feedback the stylesheet reveals while the control is invalid. Always rendered, so it works with client-side validation. |
| `feedbackValid` | `string` | - | Feedback the stylesheet reveals while the control is valid. Always rendered, so it works with client-side validation. |
| `id` | `string` | - | Sets the `id` of the list of chips. |
| `label` | `string\|object` | - | Renders a label above the chips and names the list with it. |
| `modelValue` | `string[]` | `undefined` | The selected chip values. Bound with `v-model` a change asks your page for the new values; passed one-way they set the selection and the user changes it from there until you pass new values. |
| `name` | `string` | - | Name the selected values are submitted under, one entry per selected chip. Without it the selection is not submitted with the form. |
| `required` | `boolean` | - | Makes the hidden field that carries the selection required, so an empty selection blocks the submit, and marks the list `aria-required`. |
| `selectedIcon` | `string\|object` | `undefined` | Replaces the default check icon shown on selected chips with a custom icon node. |
| `selectionMode` | `string` | `'multiple'` | Sets how many chips can be selected at once. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `typeahead` | `boolean` | `true` | Moves focus to the chip whose label starts with the typed characters. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class on the list; `'invalid'` also sets `aria-invalid` on it without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`, which a native form reset that changes the value emits as well. |

### Events

| Name | Description |
| --- | --- |
| `blur` | Callback fired when the user leaves the field. |
| `change` | Event occurs when the selected values change, with those values. |
| `update:modelValue` | Emit the selected values whenever the selection changes (for `v-model`). |

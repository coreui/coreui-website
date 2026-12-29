# Vue Checkbox Component API

> Explore the API reference for the Vue Checkbox component and discover how to effectively utilize its props for customization.

## CCheckbox

```jsx
import { CCheckbox } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | - | The id attribute of the input. Generated automatically when a label is set. |
| `indeterminate` | `boolean` | - | Display the checkbox in an indeterminate state - there is no HTML attribute for it, only this property. |
| `label` | `string` | - | The label rendered after the input, already wired to it with `for`. |
| `modelValue` | `boolean` | `undefined` | The checked state, used with v-model. |
| `size` | `string` | - | Size the checkbox small or large. |
| `theme` | `Color` | - | Sets the color context of the checked and indeterminate states to one of CoreUI’s themed colors. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid` without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`. A native form reset emits nothing, so the state stays through it until you clear it, for example on the form's `reset` event. |

### Events

| Name | Description |
| --- | --- |
| `change` | Event occurs when the checked value has been changed. |
| `update:modelValue` | Emit the new checked state whenever there’s a change event. |

## CFormCheck

```jsx
import { CFormCheck } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `button` | `object` | - | Create button-like checkboxes and radio buttons. |
| `falseValue` | `string` | - | Use in conjunction with the v-model directive to specify the value that should be assigned to the bound variable when the checkbox is in the `false` state. |
| `feedback` | `string` | - | Provide valuable, actionable feedback. |
| `feedbackInvalid` | `string` | - | Provide valuable, actionable feedback. |
| `feedbackValid` | `string` | - | Provide valuable, actionable invalid feedback when using standard HTML form validation which applied two CSS pseudo-classes, `:invalid` and `:valid`. |
| `id` | `string` | - | The id global attribute defines an identifier (ID) that must be unique in the whole document. |
| `indeterminate` | `boolean` | - | Input Checkbox indeterminate Property |
| `inline` | `boolean` | - | Group checkboxes or radios on the same horizontal row by adding. |
| `invalid` | `boolean` | - | Mark the control invalid. |
| `label` | `string` | - | The element represents a caption for a component. |
| `modelValue` | `array\|boolean\|string` | - | The default name for a value passed using v-model. |
| `theme` | `Color` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `trueValue` | `string` | - | Use in conjunction with the v-model directive to specify the value that should be assigned to the bound variable when the checkbox is in the `true` state. |
| `type` | `string` | `'checkbox'` | Specifies the type of component. |
| `valid` | `boolean` | - | Mark the control valid. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid` without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`. A native form reset emits nothing, so the state stays through it until you clear it, for example on the form's `reset` event. |
| `value` | `string` | - | The value attribute of component. |

### Events

| Name | Description |
| --- | --- |
| `change` | Event occurs when the checked value has been changed. |
| `update:modelValue` | Emit the new value whenever there’s a change event. |

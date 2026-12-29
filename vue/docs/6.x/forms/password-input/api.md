# Vue Password Input Component API

> Explore the API reference for the Vue Password Input component and discover how to effectively utilize its props for customization.

## CPasswordInput

```jsx
import { CPasswordInput } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaToggleLabel` | `string` | `'Toggle password visibility'` | Sets the accessible label (`aria-label`) for the toggle password visibility button. This improves accessibility for screen readers and should describe the action, e.g. `"Show password"` or `"Hide password"`. |
| `disabled` | `boolean` | - | Disables the password input field. When `true`, the user cannot interact with the field, and the visibility toggle is disabled with it. |
| `feedback` | `string` | - | General feedback text shown below the input. |
| `feedbackInvalid` | `string` | - | Feedback text shown when input is invalid. |
| `feedbackValid` | `string` | - | Feedback text shown when input is valid. |
| `floatingClassName` | `string` | - | Class for the floating label wrapper. |
| `floatingLabel` | `string` | - | Floating label text. |
| `floatingLabelAlways` | `boolean` | - | Keeps the floating label floated and the placeholder visible while the field is empty. |
| `id` | `string` | - | ID of the input element. |
| `invalid` | `boolean` | - | Marks the input as invalid. |
| `label` | `string` | - | Main label for the input. |
| `modelValue` | `string` | - | The value of the password input. Bound with `v-model` typing asks your page for the new value, and a value the page turns down goes back into the field; passed one-way it sets the text and the user edits it from there until you pass a new one. |
| `readOnly` | `boolean` | - | Makes the input read-only, allowing text selection only. |
| `showPassword` | `boolean` | `undefined` | The visibility of the password — `true` renders the input as type `"text"` instead of `"password"`. Bind it with `v-model:show-password` to hand control to the parent; passed one-way it seeds the starting state and the input keeps managing itself. |
| `size` | `String as () => 'sm' \| 'lg' \| undefined` | `undefined` | Sets the visual size of the input. Accepts `'sm'`, `'lg'`, or undefined. |
| `text` | `string` | - | Helper or hint text displayed below the input. |
| `tooltipFeedback` | `boolean` | - | Enables tooltip-style validation feedback messages. |
| `valid` | `boolean` | - | Marks the input as valid. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid` without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`. A native form reset emits nothing, so the state stays through it until you clear it, for example on the form's `reset` event. |
| `value` | `string` | - | The value when `v-model` is not used — followed whenever you change it, like a one-way `model-value`. |

### Events

| Name | Description |
| --- | --- |
| `change` |  |
| `update:modelValue` |  |
| `update:showPassword` | Callback fired when the visibility toggle requests a new state, receiving the requested visibility. |

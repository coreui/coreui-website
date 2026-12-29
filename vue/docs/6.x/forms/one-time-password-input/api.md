# Vue One-Time Password Input Component API

> Explore the API reference for the Vue One-Time Password Input component and discover how to effectively utilize its props for customization.

## COneTimePassword

```jsx
import { COneTimePassword } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `autoSubmit` | `boolean` | `false` | Submits the form when the user completes a new code, after `complete`, once the code is the value you hold. |
| `connected` | `boolean` | `false` | Joins the slots into one field with shared borders. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `feedback` | `string` | - | Feedback for the current `validationState`, rendered only while the state is set and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `string` | - | Provide valuable, actionable feedback. |
| `feedbackValid` | `string` | - | Provide valuable, actionable invalid feedback when using standard HTML form validation which applied two CSS pseudo-classes, `:invalid` and `:valid`. |
| `groups` | `number[]` | - | Group sizes that get a separator between them, such as `[3, 3]`. The last size repeats. |
| `id` | `string` | - | ID attribute of the input. |
| `invalid` | `boolean` | - | Mark the control invalid. |
| `label` | `string` | - | Add a caption for a component. |
| `length` | `number` | `6` | Number of slots, and the `maxlength` of the input. |
| `mask` | `boolean` | `false` | Draws a dot (`•`) for each character and makes the input a password field. |
| `modelValue` | `string\|number` | - | The code. Bound with `v-model` typing, a paste and a form reset ask your page for the new code and the slots show the code you hold; passed one-way it sets the code and the user edits it from there until you pass a new one. |
| `name` | `string` | - | Name of the input the code is submitted under. Without it the code is not submitted with the form. |
| `pasteTransformer` | `(text: string) => string` | - | Turns pasted, autofilled or inserted text before the type filter runs. |
| `placeholder` | `string` | - | Placeholder drawn in the empty slots: one character repeats in every slot, a longer text gives one character per slot. |
| `required` | `boolean` | `false` | Makes the code required: an empty code blocks the submit. An incomplete code blocks it always. |
| `separator` | `string` | `'·'` | Character drawn between groups. |
| `size` | `string` | - | Sets the visual size of the Vue.js one time password (OTP) input. Use 'sm' for small or 'lg' for large input fields. |
| `text` | `string` | - | Add helper text to the component. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `type` | `string` | `'numeric'` | Accepted characters: `'numeric'`, `'alphanumeric'` or `'alpha'`. The type sets the default `inputmode` and `pattern` of the input. |
| `valid` | `boolean` | - | Mark the control valid. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class on the `.otp` container; `'invalid'` also sets `aria-invalid` on the input without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`, which a native form reset that changes the value emits as well. |
| `value` | `string\|number` | - | The code when `v-model` is not used — followed whenever you change it, like a one-way `model-value`. |

### Events

| Name | Description |
| --- | --- |
| `change` | Callback triggered when the user changes the code, and when a native form reset changes it. |
| `complete` | Callback triggered when the user completes a new code, once the code is the value you hold. |
| `update:modelValue` | Callback triggered when the user changes the code, and when a native form reset changes it. |

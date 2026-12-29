# React One Time Password Input Component API

> Explore the API reference for the React One Time Password Input component and discover how to effectively utilize its props for customization.

## COneTimePassword

```jsx
import { COneTimePassword } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `autoSubmit` | `boolean` | `false` | Submits the form when the user completes a new code, after `onComplete`, once the code is the value you hold. |
| `className` | `string` | - | A string of all className you want applied to the `.otp` container. |
| `connected` | `boolean` | `false` | Joins the slots into one field with shared borders. |
| `defaultValue` | `string \| number` | - | Initial value for uncontrolled React.js one time password input. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `feedback` | `ReactNode` | - | Feedback for the current `validationState` — rendered only while the state is set, and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `ReactNode` | - | Feedback the stylesheet reveals while the control is invalid — always rendered, so it works with client-side validation, where the browser decides the state. |
| `feedbackValid` | `ReactNode` | - | Feedback the stylesheet reveals while the control is valid — always rendered, so it works with client-side validation, where the browser decides the state. |
| `groups` | `number[]` | - | Group sizes that get a separator between them, such as `[3, 3]`. The last size repeats. |
| `id` | `string` | - | ID attribute of the input. |
| `invalid` | `boolean` | - | Mark the control invalid. |
| `label` | `ReactNode` | - | Add a caption for a component. |
| `length` | `number` | `6` | Number of slots, and the `maxlength` of the input. |
| `mask` | `boolean` | `false` | Draws a dot (`•`) for each character and makes the input a password field. |
| `name` | `string` | - | Name of the input the code is submitted under. Without it the code is not submitted with the form. |
| `onChange` | `((value: string) => void)` | - | Callback triggered when the user changes the code, and when a native form reset changes it. |
| `onComplete` | `((value: string) => void)` | - | Callback triggered when the user completes a new code, once the code is the value you hold. |
| `pasteTransformer` | `((text: string) => string)` | - | Turns pasted, autofilled or inserted text before the type filter runs. |
| `placeholder` | `string` | - | Placeholder drawn in the empty slots: one character repeats in every slot, a longer text gives one character per slot. |
| `required` | `boolean` | `false` | Makes the code required: an empty code blocks the submit. An incomplete code blocks it always. |
| `separator` | `string` | `·` | Character drawn between groups. |
| `size` | `"sm" \| "lg"` | - | Sets the visual size of the React.js one time password (OTP) input. Use 'sm' for small or 'lg' for large input fields. |
| `text` | `ReactNode` | - | Add helper text to the component. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `type` | `"numeric" \| "alphanumeric" \| "alpha"` | `numeric` | Accepted characters: `'numeric'`, `'alphanumeric'` or `'alpha'`. The type sets the default `inputMode` and `pattern` of the input. |
| `valid` | `boolean` | - | Mark the control valid. |
| `validationState` | `'valid' \| 'invalid' \| string` | - | The validation state, rendered as the `is-{state}` class on the `.otp` container; `'invalid'` also sets `aria-invalid` on the input, and does not block the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it; to clear it when the user changes the code, do it in `onChange`. |
| `value` | `string \| number` | - | Current value for controlled OTP input. When set, update it yourself from `onChange`, or the rendered code stays as it is. |

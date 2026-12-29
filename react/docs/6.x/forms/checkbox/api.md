# React Checkbox Component API

> Explore the API reference for the React Checkbox component and discover how to effectively utilize its props for customization.

## CCheckbox

```jsx
import { CCheckbox } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the input. |
| `indeterminate` | `boolean` | - | Display the checkbox in an indeterminate state - there is no HTML attribute for it, only this property. |
| `label` | `ReactNode` | - | The label rendered after the input, already wired to it with `htmlFor`. |
| `onChange` | `ChangeEventHandler<HTMLInputElement, HTMLInputElement>` | - | Method called on the native `change` event, when the user checks or unchecks the input. A radio unchecked by another one in its group and a form reset do not call it. |
| `size` | `"sm" \| "lg"` | - | Size the checkbox small or large. |
| `theme` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Sets the color context of the checked and indeterminate states to one of CoreUI’s themed colors. |
| `validationState` | `'valid' \| 'invalid' \| string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid`, and does not block the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it; to clear it when the user changes the checked state, do it in `onChange`. |

## CFormCheck

```jsx
import { CFormCheck } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `button` | `ButtonObject` | - | Create button-like checkboxes and radio buttons. |
| `className` | `string` | - | A string of all className you want applied to the component. With `button`, it goes on the label that draws the button; with `label` alone, on the `.form-check` wrapper; with neither, on the input. |
| `feedback` | `ReactNode` | - | Feedback for the current `validationState` — rendered only while the state is set, and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `ReactNode` | - | Feedback the stylesheet reveals while the control is invalid — always rendered, so it works with client-side validation, where the browser decides the state. |
| `feedbackValid` | `ReactNode` | - | Feedback the stylesheet reveals while the control is valid — always rendered, so it works with client-side validation, where the browser decides the state. |
| `floatingLabel` | `ReactNode` | - | Provide a floating label for the component — the text rests inside the field and floats once it has focus or a value. |
| `id` | `string` | - | The id global attribute defines an identifier (ID) that must be unique in the whole document. |
| `indeterminate` | `boolean` | - | Input Checkbox indeterminate Property. |
| `inline` | `boolean` | - | Group checkboxes or radios on the same horizontal row. |
| `invalid` | `boolean` | - | Set component validation state to invalid. |
| `label` | `ReactNode` | - | The element represents a caption for a component. |
| `onChange` | `ChangeEventHandler<HTMLInputElement, HTMLInputElement>` | - | Method called on the native `change` event, when the user checks or unchecks the input. A radio unchecked by another one in its group and a form reset do not call it. |
| `theme` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `type` | `"checkbox" \| "radio"` | `checkbox` | Specifies the type of component. |
| `valid` | `boolean` | - | Set component validation state to valid. |
| `validationState` | `'valid' \| 'invalid' \| string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid`, and does not block the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it; to clear it when the user changes the checked state, do it in `onChange`. |

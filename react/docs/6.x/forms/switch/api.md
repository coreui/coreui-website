# React Switch Component API

> Explore the API reference for the React Switch component and discover how to effectively utilize its props for customization.

## CSwitch

```jsx
import { CSwitch } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the input. |
| `label` | `ReactNode` | - | The label rendered after the input, already wired to it with `htmlFor`. |
| `onChange` | `ChangeEventHandler<HTMLInputElement, HTMLInputElement>` | - | Method called on the native `change` event, when the user checks or unchecks the input. A radio unchecked by another one in its group and a form reset do not call it. |
| `size` | `"sm" \| "lg" \| "xl"` | - | Size the switch small, large or extra large. |
| `theme` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Sets the color context of the checked state to one of CoreUI’s themed colors. |
| `validationState` | `'valid' \| 'invalid' \| string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid`, and does not block the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it; to clear it when the user changes the checked state, do it in `onChange`. |

## CFormSwitch

```jsx
import { CFormSwitch } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the component. |
| `id` | `string` | - | The id global attribute defines an identifier (ID) that must be unique in the whole document. |
| `invalid` | `boolean` | - | Set component validation state to invalid. |
| `label` | `ReactNode` | - | The element represents a caption for a component. |
| `onChange` | `ChangeEventHandler<HTMLInputElement, HTMLInputElement>` | - | Method called on the native `change` event, when the user checks or unchecks the input. A radio unchecked by another one in its group and a form reset do not call it. |
| `size` | `"lg" \| "xl"` | - | Size the component large or extra large. Works only with `switch`. |
| `theme` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `type` | `"checkbox" \| "radio"` | `checkbox` | Specifies the type of component. |
| `valid` | `boolean` | - | Set component validation state to valid. |
| `validationState` | `'valid' \| 'invalid' \| string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid`, and does not block the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it; to clear it when the user changes the checked state, do it in `onChange`. |

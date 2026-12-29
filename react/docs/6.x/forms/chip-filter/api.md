# React Chip Filter Component API

> Explore the API reference for the React Chip Filter component and all available CChipFilter props.

## CChipFilter

```jsx
import { CChipFilter } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `(ElementType & "symbol") \| (ElementType & "object") \| (ElementType & "div") \| (ElementType & "slot") \| (ElementType & "style") \| ... 175 more ...` | `div` | Specifies the root element or custom component used by the React Chip Filter component. |
| `chips` | `(string \| CChipSetItem)[]` | - | Renders the options from data instead of children. Each item is a string or an object with a `value`, an optional `label`, and any `CChip` props. Children are used when this is omitted. |
| `className` | `string` | - | Adds custom classes to the React Chip Filter root element. |
| `defaultValue` | `string[]` | - | Sets the initial uncontrolled selection of the React Chip Filter component. |
| `disabled` | `boolean` | - | Disables every chip rendered by the React Chip Filter component. |
| `feedback` | `ReactNode` | - | Feedback for the current `validationState`, rendered only while the state is set and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `ReactNode` | - | Feedback the stylesheet reveals while the control is invalid. It is always rendered, so it works with client-side validation, where the browser decides the state. |
| `feedbackValid` | `ReactNode` | - | Feedback the stylesheet reveals while the control is valid. It is always rendered, so it works with client-side validation, where the browser decides the state. |
| `id` | `string` | - | Sets the `id` of the React Chip Filter root element. |
| `label` | `ReactNode` | - | Renders a label above the React Chip Filter component and names the list with it. |
| `name` | `string` | - | Name the selected values are submitted under, one entry per selected chip. Without it the selection is not submitted with the form. |
| `onChange` | `((value: string[]) => void)` | - | Callback fired once per change with the selected chip values of the React Chip Filter component. |
| `required` | `boolean` | - | Makes the hidden field that carries the selection required, so an empty React Chip Filter component blocks the submit, and marks the list `aria-required`. |
| `selectedIcon` | `ReactNode` | - | Replaces the check icon shown by selected chips with a custom icon node. |
| `selectionMode` | `"single" \| "multiple"` | - | Sets how many chips can be selected at once in the React Chip Filter component. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `typeahead` | `boolean` | `true` | Moves focus to the chip whose label starts with the typed characters. |
| `validationState` | `'valid' \| 'invalid' \| string` | - | The validation state, rendered as the `is-{state}` class on the root; `'invalid'` also sets `aria-invalid` on the list, and does not block the submit. |
| `value` | `string[]` | - | Controls the selected chip values of the React Chip Filter component. |

# Vue Chip Input Component API

> Explore the API reference for the Vue Chip Input component and discover how to effectively utilize its props for customization.

## CChipInput

```jsx
import { CChipInput } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaAddedAnnouncement` | `string \| ((labels: string[]) => string)` | `'added'` | Sets the wording announced when chips are added: a word that follows their labels, joined with commas, or a function that receives the labels and returns the whole message. |
| `ariaRemovedAnnouncement` | `string \| ((labels: string[]) => string)` | `'removed'` | Sets the wording announced when chips are removed: a word that follows their labels, joined with commas, or a function that receives the labels and returns the whole message. |
| `ariaRemoveLabel` | `string \| ((label: string) => string)` | `'Remove'` | Names each chip's remove button with the chip's value: a string has `{label}` replaced by it, or gets it appended when there is no `{label}` (`Remove Vue`); a function receives the value and returns the whole name. |
| `chipClassName` | `ChipClassName` | `undefined` | Adds custom classes to chips rendered by the component. Accepts a static class string or a resolver function based on chip value. |
| `createOnBlur` | `boolean` | `true` | Creates a new chip when the component loses focus with a pending value. |
| `disabled` | `boolean` | - | Toggle the disabled state for the component. |
| `feedback` | `string` | - | Feedback for the current `validationState` — rendered only while the state is set, and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `string` | - | Feedback the stylesheet reveals while the control is invalid — always rendered, so it works with client-side validation, where the browser decides the state. |
| `feedbackValid` | `string` | - | Feedback the stylesheet reveals while the control is valid — always rendered, so it works with client-side validation, where the browser decides the state. |
| `id` | `string` | - | Sets the `id` of the internal text input rendered by the component. |
| `label` | `string\|object` | - | Renders an inline label inside the component container. |
| `maxChips` | `number` | `null` | Sets the maximum number of chips that can be created in the component. |
| `modelValue` | `string[]` | `undefined` | The chip values. Bound with `v-model` adding or removing a chip asks your page for the new values; passed one-way they set the chips and the user edits them from there until you pass new values. |
| `name` | `string` | - | Name the chips are submitted under, one entry per chip. Without it the chips are not submitted with the form. |
| `placeholder` | `string` | `''` | Sets placeholder text for the internal input of the component. |
| `readOnly` | `boolean` | - | Toggle the readonly state for the component. |
| `removable` | `boolean` | `true` | Displays remove buttons on chips managed by the component. |
| `required` | `boolean` | - | Makes the hidden field that carries the chips required, so an empty component blocks the submit, and marks the text input `aria-required`. |
| `separator` | `string` | `','` | Sets the separator character used to create chips while typing or pasting in the component. |
| `size` | `string` | - | Size the component small or large. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class on the frame; `'invalid'` also sets `aria-invalid` on the text input without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`, which a native form reset that changes the value emits as well. |

### Events

| Name | Description |
| --- | --- |
| `blur` | Callback fired when the user leaves the field. |
| `add` | Event occurs when the component adds a new chip. |
| `change` | Event occurs when the value list changes. |
| `input` | Event occurs when the internal text input value changes. |
| `remove` | Event occurs when the component removes a chip. |
| `update:modelValue` | Emit the new value whenever there's a change. |

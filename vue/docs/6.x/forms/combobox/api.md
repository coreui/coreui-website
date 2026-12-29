# Vue Combobox Component API

> Explore the API reference for the Vue Combobox component and discover how to effectively utilize its props for customization.

## CCombobox

```jsx
import { CCombobox } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaSearchLabel` | `string` | `'Search options'` | A string that provides an accessible name for the search field. |
| `caretIcon` | `boolean \| VNode \| string` | `undefined` | The caret drawn at the end of the toggle. Pass `false` to draw none. |
| `container` | `HTMLElement \| (() => HTMLElement) \| string` | `'body'` | The element the panel is rendered into instead of `document.body`. Implies `portal`. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `disabled` | `boolean` | - | Turns the control off: the panel never opens and the list box is disabled with it. |
| `emptyLabel` | `string` | `'No results found'` | Text of the row shown when nothing is left to pick, announced to screen readers once the open list has been empty for half a second. An empty string leaves the row out. |
| `feedback` | `string` | - | Feedback for the current `validationState` — rendered only while the state is set, and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `string` | - | Feedback the stylesheet reveals while the control is invalid — always rendered, so it works with client-side validation, where the browser decides the state. |
| `feedbackValid` | `string` | - | Feedback the stylesheet reveals while the control is valid — always rendered, so it works with client-side validation, where the browser decides the state. |
| `floatingLabel` | `string` | - | Renders a floating label inside the field, wrapped in `.form-floating`. The text also becomes the accessible name of the toggle. The label stays floated above the value or the placeholder, as over a native select. |
| `floatingLabelAlways` | `boolean` | - | Adds `.form-floating-always` to the wrapper of the floating label, like in the other fields. The label of a combobox floats without it too. |
| `indicator` | `ListBoxIndicator` | `'none'` | Renders a checkbox in every option, so a multiple selection reads as a list of checkboxes. |
| `label` | `string` | - | Add a caption for a component. It becomes the accessible name of the toggle. |
| `loading` | `boolean` | - | When set, the options list is marked busy and shows a row with a spinner and `loadingLabel` below its options while you fetch them; the options it shows can still be picked. The panel opens on the selected option once it is listed. |
| `loadingLabel` | `string` | `'Loading…'` | Text of the loading row below the options, announced to screen readers when the shown list starts loading or the list shows up loading. |
| `modelValue` | `string \| string[] \| null` | `undefined` | The selected values. Bound with `v-model` a pick asks your page for the new value; passed one-way the combobox selects from there until you pass a new one. |
| `multiple` | `boolean` | - | Toggles options instead of replacing the selection, and keeps the panel open. |
| `name` | `string` | - | Name of the hidden select the value is submitted under. With `multiple` it posts one key per value, as a `<select multiple>` does: `tags=a&tags=b&tags=c`. Without a name the combobox is not submitted with the form. |
| `options` | `ListBoxOption[]` | - | The options to render. Every entry renders as a `<CListBoxOption>` showing its `label`; the `options` slot replaces that content, called with `option` and `index`. |
| `placeholder` | `string` | `''` | Text shown in the toggle while nothing is selected. It carries `.combobox-placeholder` while it stands for an empty value. |
| `portal` | `boolean` | - | Renders the panel through a portal: into the open `<dialog>` the field sits in, otherwise into `document.body`. |
| `required` | `boolean` | - | Makes the hidden select that carries the value required, so an empty combobox blocks the submit. |
| `search` | `ListBoxSearch` | `false` | Puts a search field at the top of the panel. `true` filters the list itself; `'external'` filters nothing and reports every keystroke through the `search` event instead. |
| `searchNormalize` | `boolean` | - | Compares both sides of the filter without their diacritics, so `zoe` matches `Zoë`. |
| `searchPlaceholder` | `string` | `'Search'` | Placeholder of the search field. |
| `selectedLabel` | `CountLabel` | `() => defaultSelectedLabel` | What the toggle shows past one selected option in the `multiple` mode. A function `(count, total) => string`, or a string in which `{count}` and `{total}` are replaced. |
| `selectionLimit` | `number` | - | The number of options the selection stops at, in the `multiple` mode. |
| `show` | `boolean` | `undefined` | The visibility of the panel. Bound with `v-model:show` opening and closing ask your page; passed one-way it opens or closes the panel, which the user then toggles. |
| `size` | `string` | - | Size the toggle the way a text input of the same size is sized. |
| `text` | `string` | - | Add helper text to the component. It describes the toggle to assistive technologies. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `total` | `number` | - | Sets `{total}` of `selectedLabel`. Leave it out to count the options in the list; with external search give the number of records. |
| `typeahead` | `boolean` | `true` | Move the highlight to the option matching what the user types. The buffer resets after 1000 ms. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class on the toggle, with the feedback message in its `aria-describedby`; a given state does not block the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`, which a native form reset that changes the value emits as well. |
| `value` | `string \| string[] \| null` | `undefined` | The selected values when `v-model` is not used — followed whenever you change it, like a one-way `model-value`. |

### Events

| Name | Description |
| --- | --- |
| `blur` | Callback fired when the user leaves the field. Moving the focus into the open panel does not count as leaving. |
| `change` | Callback fired when the selection changes. The value is an array in the `multiple` mode, a string or `null` otherwise. |
| `hidden` | Callback fired once the panel has closed, after its exit transition. |
| `hide` | Callback fired when the panel starts closing, before its exit transition. It does not fire on mount and cannot cancel the change. |
| `search` | Callback fired when the search field changes. In the `'external'` search mode it is the only report the component makes — nothing is filtered here. |
| `selectionLimit` | Callback fired when `selectionLimit` refuses a pick, with the limit and the value that did not fit. |
| `show` | Callback fired when the panel opens, with it in the document and before its entry transition. It also fires once on mount when the panel starts open, and it cannot cancel the change. |
| `shown` | Callback fired when the panel has finished its entry transition, and once on mount when it starts open. |
| `update:show` | Emit the visibility of the panel to support the `v-model:show` binding. |
| `update:modelValue` | Emit the selected value to support the `v-model` binding. |

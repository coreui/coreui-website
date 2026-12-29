# Vue Multi Select Component API

> Explore the API reference for the Vue Multi Select component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CMultiSelect

```jsx
import { CMultiSelect } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `allowCreateOptions` | `boolean` | - | Allow users to create options if they are not in the list of options. |
| `ariaAddedAnnouncement` | `string \| ((labels: string[]) => string)` | `'added'` | Announced after a pick that leaves the focus in the search input: Enter on the typed text, or a pick with `clearSearchOnSelect`, when `multiple` is on. A string follows the added labels (`Angular added`); a function receives them and returns the whole message. A pick that leaves the focus on the option is not announced, since the option says it is selected. |
| `ariaChipRemoveLabel` | `string \| ((label: string) => string)` | `'Remove'` | Names a chip's remove button with the selected option's label: a string has `{label}` replaced by it, or gets it appended when there is no `{label}` ("Remove Angular"); a function receives the label and returns the whole name. |
| `ariaCleanerLabel` | `string` | `'Clear all selections'` | A string that provides an accessible label for the cleaner button. This label is read by screen readers to describe the action associated with the button. |
| `ariaPickerLabel` | `string` | `'Toggle options list'` | A string that provides an accessible label for the indicator button. This label is read by screen readers to describe the action associated with the button. |
| `ariaRemovedAnnouncement` | `string \| ((labels: string[]) => string)` | `'removed'` | Announced after a value is removed through its chip, Backspace or the cleaner, or deselected in the list with the focus left in the search input. A string follows the removed labels (`Angular removed`); a function receives them and returns the whole message. |
| `ariaSearchLabel` | `string` | `'Search'` | Second part of the accessible name of the search input, after the name of the control (when `search` is enabled). |
| `ariaTagDeleteLabel` | `string` | `undefined` | Accessible label prefix for a chip's remove button. While it is set, it takes precedence over `ariaChipRemoveLabel`. |
| `cleaner` | `boolean` | `true` | Enables selection cleaner element. |
| `clearSearchOnSelect` | `boolean` | - | Clear current search on selecting an item. |
| `container` | `HTMLElement \| (() => HTMLElement) \| string` | `'body'` | Appends the dropdown to a specific element. You can pass an HTML element or function that returns a single element. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `deselectAllLabel` | `string` | `'Deselect all'` | Sets the select all button label shown once everything is selected. The button is a toggle: it shows `selectAllLabel` (and selects all) until everything is selected, then shows `deselectAllLabel` (and deselects all). |
| `deselectFilteredLabel` | `string` | `'Deselect filtered'` | Sets the deselect filtered button label (used with `selectAllMode="filtered"`). |
| `disabled` | `boolean` | - | Toggle the disabled state for the component. |
| `feedback` | `string` | - | Feedback for the current `validationState`, rendered only while the state is set and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `string` | - | Provide valuable, actionable feedback. |
| `feedbackValid` | `string` | - | Provide valuable, actionable invalid feedback when using standard HTML form validation which applied two CSS pseudo-classes, `:invalid` and `:valid`. |
| `floatingLabel` | `string` | - | Renders a floating label inside the field — the component wraps its frame in `.form-floating` and the text also becomes the field's accessible name. |
| `floatingLabelAlways` | `boolean` | - | Keeps the floating label floated and the placeholder visible while the field is empty. |
| `globalSearch` | `boolean` | `true` | Routes typing to the search box from anywhere in the component, so a keystroke never depends on where the focus sits. Set to `false` to keep it local: the search box then filters only while it has the focus, and typing over the options list jumps to the first option that starts with what was typed, except with `search="external"`, where the list holds only the last results. Needs `search`. |
| `hideSelectAllOnSearchNoResults` | `boolean` | `true` | Hide the dropdown header with the built-in select all button when a search filter leaves no matching options. Set to `false` to keep the select all button visible even when there are no results. |
| `id` | `string` | - | Set the id attribute for the native select element. |
| `indicator` | `string` | `'checkbox'` | Sets option style. |
| `invalid` | `boolean` | - | Mark the control invalid. |
| `label` | `string` | - | Add a caption for a component. |
| `loading` | `boolean` | - | When set, the options list is marked busy and shows a row with a spinner and `loadingLabel` below its options while you fetch them; the options it shows can still be picked. |
| `loadingLabel` | `string` | `'Loading…'` | Text of the loading row below the options, announced to screen readers when the shown list starts loading or the list shows up loading. |
| `modelValue` | `number \| string \| (number \| string)[] \| null` | `undefined` | The selection, matched against the option values. Bound with `v-model` a pick asks your page for the new values; passed one-way it starts the selection, also for options that arrive later, and the component manages it until you pass a new one. |
| `multiple` | `boolean` | `true` | It specifies that multiple options can be selected at once. |
| `name` | `string` | - | Name of the native select the selection is submitted under. Without it the selection is not submitted with the form. |
| `options` | `(Option \| OptionsGroup)[]` | `() => []` | List of option elements. |
| `optionsGroupsSelectable` | `boolean` | - | Makes each options group label a toggle that selects or deselects the group's visible options. With `indicator="checkbox"` (and `multiple`) the label shows a tri-state checkbox indicator (`none` / `all` / `indeterminate`) reflecting the group's selection. |
| `optionsMaxHeight` | `number\|string` | `'auto'` | Sets maxHeight of options list. |
| `pickerIcon` | `boolean` | `true` | The button that opens the options menu. Set to `false` to render no button; replace the artwork through the `pickerIcon` slot. |
| `placeholder` | `string` | `'Select...'` |  |
| `required` | `boolean` | - | When it is present, it indicates that the user must choose a value before submitting the form. |
| `resetSelectionOnOptionsChange` | `boolean` | - | Empties the selection when the options bring different values, then takes the options marked `selected` (or the values you passed one-way among them), up to `selectionLimit`; bound with `v-model` it only asks for the empty selection. For options that depend on another field, so outdated picks do not travel on. |
| `search` | `Search` | `true` | Renders a search box in the control. `true` filters the options as the user types; `'external'` hands the filtering to your code: the component shows the options you pass and reports what the user types through `filter-change`. |
| `searchNoResultsLabel` | `string` | `'No results found'` | Text of the row shown when no option is left to pick, announced to screen readers once the open list has been empty for half a second. |
| `selectAll` | `boolean` | `true` | Enables select all button. |
| `selectAllLabel` | `string` | `'Select all'` | Sets the select all button label. |
| `selectAllMode` | `string` | `'all'` | Determines what the select all button operates on: all options (`'all'`) or only the currently filtered (search-visible) options (`'filtered'`). |
| `selectedLabel` | `CountLabel` | `() => defaultSelectedLabel` | Sets the counter selection label: a function `(count, total) => string`, or a string in which `{count}` and `{total}` are replaced. `total` is the number of options in the list, disabled ones, the ones inside a group and the ones the user created included, so a disabled option shows that not everything is selected, plus any selected value the options lack, so it never falls below `count`, unless `total` gives a number of its own. |
| `selectFilteredLabel` | `string` | `'Select filtered'` | Sets the select filtered button label (used with `selectAllMode="filtered"`). |
| `selectionLimit` | `number` | `null` | Sets the maximum number of options that can be selected. The select all button stays enabled and selects options up to the limit, then toggles to deselect all once the limit is reached. The `selectionLimit` event fires when a user tries to select more options than allowed. |
| `selectionType` | `string` | `'chips'` | Sets the selection style. `chips` renders the selection as chips; `tags` is a deprecated name for `chips` (since 6.0.0). |
| `show` | `boolean` | `undefined` | Control the open state of the dropdown panel. When set, the panel renders what `show` says and dismiss gestures only emit `update:show` — nothing closes until the parent flips the prop. Supports the `v-model:show` binding. |
| `size` | `string` | `undefined` | Size the component small or large. |
| `teleport` | `boolean` | `false` | Generates dropdown menu using Teleport: into the open `<dialog>` the field sits in, otherwise into `body`. |
| `text` | `string` | - | Add helper text to the component. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `total` | `number` | - | Sets `{total}` of `selectedLabel`. Leave it out to count the options in the list; with external search give the number of records your data source holds, which the component cannot see. |
| `valid` | `boolean` | - | Mark the control valid. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid`. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`, which a native form reset that changes the value emits as well. |
| `value` | `number \| string \| (number \| string)[]` | `undefined` | The selection when `v-model` is not used — followed whenever you change it, like a one-way `model-value`. |
| `virtualScroller` | `boolean` | - | Enable virtual scroller for the options list. |
| `visible` | `boolean` | `undefined` | Toggle the visibility of multi select dropdown. |
| `visibleItems` | `number` | `10` | Amount of visible items when virtualScroller is set to `true`. |

### Events

| Name | Description |
| --- | --- |
| `blur` | Callback fired when the user leaves the field. Moving the focus into the open panel does not count as leaving. |
| `change` | Execute a function when the user or the component changes the selection: a pick, a native reset of the form, or `resetSelectionOnOptionsChange`. A selection you give through `v-model`, `value` or options marked `selected` does not fire it, unless `resetSelectionOnOptionsChange` replaced the selection with it. With `v-model` it is a request. |
| `clear` | Callback fired after `change` when the cleaner removes the selection, apart from disabled options. With `value` set it reports the request. |
| `filterChange` | Execute a function when the filter value changed. |
| `hidden` | Callback fired once the options menu has closed, after its exit transition. |
| `hide` | Callback fired when the options menu starts closing, before its exit transition. It does not fire on mount and cannot cancel the change. |
| `selectionLimit` | Execute a function when the user tries to select more options than allowed by `selectionLimit`. |
| `show` | Callback fired when the options menu opens, with it in the document and before its entry transition. It also fires once on mount when the options menu starts open, and it cannot cancel the change. |
| `shown` | Callback fired when the options menu has finished its entry transition, and once on mount when it starts open. |
| `update:modelValue` | Emit the selected values to support the `v-model` binding: an array with `multiple`, a single value or `null` without it. |
| `update:show` | Emit the requested open state to support the `v-model:show` binding — a dismiss gesture (Escape, outside click) or any internal toggle. |

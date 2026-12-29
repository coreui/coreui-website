# Vue Autocomplete Component API

> Explore the API reference for the Vue Autocomplete component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CAutocomplete

```jsx
import { CAutocomplete } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `allowOnlyDefinedOptions` | `boolean` | - | Only allow selection of predefined options. When `true`, users cannot enter custom values that are not in the options list. When `false`, users can enter and select custom values. |
| `ariaCleanerLabel` | `string` | `'Clear selection'` | Sets the accessible label (`aria-label`) for the cleaner button, describing its action for screen readers. |
| `ariaPickerLabel` | `string` | `'Toggle options list'` | Sets the accessible label (`aria-label`) for the indicator button that toggles the options list. |
| `cleaner` | `boolean` | - | Enables the cleaner: a button that empties the field, the selection and the text. It shows when an option is selected and, unless `allowOnlyDefinedOptions` is set, when the field holds text, never while the component is disabled or read-only. With `value` set, the field empties once you take the `null` it reports. It stays out of the Tab order and gives the focus back to the field. |
| `clearSearchOnSelect` | `boolean` | `true` | Whether a pick, or <kbd>Enter</kbd> on text that names no option, empties the search the options are filtered by, so the list opens in full next time. The field shows the picked option's label either way. |
| `container` | `HTMLElement \| (() => HTMLElement) \| string` | `'body'` | The element the options panel is rendered into instead of `document.body`. Implies `portal`. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `disabled` | `boolean` | - | Toggle the disabled state for the component. |
| `feedback` | `string` | - | Feedback for the current `validationState`, rendered only while the state is set and styled after it. For the client-side mode, where the browser owns the state, use `feedbackValid` and `feedbackInvalid` instead. |
| `feedbackInvalid` | `string` | - | Provide valuable, actionable invalid feedback when using standard HTML form validation which applied `invalid` prop. |
| `feedbackValid` | `string` | - | Provide valuable, actionable valid feedback when using standard HTML form validation which applied `valid` prop. |
| `floatingLabel` | `string` | - | Renders a floating label inside the field — the component wraps its frame in `.form-floating` and the text also becomes the field's accessible name. |
| `floatingLabelAlways` | `boolean` | - | Keeps the floating label floated and the placeholder visible while the field is empty. |
| `globalSearch` | `boolean` | `true` | Routes typing to the field from anywhere in the component, so a keystroke never depends on where the focus sits. Set to `false` to keep it local: a keystroke then counts only while the field has the focus. |
| `highlightOptionsOnSearch` | `boolean` | - | Highlight options that match the search criteria. |
| `id` | `string` | - | Set the id attribute for the native input element. |
| `inputValue` | `string` | `undefined` | The text of the field. Bind it with `v-model:input-value` to control it: the field then shows this text and nothing else, and typing, a pick and the cleaner ask for a new text through `update:inputValue`. Passed one-way it sets the text the field starts with and goes back to on a form reset, and the user edits it from there until you pass a new one; it filters the options like typed text, without a hint, and a selected option writes its label over it. When `v-model` is bound as well, a value you change leaves a bound text alone: set both. A value you clear still asks for an empty text when the field shows the selected option's label. |
| `invalid` | `boolean` | - | Mark the control invalid. |
| `label` | `string` | - | Add a caption for a component. |
| `loading` | `boolean` | - | When set, the options list is marked busy and shows a row with a spinner and `loadingLabel` below its options while you fetch them; the options it shows can still be picked. An arrow that opened the panel lands on its option once the options are in. |
| `loadingLabel` | `string` | `'Loading…'` | Text of the loading row below the options, announced to screen readers when the shown list starts loading or the list shows up loading. |
| `modelValue` | `number \| string \| null` | `undefined` | The selection: the value of the selected option, or `null` (an empty string too) for none, matched against the option values compared as text, so `1` and `'1'` select the same option. Bound with `v-model` a pick asks your page for the new value and the field keeps the label of a selected option that leaves `options`. Passed one-way it is applied as soon as the options contain it, unless the user has picked, typed or cleared by then, and a new value you pass later is applied again. |
| `name` | `string` | - | Name of the text input the form posts. That input holds what the user sees, the selected option's label or their own text when `allowOnlyDefinedOptions` is off, so `{ value: 'ng', label: 'Angular' }` posts `Angular`, not `ng`. Without a name the autocomplete is not submitted with the form. |
| `options` | `(Option \| OptionsGroup \| string)[]` | `() => []` | List of option elements. |
| `optionsMaxHeight` | `number\|string` | `'auto'` | Sets maxHeight of options list. |
| `pickerIcon` | `boolean` | - | Show dropdown indicator/arrow button. It is out of the Tab order: Arrow Down, Arrow Up and F4 open the list from the field. |
| `placeholder` | `string` | - | Specifies a short hint that is visible in the search input. |
| `portal` | `boolean` | - | Renders the options panel through a portal: into the open `<dialog>` the field sits in, otherwise into `document.body`. |
| `readOnly` | `boolean` | - | Toggle the readonly state for the component. |
| `required` | `boolean` | - | When it is present, it indicates that the user must choose a value before submitting the form. |
| `resetSelectionOnOptionsChange` | `boolean` | - | Empties the selection when `options` brings a different set of values, then takes the option marked `selected` and reports the new selection once through `update:modelValue` and `change`; a `value` still waiting for its option is taken without an event, unless a form reset waits for it. With `v-model` it only asks for no selection the same way. The same values in another order keep the selection. Text the user typed stays, unless the new options mark an option. For options that depend on another field; leave it off with `search="external"`, where every answer brings different values. |
| `search` | `'external'` | `undefined` | `'external'` hands the filtering to your code: the component shows the options you pass and reports what the user types through `input`. |
| `searchNoResultsLabel` | `boolean\|string` | `false` | Sets the label for no results when filtering. With a label, typed text that matches nothing opens the list to show it, and screen readers hear it once the open list has been empty for half a second; without one the list stays closed. |
| `show` | `boolean` | `undefined` | Control the open state of the dropdown panel via `v-model:show`. When set, the panel renders what `show` says and dismiss gestures only emit `update:show`. |
| `showHints` | `boolean` | - | Show hint options based on the current input value: a preview of the first matching option, or of the highlighted option when its label starts with the text, while the list is open and nothing is selected. Only text the user types gets a hint, and closing the list dismisses it until the user types again. |
| `size` | `string` | `undefined` | Size the component small or large. |
| `text` | `string` | - | Add helper text to the component. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `valid` | `boolean` | - | Mark the control valid. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class on the frame; `'invalid'` also sets `aria-invalid` on the input without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it. A state is a verdict on the text it was given for: on `update:inputValue`, give it when the text is the one you judged and set it to `undefined` when it is another, so it follows the text in both directions, with `allowOnlyDefinedOptions` too; that event also reports the label a pick puts in the field after `update:modelValue` and the label of a `value` whose option arrives later. |
| `value` | `number \| string \| null` | `undefined` | The selection when `v-model` is not used — applied like a one-way `model-value` and followed whenever you change it. |
| `virtualScroller` | `boolean` | - | Enable virtual scroller for the options list. |
| `visible` | `boolean` | `undefined` | Toggle the visibility of autocomplete dropdown. |
| `visibleItems` | `number` | `10` | Amount of visible items when virtualScroller is enabled. |

### Events

| Name | Description |
| --- | --- |
| `blur` | Callback fired when the user leaves the field. |
| `change` | Execute a function when the selected option changes, with the option or `null` when the selection is cleared or the cleaner empties typed text. Text the user types without picking an option is not a selection: read it from `update:inputValue`. |
| `clear` | Callback fired after `change` when the cleaner empties a selection or typed text. Typing over a selection does not emit it. With `value` set it reports the request. |
| `hidden` | Callback fired once the dropdown has closed, after its exit transition. |
| `hide` | Callback fired when the dropdown starts closing, before its exit transition. It does not fire on mount and cannot cancel the change. |
| `input` | Execute a function when the search changes, the text the options are filtered by: as the user types, and with an empty string when the autocomplete empties it, for example after a pick or with the cleaner. Use it for external search; the text of the field comes through `update:inputValue`. |
| `show` | Callback fired when the dropdown opens, with it in the document and before its entry transition. It also fires once on mount when the dropdown starts open, and it cannot cancel the change. |
| `shown` | Callback fired when the dropdown has finished its entry transition, and once on mount when it starts open. |
| `update:inputValue` | Emit the new text of the field to support the `v-model:input-value` binding: as the user types, after a pick (the option's label), with the cleaner, on a form reset, and when the selection changes from outside. |
| `update:modelValue` | Emit the value of the selected option, or `null` when the selection is cleared, to support the `v-model` binding. |
| `update:show` | Emit the requested open state to support the `v-model:show` binding — a dismiss gesture (Escape, outside click, option pick) or any internal toggle. |

# Vue Date Range Input Component API

> Explore the API reference for the Vue Date Range Input component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CDateRangeInput

```jsx
import { CDateRangeInput } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaDayLabel` | `string` | `'Day'` | The `aria-label` of the day section. |
| `ariaEndLabel` | `string` | - | The accessible name of the end field, used when it has no floating label. Defaults to the `placeholder` of that field, or to "End date" without one. |
| `ariaHourLabel` | `string` | `'Hour'` | The `aria-label` of the hour section. |
| `ariaMeridiemLabel` | `string` | `'AM/PM'` | The `aria-label` of the meridiem section. |
| `ariaMinuteLabel` | `string` | `'Minute'` | The `aria-label` of the minute section. |
| `ariaMonthLabel` | `string` | `'Month'` | The `aria-label` of the month section. |
| `ariaQuarterLabel` | `string` | `'Quarter'` | The `aria-label` of the quarter section. |
| `ariaSecondLabel` | `string` | `'Second'` | The `aria-label` of the second section. |
| `ariaStartLabel` | `string` | - | The accessible name of the start field, used when it has no floating label. Defaults to the `placeholder` of that field, or to "Start date" without one. |
| `ariaWeekLabel` | `string` | `'Week'` | The `aria-label` of the week section. |
| `ariaYearLabel` | `string` | `'Year'` | The `aria-label` of the year section. |
| `autoFocus` | `boolean` | - | Focus the first section of the start date right after mounting. |
| `dayPlaceholder` | `string` | - | Replaces the `DD` the day section shows while it is empty. |
| `disabled` | `boolean` | - | Toggle the disabled state for both ends. |
| `disabledDateMessage` | `string` | `'This date is not available.'` | The message the browser shows for an end among `disabledDates` when it blocks the submit. |
| `disabledDates` | `DisabledDate \| DisabledDate[]` | `undefined` | Specify the list of dates that cannot be selected in either end. It can be a single `Date`, an `[start, end]` range, a matcher function, or an array of these. An end holding one blocks the submit. |
| `endDate` | `Date \| string \| null` | `undefined` | The end date — a `Date` or a date string. Passed one-way it seeds the field; bound with `v-model:end-date` it follows your state. |
| `endFloatingLabel` | `string` | - | The floating label of the end field. The text is also that field's accessible name. |
| `endName` | `string` | - | Name of the value input carrying the end date. Without it the end date is not submitted with the form. |
| `feedback` | `string` | - | Provide valuable, actionable feedback to your users with HTML5 form validation feedback. |
| `feedbackInvalid` | `string` | - | Provide valuable, actionable invalid feedback when using standard HTML form validation which applied `validationState="invalid"`. |
| `feedbackValid` | `string` | - | Provide valuable, actionable valid feedback when using standard HTML form validation which applied `validationState="valid"`. |
| `floatingClassName` | `string` | - | A string of all classes you want applied to the floating label wrapper. |
| `floatingLabel` | `string` | - | Wrap the whole range in a floating label. |
| `floatingLabelAlways` | `boolean` | - | Keeps the floating label floated and the placeholder visible while the field is empty. |
| `format` | `string \| ((locale: string) => DateSection[])` | `undefined` | The mask layout for both ends. A string is parsed as dayjs/moment or date-fns/luxon format tokens, a function receives the locale and returns the section layout, and `undefined` derives the layout from the locale. |
| `hourPlaceholder` | `string` | - | Replaces the `HH` (`hh` on a 12-hour clock) the hour section shows while it is empty. |
| `id` | `string` | - | The id attribute of the frame. |
| `inputDateParse` | `(value: string) => Date \| null` | `undefined` | Custom function to parse text pasted into either end into a `Date` object, e.g. with an external date library. |
| `invalidDateMessage` | `string` | `'This date does not exist.'` | The message the browser shows for an end holding a date that does not exist, such as 31 April, when it blocks the submit. |
| `label` | `string` | - | Add a caption for a component. |
| `locale` | `string` | `'default'` | Sets the default locale for both ends. If not set, it is inherited from the browser. |
| `maxDate` | `Date \| string \| null` | `undefined` | Latest date either end can hold. An end after it blocks the submit. |
| `meridiemPlaceholder` | `string` | - | Replaces the `AM` the meridiem section shows while it is empty. |
| `minDate` | `Date \| string \| null` | `undefined` | Earliest date either end can hold. An end before it blocks the submit. |
| `minutePlaceholder` | `string` | - | Replaces the `mm` the minute section shows while it is empty. |
| `monthNames` | `string[]` | `undefined` | Twelve custom month names for text month sections (`MMM`/`MMMM`), overriding the locale-derived, date-context grammatical form. |
| `monthPlaceholder` | `string` | - | Replaces the `MM` the month section shows while it is empty. |
| `placeholder` | `string[]` | - | Texts the empty start and end fields show instead of their masks until they get focus. Each names its field when nothing else does. |
| `quarterPlaceholder` | `string` | - | Replaces the `Q` the quarter section shows while it is empty. |
| `readOnly` | `boolean` | - | Make both ends focusable but non-editable. |
| `referenceYear` | `number` | - | The year an empty field works in when its `format` has no year. Without it the field takes the current year at the moment the entry becomes a date. A field with a value keeps the year of the value. |
| `required` | `boolean` | - | When present, it specifies that both ends must be filled out before submitting the form. |
| `secondPlaceholder` | `string` | - | Replaces the `ss` the second section shows while it is empty. |
| `seconds` | `boolean` | - | Include a seconds section in the locale-derived layout of `type="datetime"`. Both ends follow. |
| `size` | `string` | `undefined` | Size the component small or large - both ends follow. |
| `startDate` | `Date \| string \| null` | `undefined` | The start date — a `Date` or a date string. Passed one-way it seeds the field; bound with `v-model:start-date` it follows your state. |
| `startFloatingLabel` | `string` | - | The floating label of the start field. The text is also that field's accessible name. |
| `startName` | `string` | - | Name of the value input carrying the start date. Without it the start date is not submitted with the form. |
| `text` | `string` | - | Add helper text to the component. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `type` | `string` | `'date'` | Which sections the locale-derived layout carries. A `format` names the sections itself and overrides this. Both ends follow. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class on the frame; `'invalid'` also sets `aria-invalid` on the sections of both ends without blocking the submit. An end before the start and an end the limits reject mark the frame invalid on their own. It stays until you change it: to clear it when the user changes the range, set it to `undefined` on `update:startDate` and `update:endDate`, with both ends bound through `v-model:start-date` and `v-model:end-date`, since a listener for those events alone binds them; a native form reset that changes an end emits its event as well. |
| `weekPlaceholder` | `string` | - | Replaces the `WW` the week section shows while it is empty. |
| `yearPlaceholder` | `string` | - | Replaces the `YYYY` the year section shows while it is empty. |

### Events

| Name | Description |
| --- | --- |
| `blur` | Callback fired when the user leaves the field. |
| `end-date-change` | Callback fired when the end date changes; receives the `Date`, also one the field refuses (or `null` while that end is empty or incomplete, or holds a date that does not exist), the date formatted in the field's layout (an empty string for `null`), and the error of a date the field refuses: `'invalidDate'` for one that does not exist, `'minDate'`, `'maxDate'`, `'disabledDate'`, or `null`. The order of the ends comes through `error`. |
| `error` | Callback fired when the validation state of an end changes; receives `'incomplete'`, `'invalidDate'` for a date that does not exist, `'minDate'`, `'maxDate'`, `'disabledDate'`, `'order'` for an end before the start, or `null`, and the end it belongs to, `'start'` or `'end'`. It fires after the change event of that end. |
| `start-date-change` | Callback fired when the start date changes; receives the `Date`, also one the field refuses (or `null` while that end is empty or incomplete, or holds a date that does not exist), the date formatted in the field's layout (an empty string for `null`), and the error of a date the field refuses: `'invalidDate'` for one that does not exist, `'minDate'`, `'maxDate'`, `'disabledDate'`, or `null`. The order of the ends comes through `error`. |
| `update:endDate` | Emit the new end date to support the `v-model:end-date` binding. |
| `update:startDate` | Emit the new start date to support the `v-model:start-date` binding. |

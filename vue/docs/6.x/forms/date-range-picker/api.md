# Vue Date Range Picker Component API

> Explore the API reference for the Vue Date Range Picker component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CDateRangePicker

```jsx
import { CDateRangePicker } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `allowDisabledDatesInRange` | `boolean` | `false` | Lets a range run across disabled dates and wholly disabled periods; without it a second pick across one becomes a new anchor. |
| `animation` | `boolean` | `true` | Slides the calendar grid when the shown month, year or page of years changes. Reduced motion in the system skips the slide. |
| `ariaCleanerLabel` | `string` | `'Clear date range'` | Sets the accessible label (`aria-label`) of the button that clears the value. |
| `ariaDayLabel` | `string` | `'Day'` | The `aria-label` of the day section. |
| `ariaEndLabel` | `string` | - | The accessible name of the end field, used when it has no floating label. Defaults to the `placeholder` of that field, or to "End date" without one. |
| `ariaHourLabel` | `string` | `'Hour'` | The `aria-label` of the hour section. |
| `ariaMeridiemLabel` | `string` | `'AM/PM'` | The `aria-label` of the meridiem section. |
| `ariaMinuteLabel` | `string` | `'Minute'` | The `aria-label` of the minute section. |
| `ariaMonthLabel` | `string` | `'Month'` | The `aria-label` of the month section. |
| `ariaNavNextMonthLabel` | `string` | `'Next month'` | A string that provides an accessible label for the button that navigates to the next month in the calendar. |
| `ariaNavNextYearLabel` | `string` | `'Next year'` | A string that provides an accessible label for the button that navigates to the next year in the calendar. |
| `ariaNavNextYearsLabel` | `string` | `'Next 12 years'` | Sets the accessible label (`aria-label`) of the button that turns the years view to the next page of years. |
| `ariaNavPrevMonthLabel` | `string` | `'Previous month'` | A string that provides an accessible label for the button that navigates to the previous month in the calendar. |
| `ariaNavPrevYearLabel` | `string` | `'Previous year'` | A string that provides an accessible label for the button that navigates to the previous year in the calendar. |
| `ariaNavPrevYearsLabel` | `string` | `'Previous 12 years'` | Sets the accessible label (`aria-label`) of the button that turns the years view to the previous page of years. |
| `ariaNothingToPickLabel` | `string` | `'Nothing on this page can be picked'` | Sets the description (`aria-describedby`) of a grid in which nothing can be picked, such as a page wholly outside `minDate` / `maxDate` or one that `disabledDates` covers, also announced when the calendar turns to such a page. An empty string leaves the grid without a description. |
| `ariaPickerLabel` | `string` | `'Toggle calendar'` | Sets the accessible label (`aria-label`) of the button that opens the calendar, followed by the range the picker holds. |
| `ariaPickRangeEndLabel` | `string` | `'Pick the end of the range'` | Sets the description (`aria-describedby`) of the focused cell that the next pick can end the range on, while a range is being picked. An empty string leaves the cell without it. |
| `ariaPickRangeStartLabel` | `string` | `'Pick the start of the range'` | Sets the description (`aria-describedby`) of the focused cell while the start date is one the calendar cannot pick, so the next pick starts a new range. An empty string leaves the cell without it. |
| `ariaPopupLabel` | `string` | `'Calendar'` | Sets the accessible label (`aria-label`) of the calendar panel, which opens as a `role="dialog"`. |
| `ariaQuarterLabel` | `string` | `'Quarter'` | The `aria-label` of the quarter section. |
| `ariaSecondLabel` | `string` | `'Second'` | The `aria-label` of the second section. |
| `ariaSelectedDateAnnouncement` | `string` | `'Selected date: {date}'` | Sets the message announced when a pick leaves both ends on the same day, unless the pick closes the panel and moves the focus back to the toggle, whose name carries the range. `{date}` is replaced by the full name of that day, week, month, quarter or year. An empty string announces nothing. |
| `ariaSelectedRangeAnnouncement` | `string` | `'Selected range: {start} to {end}'` | Sets the message announced when a pick leaves both ends set, unless the pick closes the panel and moves the focus back to the toggle, whose name carries the range. `{start}` and `{end}` are replaced by the full names of its ends. An empty string announces nothing. |
| `ariaStartLabel` | `string` | - | The accessible name of the start field, used when it has no floating label. Defaults to the `placeholder` of that field, or to "Start date" without one. |
| `ariaWeekLabel` | `string` | `'Week'` | The `aria-label` of the week section. |
| `ariaWeekNumberLabel` | `(weekNumber: number) => string \| undefined` | - | Names each week number for screen readers: a function that takes the week number and returns its name. Without it the name is the locale's word for week and the number, such as `Week 36`. Keep the number in the name, so a voice-control user can say what they see. |
| `ariaYearLabel` | `string` | `'Year'` | The `aria-label` of the year section. |
| `calendarDate` | `Date \| string \| null` | `undefined` | The date the calendar opens on while nothing is selected. |
| `calendars` | `number` | `2` | The number of calendars shown side by side. |
| `cleaner` | `boolean` | `true` | Renders the button that clears the value. |
| `container` | `HTMLElement \| (() => HTMLElement) \| string` | `'body'` | The element the calendar is rendered into instead of `document.body`. Implies `portal`. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `dayFormat` | `func\|string` | `'numeric'` | Set the format of day name. |
| `dayPlaceholder` | `string` | - | Replaces the `DD` the day section shows while it is empty. |
| `disabled` | `boolean` | - | Toggles the disabled state. |
| `disabledDateMessage` | `string` | `'This date is not available.'` | The message the browser shows for an end among `disabledDates` when it blocks the submit. |
| `disabledDates` | `DisabledDate \| DisabledDate[]` | `undefined` | Specify the list of dates that cannot be selected. It can be a single `Date`, an `[start, end]` range, a matcher function, or an array of these. In week, month, quarter and year selection a period is disabled when every day of it is. An end typed among them blocks the submit. |
| `endDate` | `Date \| string \| null` | `undefined` | The end of the range. Passed one-way it seeds the range, which keeps managing itself; bound with `v-model:end-date` it follows your state. |
| `endName` | `string` | - | Name of the end value input. Without it the end date is not submitted with the form. |
| `feedback` | `string` | - | Provide valuable, actionable feedback to your users with HTML5 form validation feedback. |
| `feedbackInvalid` | `string` | - | Provide valuable, actionable invalid feedback when using standard HTML form validation which applied `invalid` prop. |
| `feedbackValid` | `string` | - | Provide valuable, actionable valid feedback when using standard HTML form validation which applied `valid` prop. |
| `firstDayOfWeek` | `number` | `1` | Sets the day of start week. - 0 - Sunday, - 1 - Monday, - 2 - Tuesday, - 3 - Wednesday, - 4 - Thursday, - 5 - Friday, - 6 - Saturday, |
| `floatingLabelAlways` | `boolean` | - | Keeps the floating label floated and the placeholder visible while the field is empty. |
| `floatingLabels` | `string[]` | - | Renders a floating label over each field — `['Check-in', 'Check-out']` — which also becomes that field's accessible name. |
| `format` | `string \| ((locale: string) => DateSection[])` | `undefined` | The mask layout of the field. A string is parsed as dayjs/moment or date-fns/luxon format tokens, a function receives the locale and returns the section layout, and `undefined` derives the layout from the locale and the selection type. |
| `hourPlaceholder` | `string` | - | Replaces the `HH` (`hh` on a 12-hour clock) the hour section shows while it is empty. |
| `inputDateParse` | `(value: string) => Date \| null` | `undefined` | Custom function to parse text pasted into the field into a `Date` object, e.g. with an external date library. |
| `invalid` | `boolean` | - | Mark the control invalid. |
| `invalidDateMessage` | `string` | `'This date does not exist.'` | The message the browser shows for an end holding a date that does not exist, such as 31 April, when it blocks the submit. |
| `label` | `string` | - | Add a caption for a component. |
| `locale` | `string` | `'default'` | Sets the default locale for the component. If not set, it is inherited from the browser. |
| `maxDate` | `Date \| string \| null` | `undefined` | Max selectable date. The days after its day are disabled, and a time of day it carries leaves its own day selectable. In week selection its whole week stays selectable. An end typed after it blocks the submit. |
| `meridiemPlaceholder` | `string` | - | Replaces the `AM` the meridiem section shows while it is empty. |
| `minDate` | `Date \| string \| null` | `undefined` | Min selectable date. The days before its day are disabled, and a time of day it carries leaves its own day selectable. In week selection its whole week stays selectable. An end typed before it blocks the submit. |
| `minutePlaceholder` | `string` | - | Replaces the `mm` the minute section shows while it is empty. |
| `monthFormat` | `string` | `'short'` | Sets the format for month names. |
| `monthNames` | `string[]` | `undefined` | Twelve custom month names for text month sections (`MMM`/`MMMM`), overriding the locale-derived, date-context grammatical form. |
| `monthPlaceholder` | `string` | - | Replaces the `MM` the month section shows while it is empty. |
| `pickerIcon` | `boolean` | `true` | The button that opens the panel. Set to `false` to render no button; replace the artwork through the `pickerIcon` slot. |
| `placeholder` | `string[]` | - | Texts the empty start and end fields show instead of their masks until they get focus. Each names its field when nothing else does. |
| `portal` | `boolean` | `true` | Renders the calendar through a portal: into the open `<dialog>` the field sits in, otherwise into `document.body`. |
| `quarterPlaceholder` | `string` | - | Replaces the `Q` the quarter section shows while it is empty. |
| `readOnly` | `boolean` | - | Makes the field read-only and keeps the calendar closed: the value can be read, not changed. The button that opens the calendar and the cleaner are disabled. |
| `referenceYear` | `number` | - | The year an empty field works in when its `format` has no year. Without it the field takes the current year at the moment the entry becomes a date. A field with a value keeps the year of the value. The calendar of an empty picker opens in that year. |
| `required` | `boolean` | - | When present, it specifies that the field must be filled out before submitting the form. |
| `secondPlaceholder` | `string` | - | Replaces the `ss` the second section shows while it is empty. |
| `selectAdjacentDays` | `boolean` | - | Set whether days in adjacent months shown before or after the current month are selectable. This only applies if the `showAdjacentDays` option is set to true. A picked day of an adjacent month keeps the month on screen and shows as selected with an outline on a subtle background instead of the solid fill. |
| `selectionType` | `string` | `'day'` | Specify the type of date selection as day, week, month, quarter, or year. |
| `show` | `boolean` | `undefined` | Control the open state via `v-model:show`. When set, the calendar renders what `show` says and dismiss gestures only emit `update:show` — nothing closes until the parent flips the prop. |
| `showAdjacentDays` | `boolean` | `true` | Set whether to display dates in adjacent months (non-selectable) at the start and end of the current month. |
| `showWeekNumber` | `boolean` | - | Set whether to display week numbers in the calendar. |
| `size` | `string` | `undefined` | Sizes the control, the way `.form-control-sm` and `.form-control-lg` size a form control. |
| `startDate` | `Date \| string \| null` | `undefined` | The start of the range. Passed one-way it seeds the range, which keeps managing itself; bound with `v-model:start-date` it follows your state. |
| `startName` | `string` | - | Name of the start value input. Without it the start date is not submitted with the form. |
| `text` | `string` | - | Add helper text to the component. |
| `tooltipFeedback` | `boolean` | - | Display validation feedback in a styled tooltip. |
| `valid` | `boolean` | - | Mark the control valid. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class; `'invalid'` also sets `aria-invalid` on the sections of both fields without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the range, set it to `undefined` on `update:startDate` and `update:endDate`, with both ends bound through `v-model:start-date` and `v-model:end-date`, since a listener for those events alone binds them; a native form reset that changes an end emits its event as well. |
| `visible` | `boolean` | `undefined` | Controls the visibility of the calendar. |
| `weekdayFormat` | `func\|number\|string` | `2` | Set length or format of day name. |
| `weekNumbersLabel` | `string` | - | Label displayed over week numbers in the calendar. Without it the column is named for screen readers with the locale's word for week. |
| `weekPlaceholder` | `string` | - | Replaces the `WW` the week section shows while it is empty. |
| `yearFormat` | `string` | `'numeric'` | Sets how the year cells of the years view write the year: `'numeric'` (2026) or `'2-digit'` (26). The navigation always writes the full year. |
| `yearPlaceholder` | `string` | - | Replaces the `YYYY` the year section shows while it is empty. |

### Events

| Name | Description |
| --- | --- |
| `blur` | Callback fired when the user leaves the field. Moving the focus into the open panel does not count as leaving. |
| `calendar-date-change` | Callback fired when the calendar date changed. |
| `clear` | Callback fired after the date change events when the cleaner or a clear action in the footer empties fields that hold an entry, an incomplete or rejected one included; on empty fields it is not emitted. With the dates set it reports the request. |
| `end-date-change` | Callback fired once when the end of the range changes, whether from its field, the calendar or the context methods; receives the `Date` the field holds, also one it refuses (or `null` while it is empty or incomplete, or holds a date that does not exist), the value formatted per `selectionType`: the `Date` itself for day selection, a string for week (`'2026W27'`), month (`'2026-01'`), quarter (`'2026Q1'`) and year (`'2026'`), and `null` without a date, and the error of a date the field refuses: `'invalidDate'` for one that does not exist, `'minDate'`, `'maxDate'`, `'disabledDate'`, or `null`. The order of the ends comes through `error`. |
| `error` | Callback fired when the validation state of an end changes; receives `'incomplete'`, `'invalidDate'` for a date that does not exist, `'minDate'`, `'maxDate'`, `'disabledDate'`, `'order'` for an end before the start, or `null`, and the end it belongs to, `'start'` or `'end'`. It fires after the change event of that end. |
| `hidden` | Callback fired once the calendar has closed, after its exit transition. |
| `hide` | Callback fired when the calendar starts closing, before its exit transition. It does not fire on mount and cannot cancel the change. |
| `show` | Callback fired when the calendar opens, with it in the document and before its entry transition. It also fires once on mount when the calendar starts open, and it cannot cancel the change. |
| `shown` | Callback fired when the calendar has finished its entry transition, and once on mount when it starts open. |
| `start-date-change` | Callback fired once when the start of the range changes, whether from its field, the calendar or the context methods; receives the `Date` the field holds, also one it refuses (or `null` while it is empty or incomplete, or holds a date that does not exist), the value formatted per `selectionType`: the `Date` itself for day selection, a string for week (`'2026W27'`), month (`'2026-01'`), quarter (`'2026Q1'`) and year (`'2026'`), and `null` without a date, and the error of a date the field refuses: `'invalidDate'` for one that does not exist, `'minDate'`, `'maxDate'`, `'disabledDate'`, or `null`. The order of the ends comes through `error`. |
| `update:endDate` | Emit the new end of the range to support the `v-model:end-date` binding. |
| `update:show` | Emit the requested open state to support the `v-model:show` binding — a dismiss gesture (Escape, a click outside) or any internal toggle. |
| `update:startDate` | Emit the new start of the range to support the `v-model:start-date` binding. |
| `view-change` | Callback fired when the calendar's view changes: the user switches between the days, months, quarters and years views, or a `selectionType` change moves the calendar to another view. Opening the picker starts the calendar in the `selectionType` view without firing it. |

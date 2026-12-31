# Angular Date Range Picker Component

> Create a consistent cross-browser and cross-device Angular date range picker.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Examples

### With footer

### Weeks

Set `selectionType` to `week` to select a range of whole weeks. Add `showWeekNumber` to show the week numbers in the calendar. Since 5.7.38 the input shows a week as `2025W07`, numbered as its row in the week number column, and reads that text back.

### Months

Set `selectionType` to `month` to select a range of whole months. Since 5.7.38 the input shows a month as `2022-08` and reads that text back.

### Years

Set `selectionType` to `year` to select a range of whole years. Since 5.7.38 the input shows a year as `2022` and reads that text back.

### Sizing
Set `size="lg"` or `size="sm"` to change the height.

### Disabled
Add the `disabled` boolean attribute to `c-date-range-picker` to give it a grayed-out appearance and remove pointer events.

### Readonly
Add the `inputReadOnly` boolean attribute to prevent modification of the input value.

### Preview date on hover

_Added in 5.7.38._

By default, the date range picker shows the hovered or focused calendar date in the start input until a start date is picked, and then in the end input. To disable this feature, set `[previewDateOnHover]="false"`.

### Disabled dates

#### Disabling weekends

Pass a function to `dateFilter` to decide which dates can be picked. It receives a date and returns `true` when the date is selectable. To disable weekends, return `false` for Sunday (`0`) and Saturday (`6`). A range cannot include a date that `dateFilter` rules out, so here a range stays within the working days of one week.

### Custom ranges

A button writes whole days or periods of `selectionType`; times in `ranges` are not kept. To set a range with times, write the value from the page.

### Keeping the time

`withTime` keeps the time of the value. A date the user picks or types takes the local time of the date it replaces. The fields show the date only, unless `inputDateFormat`, or `format` with a `locale`, shows the time.

- In the calendar, a click on a complete range clears it, so the next range starts without the times. An end picked in the calendar gets 23:59:59.
- An end on the start's day never ends before the start. When the carried time puts it before or at the start, the end moves to 23:59:59.
- A typed start is not moved to fit the end. When the carried time puts it after the end, the end is cleared. When it equals the end, the range has zero length.
- Week, month and year ranges: an end the user picks, types or sets with a button gets the last second of its period. A start the user writes gets the first moment of its period. A start set by the page keeps its time until the user writes a start.
- A range button writes whole days or periods. A day range then takes the times of the dates it replaces. Times in `ranges` are not kept.
- A date that replaces a date at the edge of its day stays at the edge. In America/Santiago, 6 September 2026 has no midnight and starts at 01:00. On an empty value, a start picked on that day gets 01:00. Picking 3 September, before it, then gives a start at 00:00, not 01:00.
- A time the new day does not have (daylight saving gap) moves forward. When that changes the day, it moves back by the length of the gap, so the stored day is the picked day. A date typed in a field that shows the time takes its day from `inputDateParse`, also in a gap.
- The time is not checked against `minDate` and `maxDate`.

To drop a carried time, clear the value first: use the clear button or empty the start field.

## Non-English locale

The inputs read typed dates in the numeric format they show for the locale, with `.`, `/`, `-` or a space between the parts. Since 5.7.40 they also read the locale's digits, the Buddhist year in `th-TH`, and dates typed without the format's spaces and closing mark. In other calendars, such as Persian (`fa-IR`) or the Japanese eras (`ja-JP-u-ca-japanese`), and in a format that shows an era, typed text is reported as `datePickerParse`. Give `inputDateFormat` with `inputDateParse` to read it, or set `inputReadOnly`.

### Auto

### Chinese

### Japanese

### Korean

## Right to left support
RTL support is built-in. The `$enable-rtl` Sass variable controls it.

### Hebrew

### Persian

## Custom cell rendering

_Added in 5.7.50._

`cCalendarCell` templates draw the cells of the calendar, such as a price under each day.

```html
<c-date-range-picker>
  <ng-template cCalendarCell="day" let-date let-label="label" let-text="text">
    <div>
      <span class="visually-hidden">{{ label }}</span>
      <span aria-hidden="true">{{ text }}</span>
    </div>
  </ng-template>
</c-date-range-picker>
```

Import `CalendarCellDirective`, or the module of the picker. Variables and rules: [Calendar, custom cell rendering](https://coreui.io/angular/docs/components/calendar/#custom-cell-rendering).

## Custom formats

`inputDateFormat` writes the date into the input in a format of your choice. `inputDateParse` reads the typed text back into a `Date`. Unlike `format`, they keep the input editable. `format` needs a `locale` with its Angular locale data registered (`registerLocaleData`) and makes the input read-only. The examples below use the `format` and `parse` functions from `date-fns`, with the English and Spanish patterns `'MMMM dd, yyyy'` and `'yyyy MMMM dd'`.

```ts
import { format, parse } from 'date-fns';
import { es } from 'date-fns/locale';
```

### Weeks

Set `selectionType` to `week` and give `inputDateFormat` and `inputDateParse` a week-based pattern, such as `'Io RRRR'` (the ISO week number and its year). Add `showWeekNumber` to show the week numbers in the calendar.

### Months

Set `selectionType` to `month` and give `inputDateFormat` and `inputDateParse` a month pattern, such as `'MMM yyyy'`.

### Years

Set `selectionType` to `year` and give `inputDateFormat` and `inputDateParse` a year pattern, such as `'yy'`.

## Dropdown visibility

_Added in 5.7.50._

Bind `[(visible)]` to open and close the calendar from your own code.

`visibleChange` reports what the user or the picker does: a click on the field or the calendar button, `Escape`, a click outside, a range picked with `closeOnSelect`. It also reports `visible.set()` on the component. It does not report changes the page makes through `visible`, nor the start value.

## Accessibility

_Added in 5.7.38._

- The calendar button is named by `ariaPickerLabel` and, once both ends are set, the picked range (`Toggle calendar, Monday, January 5 – Friday, January 9, 2026`). A screen reader thus reads the pick when focus comes back to it. The dates follow `locale`: set it to the language of the label.
- The clear button is named by `ariaCleanerLabel`. With a value, it shows while focus is in the field and keeps its place while hidden. `[cleaner]="false"` gives that place back to the inputs in a narrow layout. Clearing focuses the start input. After a tap or a pen press, an editable input does not get focus, so the on-screen keyboard stays closed. The calendar button takes it when there is one. Otherwise the focus leaves the picker.
- Closing the calendar from inside (`Escape`, a pick with `closeOnSelect`, a close button in the footer) returns focus to the input it was opened from, or to the calendar button that opened it. After a touch, an editable input does not get it back, so the on-screen keyboard stays closed. The calendar button takes it when there is one.
- Signal Forms `required()`, or the `required` attribute in reactive and template-driven forms, sets `aria-required` on both inputs. _Added in 5.7.46._

### Keyboard behavior

| Key | Action |
| --- | --- |
| `Tab` | Start input, end input, clear button, calendar button |
| `Enter` / `Space` on the calendar button | Open or close the calendar |
| `Alt` + `ArrowDown` (`Option` on macOS) in an input | Open the calendar and move focus into it |
| `Enter` / `Space` on a date | Pick it; with `closeOnSelect` the calendar closes once the range is complete |
| `Escape` | Close the calendar |
| `Enter` / `Space` on the clear button | Clear the dates, focus the start input |
| Other keys in the calendar | See [Calendar](https://coreui.io/angular/docs/components/calendar/#keyboard-behavior) |

## Forms

Angular handles user input through reactive, template-driven and signal forms.
CoreUI Date Range Picker supports all three.

The control is marked touched when the user leaves the date range picker (the focus moves to another element or a click lands outside it) or both ends are set while its calendar is open. With `updateOn: 'blur'`, that also commits the value.

### Validation

_Added in 5.7.40._

Text the picker cannot turn into an allowed date stays in its input with `aria-invalid="true"` while the focus is in the date range picker. That end becomes `null` and the control reports (the start first when both fail):

```ts
{ datePickerParse: { part: 'start' | 'end', reason: 'parse' | 'disabled' | 'order' | 'range', text: string } }
```

- `parse`: not a date (an invalid date from the page gives an empty `text`)
- `disabled`: outside `minDate`/`maxDate`, in `disabledDates` or rejected by `dateFilter`
- `order`: an end before the start or without one
- `range`: an end with a day in `disabledDates` or rejected by `dateFilter` between it and the start, with `selectionType="day"` _Added in 5.7.47._

When the focus leaves the date range picker, the typed text and its error go away and each input shows its end of the value. _Added in 5.7.47._

In reactive and template-driven forms with `required` (the attribute or `Validators.required`), a range without both dates reports `{ required: true }`. Text the picker cannot read reports `datePickerParse` first. Signal forms see the range object as filled: check both dates with `validate()`, as the signal forms example does.

A start without a date clears the end. A typed start after the end, or one that would give the end a `range` error, begins a new range. Set the value and `disabled` through the form or through the inputs, not both. Give an end from the page its start.

`[valid]="false"` sets `aria-invalid="true"` on both inputs and shows the invalid icon on the end input only. `aria-describedby` on `c-date-range-picker`, as a static attribute or bound with `[aria-describedby]`, moves to both inputs, so the feedback is read with them. `[attr.aria-describedby]` does not reach the inputs.

### Reactive

### Template-driven

### Signal forms

## API reference

### DateRangePicker Module

```typescript
import { 
  DateRangePickerModule,
  DropdownModule,
  SharedModule
} from '@coreui/angular-pro';

@NgModule({
    imports: [
      DateRangePickerModule,
      DropdownModule,
      SharedModule
    ]
})
export class AppModule { }
```

### c-date-range-picker
_component_

```jsx
import { DateRangePickerComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-describedby` | `string \| null` | `undefined` | Ids of the elements that describe the dates, e.g. a hint or the validation message. Goes on every date input. A validation message hidden by CSS is still read. Bind its id only while the dates are invalid: `[aria-describedby]="invalid ? 'feedback' : null"`. Set it as a static attribute (removed from the host) or bind `[aria-describedby]`. `[attr.aria-describedby]` does not reach the inputs. |
| `ariaCleanerLabel` | `string` | `'Clear date range'` | Accessible name of the button that clears the dates. |
| `ariaPickerLabel` | `string` | `'Toggle calendar'` | Accessible name of the calendar toggle button. The picked date follows it, written in `locale` (in DateRangePicker the range, once both ends are set). |
| `calendarDate` | `Date` | `new Date()` | Month the calendar shows first. When the start or end date changes other than by a calendar pick or typing, and the calendar shows neither date, it moves to the month of the start, or of the end without a start. A value set together with `calendarDate` wins when `calendarDate` does not show it. |
| `calendars` | `number` | `2` | Number of calendars rendered on desktop devices. |
| `cleaner` | `boolean` | `true` | Shows the clear button while the picker is enabled and holds a date or a rejected value (`datePickerParse` error). Named by `ariaCleanerLabel`. |
| `closeOnSelect` | `boolean` | `false` | Closes the dropdown when a pick, a range button, a typed date, `startDateModel.set()` or `endDateModel.set()` changes the value to a complete one. Also when a pick or a range button repeats the complete value. |
| `dateFilter` | `DateFilterType` | - | Custom function to determine selectable dates. |
| `dayFormat` | `DayFormatType` | `'numeric'` | Format of the day number. |
| `disabled` | `boolean` | `false` | Disables the component. |
| `disabledDates` | `(Date \| Date[])[]` | `[]` | Dates that cannot be selected. A `[start, end]` range disables every day it touches. |
| `endDate` | `Date \| null` | `null` | Selected end date. A change from the page writes it without `(endDateChange)`, `valueChange` or a form update. |
| `firstDayOfWeek` | `DaysOfWeek` | `1 (Monday)` | First day of the week: `0` Sunday to `6` Saturday. |
| `format` | `string` | - | Date format, applied with Angular `formatDate()` when `locale` is set (not `'default'`) and `inputDateFormat` is not. See: - https://angular.io/api/common/formatDate - https://angular.io/api/common/DatePipe#pre-defined-format-options |
| `indicator` | `boolean` | `true` | Shows the indicator: the button that toggles the calendar, named by `ariaPickerLabel`. |
| `inputDateFormat` | `((date: Date) => string)` | - | Custom function that formats the selected date as a string. |
| `inputDateParse` | `((date: string \| Date) => Date)` | - | Custom function that parses the input value into a valid `Date`. The only reader of typed text: text it rejects with an invalid date is reported as `datePickerParse`, without the built-in reader. Empty or whitespace-only text clears the date without calling it. Give it with `inputDateFormat`, so the picker can read back what it shows. With a week, month or year `selectionType`, the date moves to the first day of its period. A date that ends a range moves to the last second of its day or period. With `withTime`, a typed day date then takes the time of the date it replaces, not a time in the typed text (see `withTime` for exceptions); with a day `selectionType` and no date to replace, a typed start or single date keeps the parsed time. A typed start or end of a week, month or year range gets the bound of its period. |
| `inputReadOnly` | `boolean` | `false` | Makes the date inputs read-only. Dates are still picked in the calendar. A string `format` makes them read-only too. |
| `locale` | `string` | `'default'` | Locale of the component. If not set, inherited from the browser. |
| `maxDate` | `Date \| null` | `null` | Max selectable date. A day compares by the day: its time of day does not count. A month or a year compares by its month or year. |
| `minDate` | `Date \| null` | `null` | Min selectable date. A day compares by the day: its time of day does not count. A month or a year compares by its month or year. |
| `monthFormat` | `MonthFormatType` | `'short'` | Format of month names in the months view. |
| `navigation` | `boolean` | `true` | Shows the previous and next buttons of the calendar. The month and year buttons stay. |
| `navYearFirst` | `boolean` | `false` | Renders the year first in the navigation. |
| `placeholder` | `string \| string[]` | `['Start date', 'End date']` | Placeholders of the start date and end date inputs. |
| `popperOptions` | `Partial<Options>` | `{ strategy: 'absolute' }` | Popper.js options. |
| `previewDateOnHover` | `boolean` | `true` | Shows a live preview of the hovered or focused calendar date in the input fields. |
| `range` | `boolean` | `true` | Range selection. |
| `ranges` | `ICalendarRanges` | - | Predefined date ranges to pick from. A range the calendar would refuse disables its button. A picked range covers whole periods of `selectionType`. With `withTime`, a day range and a single date (DatePicker, `[range]="false"`) then take the time of the dates they replace, see `withTime`. Times in `ranges` are not kept; to set a range with times, write the value from the page. |
| `rangesButtonsColor` | `string` | `'secondary'` | Themed color of the range buttons. |
| `rangesButtonsSize` | `'' \| 'sm' \| 'lg'` | `''` | Size of the range buttons. |
| `rangesButtonsVariant` | `'outline' \| 'ghost'` | `'ghost'` | Variant of the range buttons. |
| `required` | `boolean` | `false` | Sets `aria-required` on the input (on both in DateRangePicker). Signal Forms set it from `required()`. DateRangePicker in a reactive or template-driven form: a value without both dates reports `{ required: true }`. `Validators.required` on the control triggers that check too. An empty value and Signal Forms keep their own rules. |
| `selectAdjacentDays` | `boolean` | `false` | Makes the days of adjacent months, shown before or after the current month, selectable. Only with `showAdjacentDays`. |
| `selectionType` | `SelectionType` | `'day'` | Type of date selection. For a week, month or year the input shows `2025W07`, `2025-02` or `2025`. It reads that text back (a week also as `2025-W07`), but not a date typed as a day. `inputDateFormat` with `inputDateParse`, or `format` with a `locale`, change what the input shows. When reading, `inputDateParse`, if given, replaces the built-in reader. |
| `separator` | `boolean` | `true` | Default icon or character between the two dates. |
| `showAdjacentDays` | `boolean` | `true` | Shows dates of adjacent months (non-selectable) at the start and end of the current month. |
| `showWeekNumber` | `boolean` | `false` | Shows week numbers in the calendar. |
| `size` | `'' \| 'sm' \| 'lg'` | `undefined` | Size of the component. |
| `startDate` | `Date \| null` | `null` | Selected start date. A change from the page writes it without `(startDateChange)`, `valueChange` or a form update. |
| `timepicker` | `boolean` | `false` | No effect: the time selects are not rendered. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid (also sets `aria-invalid="true"`), `undefined` none. `aria-invalid` goes on the inputs. |
| `value` | `Date \| { startDate?: Date \| null; endDate?: Date \| null } \| null` | `null` | Dates as `{ startDate, endDate }`, or a date for the start date alone. Written without `valueChange`, like a form value. |
| `visible` | `boolean` | `false` | Dropdown visibility. Two-way with `[(visible)]`. |
| `weekdayFormat` | `WeekdayFormatType` | `'short'` | Length or format of the day name. |
| `weekNumbersLabel` | `string` | `undefined` | Label over the week numbers. |
| `withTime` | `boolean` | `false` | Keeps the time in the date value. A picked or typed date keeps the local time of the date it replaces. That time is not checked against `minDate` and `maxDate`. A date that replaces a date at the edge of its day stays at the edge: a start or single date at the first moment of its day gives the first moment of the new day, and an end in the last second of its day gives the last second of the new day or period, with the milliseconds of the end it replaces. A time the new day does not have (a daylight saving gap) moves forward, and back by the length of the gap when moving forward would change the day. A range end that the carried time puts before or at the start on the same day moves to the last second of that day. In a week, month or year range, an end the user picks, types or sets with a range button gets the last second of its period, and a start the user writes gets the first moment of its period; a start set by the page keeps its time until the user writes a start. A range button gives whole days or periods and then, for a day range and for a single date, the time of the date it replaces; the times in `ranges` are not kept. A typed start is not moved to fit the end: when the carried time puts it after the end, the end is cleared, and when it equals the end, the range has zero length. To drop a carried time, clear the value first: an empty value carries nothing. |
| `yearFormat` | `YearFormatType` | `'numeric'` | Format of years in the years view. |

### Events

| Name | Description |
| --- | --- |
| `calendarCellHover` | Emits the date of the hovered or focused calendar cell, `null` when there is none to pick. Also `null` once at start. |
| `calendarDateChange` | Emits when the user moves the calendar to another month, or types a date of another month. Not when the calendar follows a date set from outside. |
| `endDateChange` | Emits when the user or `endDateModel.set()` changes the end date. |
| `startDateChange` | Emits when the user or `startDateModel.set()` changes the start date. |
| `valueChange` | Emits when the user, `startDateModel.set()` or `endDateModel.set()` changes the value. |
| `visibleChange` | Emits when the user or the picker opens or closes the dropdown, or on `visible.set()`. Not on `[visible]` changes by the page or on the start value. |

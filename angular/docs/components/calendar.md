# Angular Calendar Component

> The Angular Calendar component creates responsive, customizable calendars with day, month, and year selection and global locales.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Example

### Days

### Weeks

Set `selectionType` to `week` to select entire weeks. Add `showWeekNumber` to show week numbers.

### Months

Set `selectionType` to `month` to select entire months.

### Years

Set `selectionType` to `year` to select whole years.

## Multiple calendar panels

Set `calendars` to display multiple calendar panels side by side. Useful for selecting ranges or comparing dates across months.

## Range selection

Enable `range` to let users pick a start and end date.

## Disabled dates

Disable specific dates, such as weekends or holidays, with `disabledDates`. It takes an array of the dates to disable.
`minDate` and `maxDate` set the minimum and maximum selectable dates. `dateFilter` applies custom logic to decide which dates are selectable.

### Disabling weekends

Pass a function to `dateFilter` to decide which dates can be selected. It receives a date and returns `true` when the date is selectable. To disable weekends, return `false` for Sunday (`0`) and Saturday (`6`).

### Combining functions and specific dates

Use `dateFilter` with `disabledDates` to disable rule-based dates and a list of specific dates at once. Here, weekends and three specific dates cannot be selected.

## Non-English locale

### Auto
By default, the calendar uses the browser's default locale. You can set it to any other locale supported by the JavaScript Internationalization API.

### Chinese

### Japanese

### Korean

## Right to left support

RTL support is built-in. The `$enable-rtl` Sass variable controls it.

### Hebrew

### Persian

## Custom cell rendering

Available since 5.7.50. `<ng-template cCalendarCell="day">` draws the day cells, `"month"` the month cells and `"year"` the year cells. Without a template the calendar draws the cell itself.

```html
<c-calendar>
  <ng-template cCalendarCell="day" let-date let-label="label" let-text="text">
    <div>
      <span class="visually-hidden">{{ label }}</span>
      <span aria-hidden="true">{{ text }}</span>
    </div>
  </ng-template>
</c-calendar>
```

| Variable | Type | Cells | Value |
| --- | --- | --- | --- |
| `let-date` | `Date` | all | Start of the day, month or year. Copy it before a change |
| `label` | `string` | all | Full name of the cell, such as `Wednesday, August 12, 2026` |
| `text` | `string` | all | Text of the cell without a template, in the format and `locale` of the calendar |
| `isDisabled` | `boolean` | all | The date is disabled, or an adjacent day that cannot be picked |
| `isInRange` | `boolean` | all | The cell is inside the selected range |
| `isSelected` | `boolean` | all | The cell is selected |
| `isInCurrentMonth` | `boolean` | day | The day belongs to the shown month. Adjacent days are muted |
| `isToday` | `boolean` | day | The day is today, in the shown month |

- Screen readers read the content of the template. Put `label` in it, or the cell has no full date in its name.
- No links or buttons in a cell. A click on one also picks the date.
- Keep the content in one element. Elements side by side widen the cell.
- With `selectionType="week"`, `isInRange` and `isSelected` describe the week. `isDisabled` marks a disabled day and every day of a week that cannot be picked.
- `isInRange` and `isSelected` of month and year cells need the matching `selectionType`.

### Pricing calendar with custom cells

Daily prices in the days view, price ranges in the months and years views. The prices come from an API.

## Format options

`monthFormat` and `yearFormat` have been available since 5.7.38. Format inputs control how calendar elements are displayed:

- `dayFormat`: day numbers (`'numeric'`, `'2-digit'`, or a function that returns the text)
- `monthFormat`: month names in the months view (`'long'`, `'narrow'`, `'short'`, `'numeric'`, or `'2-digit'`)
- `yearFormat`: years in the years view (`'numeric'` or `'2-digit'`)
- `weekdayFormat`: weekday names (number for character length, `'long'`, `'narrow'`, `'short'`, or a function that returns the text)

These inputs use the JavaScript `Intl.DateTimeFormat` API and respect the `locale` input. The navigation keeps the full month name and the numeric year. Screen readers announce each day, month and year cell without a template by its full name, whatever the format.

## Accessibility

- Each month with a date that can take focus is a `grid` with one tab stop: the date focused last, else the selected date, else the first day of the month (the month or year of `calendarDate` in the other views), else the nearest date that can take focus. A new selection replaces the date focused last. When no shown month has such a date, the grid takes the tab stop.
- A date within `minDate` / `maxDate` that cannot be picked, such as one in `disabledDates`, takes focus and is announced as unavailable (`aria-disabled="true"`). Dates outside `minDate` / `maxDate` and days of adjacent months without `selectAdjacentDays` cannot take focus.
- With `selectionType="week"` the week row is the tab stop, named by the days it spans.
- When the focused date or navigation button goes away (`calendarDate`, `calendars`, `navigation`, `minDate` or `maxDate` changed), focus stays in the calendar.
- Keys pressed with `Alt`, `Ctrl` or `Cmd` are left to the browser and assistive technology.

### Keyboard behavior

| Key | Action |
| --- | --- |
| `ArrowRight` / `ArrowLeft` | Next / previous day (reversed in right-to-left layouts) |
| `ArrowDown` / `ArrowUp` | Same day of the next / previous week |
| `Home` / `End` | First / last day of the week |
| `PageDown` / `PageUp` | Same day of the next / previous month; a series keeps its first day (January 31, February 28, March 31) |
| `Shift` + `PageDown` / `PageUp` | Same day of the next / previous year |
| `Enter` / `Space` | Pick the focused date; with `range` the first pick sets the start, the next the end (or the start again, if earlier), and a pick on a complete range clears it |
| `Tab` | Leave the grid |

- Past the shown months the keys turn the calendar, and stop at `minDate` / `maxDate`.
- Months and years views: arrows move by cell and by row of three, `Home` / `End` to the ends of the row, `PageDown` / `PageUp` by a year or by twelve years, `Enter` / `Space` open the month or year, or pick it with the matching `selectionType`.
- Week selection: all four arrows move by a week, `Home` / `End` to the first / last week of the month.

## Customizing

### CSS variables

The Angular Calendar uses local CSS variables on `.calendar` for real-time customization. Sass sets their values. You can also override them in the component for dynamic styling.

```scss
--cui-calendar-table-margin: #{$calendar-table-margin};
--cui-calendar-table-cell-size: #{$calendar-table-cell-size};
--cui-calendar-nav-padding: #{$calendar-nav-padding};
--cui-calendar-nav-border-color: #{$calendar-nav-border-color};
--cui-calendar-nav-border: #{$calendar-nav-border-width} solid var(--cui-calendar-nav-border-color);
--cui-calendar-nav-btn-padding-x: #{$calendar-nav-btn-padding-x};
--cui-calendar-nav-btn-padding-y: #{$calendar-nav-btn-padding-y};
@include rfs($calendar-nav-btn-font-size, --cui-calendar-nav-btn-font-size);
--cui-calendar-nav-btn-bg: #{$calendar-nav-btn-bg};
--cui-calendar-nav-btn-border-width: #{$calendar-nav-btn-border-width};
--cui-calendar-nav-btn-border-color: #{$calendar-nav-btn-border-color};
--cui-calendar-nav-btn-border-radius: #{$calendar-nav-btn-border-radius};
--cui-calendar-nav-btn-hover-bg: #{$calendar-nav-btn-hover-bg};
--cui-calendar-nav-btn-hover-border-color: #{$calendar-nav-btn-hover-border-color};
--cui-calendar-nav-btn-focus-border-color: #{$calendar-nav-btn-focus-border-color};
--cui-calendar-nav-btn-focus-box-shadow: #{$calendar-nav-btn-focus-box-shadow};
--cui-calendar-nav-date-font-weight: #{$calendar-nav-date-font-weight};
--cui-calendar-nav-date-color: #{$calendar-nav-date-color};
--cui-calendar-nav-date-hover-color: #{$calendar-nav-date-hover-color};
--cui-calendar-nav-icon-width: #{$calendar-nav-icon-width};
--cui-calendar-nav-icon-height: #{$calendar-nav-icon-height};
--cui-calendar-nav-icon-double-next: #{escape-svg($calendar-nav-icon-double-next)};
--cui-calendar-nav-icon-double-prev: #{escape-svg($calendar-nav-icon-double-prev)};
--cui-calendar-nav-icon-next: #{escape-svg($calendar-nav-icon-next)};
--cui-calendar-nav-icon-prev: #{escape-svg($calendar-nav-icon-prev)};
--cui-calendar-nav-icon-color: #{$calendar-nav-icon-color};
--cui-calendar-nav-icon-hover-color: #{$calendar-nav-icon-hover-color};
--cui-calendar-cell-header-inner-font-weight: #{$calendar-cell-header-inner-font-weight};
--cui-calendar-cell-header-inner-color: #{$calendar-cell-header-inner-color};
--cui-calendar-cell-week-number-font-weight: #{$calendar-cell-week-number-font-weight};
--cui-calendar-cell-week-number-color: #{$calendar-cell-week-number-color};
--cui-calendar-cell-hover-color: #{$calendar-cell-hover-color};
--cui-calendar-cell-hover-bg: #{$calendar-cell-hover-bg};
--cui-calendar-cell-focus-box-shadow: #{$calendar-cell-focus-box-shadow};
--cui-calendar-cell-disabled-color: #{$calendar-cell-disabled-color};
--cui-calendar-cell-selected-color: #{$calendar-cell-selected-color};
--cui-calendar-cell-selected-bg: #{$calendar-cell-selected-bg};
--cui-calendar-cell-range-bg: #{$calendar-cell-range-bg};
--cui-calendar-cell-today-color: #{$calendar-cell-today-color};
--cui-calendar-cell-week-number-color: #{$calendar-cell-week-number-color};
```

#### How to use CSS variables

```ts
const vars = {
'--my-css-var': 10,
'--my-another-css-var': "red"
}
```

```html
<c-calendar [ngStyle]="vars" />
```

### Sass variables

```scss
$calendar-table-margin:                      .5rem !default;
$calendar-table-cell-size:                   2.75rem !default;

$calendar-nav-padding:                       .5rem !default;
$calendar-nav-border-width:                  1px !default;
$calendar-nav-border-color:                  var(--cui-border-color) !default;

$calendar-nav-btn-padding-y:                 .25rem !default;
$calendar-nav-btn-padding-x:                 .5rem !default;
$calendar-nav-btn-font-size:                 $font-size-sm !default;
$calendar-nav-btn-bg:                        transparent !default;
$calendar-nav-btn-border-width:              1px !default;
$calendar-nav-btn-border-color:              transparent !default;
$calendar-nav-btn-border-radius:             $border-radius !default;

$calendar-nav-btn-hover-bg:                  transparent !default;
$calendar-nav-btn-hover-border-color:        transparent !default;

$calendar-nav-btn-focus-border-color:        transparent !default;
$calendar-nav-btn-focus-box-shadow:          $focus-ring-box-shadow !default;

$calendar-nav-date-font-weight:              600 !default;
$calendar-nav-date-color:                    var(--cui-body-color) !default;
$calendar-nav-date-hover-color:              var(--cui-primary) !default;

$calendar-nav-icon-width:                    1rem !default;
$calendar-nav-icon-height:                   1rem !default;
$calendar-nav-icon-color:                    var(--cui-tertiary-color) !default;
$calendar-nav-icon-hover-color:              var(--cui-body-color) !default;

$calendar-nav-icon-double-next:              url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' role='img'><polygon fill='#000' points='95.314 447.313 72.686 424.687 245.373 252 72.686 79.313 95.314 56.687 290.627 252 95.314 447.313'></polygon><polygon fill='#000' points='255.314 447.313 232.686 424.687 405.373 252 232.686 79.313 255.314 56.687 450.627 252 255.314 447.313'></polygon></svg>") !default;
$calendar-nav-icon-double-prev:              url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' role='img'><polygon fill='#000' points='416.686 447.313 221.373 252 416.686 56.687 439.314 79.313 266.627 252 439.314 424.687 416.686 447.313'></polygon><polygon fill='#000' points='256.686 447.313 61.373 252 256.686 56.687 279.314 79.313 106.627 252 279.314 424.687 256.686 447.313'></polygon></svg>") !default;
$calendar-nav-icon-next:                     url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' role='img'><polygon fill='#000' points='179.313 451.313 156.687 428.687 329.372 256 156.687 83.313 179.313 60.687 374.627 256 179.313 451.313'></polygon></svg>") !default;
$calendar-nav-icon-prev:                     url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' role='img'><polygon fill='#000' points='324.687 451.313 129.373 256 324.687 60.687 347.313 83.313 174.628 256 347.313 428.687 324.687 451.313'></polygon></svg>") !default;

$calendar-cell-header-inner-font-weight:     600 !default;
$calendar-cell-header-inner-color:           var(--cui-secondary-color) !default;

$calendar-cell-hover-color:                  var(--cui-body-color) !default;
$calendar-cell-hover-bg:                     var(--cui-tertiary-bg) !default;
$calendar-cell-disabled-color:               var(--cui-tertiary-color) !default;

$calendar-cell-focus-box-shadow:             $focus-ring-box-shadow !default;

$calendar-cell-selected-color:               $white !default;
$calendar-cell-selected-bg:                  var(--cui-primary) !default;

$calendar-cell-range-bg:                     rgba(var(--cui-primary-rgb), .125) !default;

$calendar-cell-today-color:                  var(--cui-danger) !default;

$calendar-cell-week-number-font-weight:      600 !default;
$calendar-cell-week-number-color:            var(--cui-secondary-color) !default;
```

## API

### Import

```ts
// standalone components
import { CalendarCellDirective, CalendarComponent } from '@coreui/angular-pro';

@Component({
    standalone: true,
    imports: [CalendarCellDirective, CalendarComponent]
    // ...   
})
export class ...
```

```typescript
// ng modules
import { CalendarModule } from '@coreui/angular-pro';

@NgModule({
    imports: [CalendarModule]
    // ...
})
export class ...
```

### c-calendar
_component_

```jsx
import { CalendarComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaNextMonthLabel` | `string` | `'Next month'` | Accessible name of the next month button. |
| `ariaNextYearLabel` | `string` | `'Next year'` | Accessible name of the next year button. |
| `ariaPrevMonthLabel` | `string` | `'Previous month'` | Accessible name of the previous month button. |
| `ariaPrevYearLabel` | `string` | `'Previous year'` | Accessible name of the previous year button. |
| `calendarDate` | `string \| number \| Date` | `new Date(new Date().setDate(1)).setHours(0, 0, 0, 0)` | Month the calendar shows first. A binding change moves the calendar to its month. |
| `calendars` | `number` | `1` | Number of calendars rendered. One when months or years are picked. |
| `dateFilter` | `DateFilterType` | - | Custom function to determine selectable dates. |
| `dayFormat` | `DayFormatType` | `'numeric'` | Format of the day number. |
| `disabledDates` | `(Date \| Date[])[]` | `[]` | Dates that cannot be selected. A `[start, end]` range disables every day it touches. |
| `endDate` | `string \| number \| Date \| null` | `null` | Selected end date (range). |
| `firstDayOfWeek` | `DaysOfWeek` | `1` | First day of the week: `0` Sunday to `6` Saturday. |
| `locale` | `string` | `'default'` | Locale of the component. If not set, inherited from the browser. |
| `maxDate` | `string \| number \| Date \| null` | `null` | Max selectable date. A day compares by the day: its time of day does not count. A month or a year compares by its month or year. |
| `minDate` | `string \| number \| Date \| null` | `null` | Min selectable date. A day compares by the day: its time of day does not count. A month or a year compares by its month or year. |
| `monthFormat` | `MonthFormatType` | `'short'` | Format of month names in the months view. |
| `navigation` | `boolean` | `true` | Shows the previous and next buttons. The month and year buttons stay. |
| `navYearFirst` | `boolean` | `false` | Renders the year first in the navigation. |
| `range` | `boolean` | `false` | Range selection. |
| `selectAdjacentDays` | `boolean` | `false` | Makes the days of adjacent months, shown before or after the current month, selectable. Only with `showAdjacentDays`. |
| `selectionType` | `SelectionType` | `'day'` | Type of date selection. |
| `showAdjacentDays` | `boolean` | `true` | Shows dates of adjacent months (non-selectable) at the start and end of the current month. |
| `showWeekNumber` | `boolean` | `false` | Shows ISO week numbers. |
| `startDate` | `string \| number \| Date \| null` | `null` | Selected date. |
| `view` | `CalendarView` | `'days'` | Calendar view. |
| `weekdayFormat` | `WeekdayFormatType` | `'short'` | Length or format of the day name. |
| `weekNumbersLabel` | `string` | `undefined` | Label over the week numbers. |
| `yearFormat` | `YearFormatType` | `'numeric'` | Format of years in the years view. |

### Events

| Name | Description |
| --- | --- |
| `calendarCellHover` | Emits the date of the hovered or focused cell, `null` when there is none to pick. Also `null` once at start. |
| `calendarDateChange` | Emits when the user moves the calendar to another month or year. |
| `endDateChange` | Emits when the user selects a date or `clearDates()` clears the selection. |
| `startDateChange` | Emits when the user selects a date or `clearDates()` clears the selection. |
| `viewChange` | Emitted when `view` changes. |

### cCalendarCell
_directive_

```jsx
import { CalendarCellDirective } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cCalendarCell` | `T` | - | Cells the template draws: `day`, `month` or `year`. |

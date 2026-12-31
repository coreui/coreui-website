# Angular Time Picker Component

> Create a consistent cross-browser and cross-device Angular time picker.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Examples

### Sizing
Set `size="lg"` or `size="sm"` to change the height.

### Disabled
Add the `disabled` boolean attribute to `c-time-picker` to give it a grayed-out appearance and remove pointer events. Disabling the picker also closes its open menu.

### Typing a time
The input reads a time typed the way the picker shows it in its `locale`, with the locale's digits and day periods (`9:05 PM`, `오후 9:05`, `۲۱:۰۵`). It also reads 24-hour time (`21:05`), a dot as the separator (`21.05`) and `AM`/`PM` in any letter case. A time without a day period is read as 24-hour time. The time is read when the input changes (<kbd>Enter</kbd> or leaving the input) and on <kbd>ArrowDown</kbd> or <kbd>Alt</kbd> + <kbd>ArrowDown</kbd>. Each part then snaps to the nearest value allowed by its filter. Seconds are kept only with `seconds`. Text that is not a time clears the picker. Picking a value in the menu before the typed text is read replaces that text with the picked time.

A string bound to `time` or written by a form control is read the same way. It can also be an ISO time or date-time (`15:30:00`, `2026-01-05T15:30:00`, `2026-01-05 15:30:00`). A string in the locale's own format is read with the picker's `locale`, also when the locale arrives later. A time already read, picked or cleared stays when only `locale` changes.

The picker reports a `Date`. A time without a date, from a time string or picked or typed into an empty picker, is set on January 1, 1970. A time string with a UTC offset (`15:30Z`, `15:30+02:00`) is that moment on January 1, 1970, so its local date can be a day earlier or later. A picked or typed time keeps the date of the time it replaces. A `Date` bound to `time` or written by a form control keeps its moment, also when it comes from another window or frame. So does a date-time string (`2026-01-05T15:30:00`). To store or send a time without a date, use its hours, minutes and, with `seconds`, seconds rather than `toISOString()`: the UTC offset of January 1, 1970, can differ from today's.

### Readonly
Add the `inputReadOnly` boolean attribute to prevent modification of the input value.

### Validation
Set `valid` to show the validation state. `[valid]="false"` also sets `aria-invalid="true"` on the input or, in the `select` variant, on every select. `aria-describedby` on `c-time-picker`, as a static attribute or bound with `[aria-describedby]`, moves to the same fields, so the feedback is read with them. `[attr.aria-describedby]` does not reach the fields.

### Filtered
Add filter callback functions to limit selectable values. The first choice in an empty picker fills the parts not picked yet with their first allowed values (seconds stay `0` without `seconds`), so it reports one time. In a 12-hour locale, an empty picker shows the day period of the first allowed hour. A day period without allowed hours is disabled. Switching the day period keeps the hour 12 hours apart when it is allowed. Otherwise, it takes the first allowed hour of that day period.

### With footer

## Non-English locale
### Auto

### Chinese

### Japanese

### Korean

## Right to left support

RTL support is built-in. The `$enable-rtl` Sass variable controls it.

### Hebrew

### Persian

## Dropdown visibility

_Added in 5.7.50._

Bind `[(visible)]` to open and close the menu from your own code.

`visibleChange` reports what the user or the picker does: a click on the field, `ArrowDown`, `Escape`, a click outside, disabling the picker while the menu is open. It also reports `visible.set()` on the component. It does not report changes the page makes through `visible`, nor the start value.

The `select` variant has no menu.

## Accessibility

- The input is a combobox that opens a dialog with the time selection: it has `aria-haspopup="dialog"`, `aria-expanded`, and `aria-controls` pointing to the open menu, named by `ariaPopupLabel` (`Time selection`). _Added in 5.7.41._
- The clear button is named by `ariaCleanerLabel` (`Clear time`). With a time, it takes the place of the clock icon on hover and while focus is in the picker. Clearing focuses the input, except an editable input after a tap or a pen press, so the on-screen keyboard stays closed. _Added in 5.7.46._
- The roll columns are named by `ariaSelectHoursLabel`, `ariaSelectMinutesLabel`, `ariaSelectSecondsLabel` and `ariaSelectMeridiemLabel` (`Select hours`, `Select minutes`, `Select seconds`, `Select AM/PM`), and their values are options with `aria-selected`, named with the value and the column name (`07, Select hours`), so a screen reader says the unit when the focus moves between columns. The selects of the `select` variant get the same names, which take the place of a `<label>` wrapping the picker, so a picker with a visible label needs that label in these names, e.g. `ariaSelectHoursLabel="Start time, hours"`. _Added in 5.7.41._
- On a right-to-left page the columns read AM/PM, hours, minutes, seconds from the left, the way the time is written, and the arrow keys follow that order. _Added in 5.7.41._
- Closing the menu after using it (`Escape`, a button in the footer, a click outside) returns focus to the input. After a tap or a pen press in the menu, an editable input does not get it back. A read-only input (`inputReadOnly`) does.
- Signal Forms `required()`, or the `required` attribute in reactive and template-driven forms, sets `aria-required` on the input, or on every select in the `select` variant; validation stays with the form. _Added in 5.7.46._

### Keyboard behavior

| Key | Action |
| --- | --- |
| `ArrowDown` or `Alt` + `ArrowDown` (`Option` on macOS) in the input | Read the typed text as leaving the input does, open the menu and move focus to the selected hour, or the first hour when none is selected _Added in 5.7.41._ |
| `Tab` / `Shift` + `Tab` | Move between the input, the clear button and the columns, landing on each column's selected value, or its first value when none is selected; a time typed in the input is read first; tabbing out of the picker closes the menu |
| `ArrowDown` / `ArrowUp` on a value | Move to the next or previous value in the column |
| `Home` / `End` on a value | Move to the first or last value in the column _Added in 5.7.41._ |
| `ArrowLeft` / `ArrowRight` on a value | Move to the column on that side _Added in 5.7.41._ |
| `Enter` / `Space` on a value | Pick it. Then the focus moves to the next column in the order hours, minutes, seconds, AM/PM, and stays in the last one _Added in 5.7.41._ |
| `Escape` | Close the menu, focus the input |
| `Enter` / `Space` on the clear button | Clear the time, focus the input; the menu stays open or closed _Added in 5.7.46._ |

## Forms

Angular handles user input through reactive, template-driven and signal forms.
CoreUI Time Picker supports all three.

The picker updates its form control and emits `timeChange` once when the user changes the time or the page calls `clearTime()`. Clearing a time writes `null` to the form control and emits `timeChange` with `undefined`. In reactive forms with the default `updateOn: 'change'`, a correction made in `valueChanges` is kept and is the time `timeChange` carries. Binding `time` or writing the form control updates the picker without either. A bound or written time that the filters or `seconds` do not allow is shown at the nearest allowed value. The binding and the form keep the value they set until the user picks a time.

### Reactive

### Template-driven

### Signal forms

## API reference

### TimePicker Module

```typescript
import { 
  TimePickerModule,
  DropdownModule,
  SharedModule
} from '@coreui/angular-pro';

@NgModule({
    imports: [
      TimePickerModule,
      DropdownModule,
      SharedModule
    ]
})
export class AppModule { }
```

### c-time-picker
_component_

```jsx
import { TimePickerComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-describedby` | `string \| null` | `undefined` | Ids of the elements that describe the field, e.g. a hint or the validation message. Goes on the input, or on every select in the `select` variant. A validation message hidden by CSS is still read. Bind its id only while the field is invalid: `[aria-describedby]="invalid ? 'feedback' : null"`. Set it as a static attribute (removed from the host) or bind `[aria-describedby]`. `[attr.aria-describedby]` does not reach the field. |
| `ariaCleanerLabel` | `string` | `'Clear time'` | Accessible name of the button that clears the time. |
| `ariaPopupLabel` | `string` | `'Time selection'` | Accessible name of the menu with the time selection. |
| `ariaSelectHoursLabel` | `string` | `'Select hours'` | Accessible name of the hours roll column and of the hours select. Column values are named with the value and this text, e.g. `07, Select hours`. |
| `ariaSelectMeridiemLabel` | `string` | `'Select AM/PM'` | Accessible name of the AM/PM roll column and of the AM/PM select. Column values are named with the value and this text, e.g. `AM, Select AM/PM`. |
| `ariaSelectMinutesLabel` | `string` | `'Select minutes'` | Accessible name of the minutes roll column and of the minutes select. Column values are named with the value and this text, e.g. `05, Select minutes`. |
| `ariaSelectSecondsLabel` | `string` | `'Select seconds'` | Accessible name of the seconds roll column and of the seconds select. Column values are named with the value and this text, e.g. `30, Select seconds`. |
| `cleaner` | `boolean` | `true` | Shows the clear button while the picker is enabled and holds a time. Named by `ariaCleanerLabel`. |
| `dateTimeFormatOptions` | `DateTimeFormatOptions` | `{}` | DateTime format options, including `timeZone`. |
| `disabled` | `boolean` | `false` | Disables the component. |
| `filterHours` | `((value: number) => boolean)` | `undefined` | Filters the hours available to pick. |
| `filterMinutes` | `((value: number) => boolean)` | `undefined` | Filters the minutes available to pick. |
| `filterSeconds` | `((value: number) => boolean)` | `undefined` | Filters the seconds available to pick. |
| `indicator` | `boolean` | `true` | Shows the input indicator. |
| `inputReadOnly` | `boolean` | `false` | Makes the text input read-only in the `roll` variant. The time is still picked from the menu. |
| `locale` | `string` | `'default'` | Locale of the component. If not set, inherited from the browser. |
| `placeholder` | `string` | `'Select time'` | Placeholder of the input. |
| `required` | `boolean` | `false` | Sets `aria-required` on the input, or on every select in the `select` variant. Validation stays with the form. Signal Forms set it from `required()`. |
| `seconds` | `boolean` | `false` | Seconds visibility. |
| `size` | `'' \| 'sm' \| 'lg'` | `undefined` | Size of the component. |
| `time` | `string \| Date` | `undefined` | Initially selected time. A change updates the picker without emitting `timeChange` or reaching the form control. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid (also sets `aria-invalid="true"`), `undefined` none. `aria-invalid` goes on the input, or on every select in the `select` variant. |
| `variant` | `'roll' \| 'select'` | `'roll'` | Time picker variant. |
| `visible` | `boolean` | `false` | Dropdown visibility. Two-way with `[(visible)]`. The `select` variant has no dropdown. |

### Events

| Name | Description |
| --- | --- |
| `timeChange` | Emits when the user changes the time or the page calls `clearTime()`. Carries the time the picker holds after the form control handled the change. The `time` input and form writes do not emit. A clear emits `undefined`, the form control gets `null`. |
| `visibleChange` | Emits when the user or the picker opens or closes the dropdown, or on `visible.set()`. Not on `[visible]` changes by the page or on the start value. |

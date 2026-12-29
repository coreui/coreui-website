# Bootstrap 6 Date Input

> Create date fields with a section-based input mask. Users type the day, month, and year in separate sections with automatic navigation and validation — like the native date input, but with full control over the format.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=bootstrap&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Example

_Added in 6.0.0._

Use an empty container with `data-coreui-date-input` to create a masked date field. The mask is split into day, month, and year sections — click or focus a section and type, use arrow keys to adjust values, and the caret moves to the next section automatically.

By default, the section order and separators are derived from the user's locale, so `12/31/2026` in `en-US` becomes `31.12.2026` in `de-DE` without any configuration.

```html
<label class="form-label" id="basicDateInputLabel">Delivery date</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-name="delivery-date" aria-labelledby="basicDateInputLabel"></div>
```

## Date and time

Set `data-coreui-type="datetime"` and the field carries the time as well. The hour cycle follows the locale, so a 12-hour locale gets an AM/PM section and a 24-hour one does not. Everything else on this page applies unchanged: the same typing, the same arrow keys, the same events.

```html
<label class="form-label" id="dateInputAppointmentLabel">Appointment</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-type="datetime" data-coreui-name="appointment" aria-labelledby="dateInputAppointmentLabel"></div>
```

Add `data-coreui-seconds="true"` for a seconds section:

```html
<label class="form-label" id="dateInputTimestampLabel">Timestamp</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-type="datetime" data-coreui-seconds="true" aria-labelledby="dateInputTimestampLabel"></div>
```

`data-coreui-type="time"` keeps only the time sections. That is the field [time input](https://coreui.io/bootstrap/docs/forms/time-input/) renders; it reports a change through `timeChange` instead of `dateChange`.

```html
<label class="form-label" id="dateInputTimeLabel">Opening hour</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-type="time" data-coreui-name="opening-hour" aria-labelledby="dateInputTimeLabel"></div>
```

A `format` overrides the type, because it names the sections itself. [Date range input](https://coreui.io/bootstrap/docs/forms/date-range-input/) takes both options too, so a range with time is the same two attributes on the range container.

## With form field

Wrap the control in [`.form-field`](https://coreui.io/bootstrap/docs/forms/field/) to lay it out with its label and description, and to get validation feedback in the right place.

```html
<div class="form-field">
  <span class="form-label" id="dateInputDeliveryDateLabel">Delivery date</span>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-name="delivery-date" aria-labelledby="dateInputDeliveryDateLabel"></div>
  <div class="form-text">We deliver on working days only.</div>
</div>
```

## Formats

Set an explicit format with the `data-coreui-format` attribute. The parser accepts both dayjs/moment-style tokens (`DD`, `MM`, `YYYY`, `YY`) and date-fns/Unicode-style tokens (`dd`, `MM`, `yyyy`, `yy`), plus `ww` for ISO week numbers and `q` (numeric) or `QQQ` (`Q1`–`Q4`) for quarters, so you can reuse the format strings from the date library you already use. Any other character becomes a literal separator — a fixed, non-editable part of the mask — and text wrapped in single quotes is always a literal, even when it contains token letters (`'Week' ww` renders `Week 29`; escape a quote by doubling it, `''`).

```html
<div class="mb-4">
  <label class="form-label" id="dateInputDdMMYyyyLabel">dd.MM.yyyy</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" aria-labelledby="dateInputDdMMYyyyLabel"></div>
</div>
<div class="mb-4">
  <label class="form-label" id="dateInputYYYYMMDDLabel">YYYY-MM-DD</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="YYYY-MM-DD" aria-labelledby="dateInputYYYYMMDDLabel"></div>
</div>
<div>
  <label class="form-label" id="dateInputMMDDYYLabel">MM/DD/YY</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="MM/DD/YY" aria-labelledby="dateInputMMDDYYLabel"></div>
</div>
```

Two-digit year sections expand with smart century assignment — values up to 50 years in the future resolve to the current century, older ones to the previous century. The arrow keys move the year by one from there, so <kbd>Arrow Up</kbd> on 99, which stands for 1999, gives 00 for 2000. A year they carry past the 50 years, or one your code gives, keeps its century in the date while the text shows two digits, so use a four-digit year when the text is submitted and such years matter.

The format doesn't have to include every section — a month-and-year mask works like the native `month` input and reports the first day of the month:

```html
<div class="mb-4">
  <label class="form-label" id="dateInputMMYyyyLabel">MM.yyyy</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="MM.yyyy" aria-labelledby="dateInputMMYyyyLabel"></div>
</div>
<div>
  <label class="form-label" id="dateInputMMMMYyyyLabel">MMMM yyyy</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="MMMM yyyy" data-coreui-locale="en-US" aria-labelledby="dateInputMMMMYyyyLabel"></div>
</div>
```

Week and quarter masks work the same way. A week mask edits the ISO week directly and reports the Monday of that week; its year section holds the ISO week-numbering year, which can differ from the calendar year around January 1st. Combine a quoted label with the `ww` token for the native week input's presentation, or use `yyyy-Www` (the uppercase `W` is a literal) for the ISO wire format. A quarter mask reports the first day of the quarter:

```html
<div class="mb-4">
  <label class="form-label" id="dateInputWeekWwYyyyLabel">'Week' ww, yyyy</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="'Week' ww, yyyy" aria-labelledby="dateInputWeekWwYyyyLabel"></div>
</div>
<div class="mb-4">
  <label class="form-label" id="dateInputYyyyWwwLabel">yyyy-Www</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="yyyy-Www" aria-labelledby="dateInputYyyyWwwLabel"></div>
</div>
<div>
  <label class="form-label" id="dateInputQQQYyyyLabel">QQQ yyyy</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="QQQ yyyy" aria-labelledby="dateInputQQQYyyyLabel"></div>
</div>
```

### Formats without a year

A mask can leave the year out, for a birthday or a yearly renewal. The date still has one: a field with a value keeps the year of that value while the user changes the day or the month, and an empty field works in `referenceYear`, or in the current year when the option is not set. The limits, the disabled dates and the length of February follow that year.

> 29 February does not exist in a year that is not a leap year, so a field that works in such a year refuses it, see [Dates that do not exist](#dates-that-do-not-exist). For birthdays and other yearly dates, set `referenceYear` to a leap year such as `2000`, and give stored dates in that year too.

```html
<label class="form-label" id="dateInputBirthdayLabel">Birthday</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-format="MMMM dd" data-coreui-locale="en-US" data-coreui-reference-year="2000" data-coreui-date="2000-02-29" aria-labelledby="dateInputBirthdayLabel"></div>
```

The submitted value is the text of the field, `February 29` here, so it carries no year. In a range, an empty end works in the year of the other end. A range typed across New Year, such as 12/28 to 01/03, therefore gets one year for both ends and is out of order; use a format with a year there.

## Month names

Use the `MMM` or `MMMM` tokens for text month sections with localized short or full month names. Type letters to match a month by prefix — `m` selects <strong>M</strong>arch, continuing with `may` switches to <strong>May</strong> — and the caret moves on as soon as the prefix is unambiguous. Digits and arrow keys keep working too.

```html
<div class="mb-4">
  <label class="form-label" id="dateInputDDMMMMYYYYLabel">DD MMMM YYYY</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="DD MMMM YYYY" data-coreui-locale="en-US" aria-labelledby="dateInputDDMMMMYYYYLabel"></div>
</div>
<div>
  <label class="form-label" id="dateInputMMMDYYYYLabel">MMM D, YYYY</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="MMM D, YYYY" data-coreui-locale="en-US" aria-labelledby="dateInputMMMDYYYYLabel"></div>
</div>
```

Month names default to the grammatical form used inside a full date — e.g. Polish shows the genitive `14 lipca 2026`, not the standalone `lipiec`. To use a different form (or your own localization), pass all twelve names through the `monthNames` option; they are used for display, letter matching, and paste alike.

```html
<label class="form-label" id="dateInputStandalonePolishMonthNamesLabel">Standalone Polish month names</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-format="DD MMMM YYYY" data-coreui-locale="pl-PL"
     data-coreui-month-names='["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"]' aria-labelledby="dateInputStandalonePolishMonthNamesLabel"></div>
```

## Locale

Without an explicit format, the mask follows the locale set via `data-coreui-locale`.

```html
<div class="mb-4">
  <label class="form-label" id="dateInputEnUSLabel">en-US</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-locale="en-US" aria-labelledby="dateInputEnUSLabel"></div>
</div>
<div class="mb-4">
  <label class="form-label" id="dateInputPlPLLabel">pl-PL</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-locale="pl-PL" data-coreui-day-placeholder="DD" data-coreui-month-placeholder="MM" data-coreui-year-placeholder="RRRR" aria-labelledby="dateInputPlPLLabel"></div>
</div>
<div>
  <label class="form-label" id="dateInputJaJPLabel">ja-JP</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-locale="ja-JP" aria-labelledby="dateInputJaJPLabel"></div>
</div>
```

## Initial value

Set the initial date with the `data-coreui-date` attribute.

A field holds what its format shows, and the year of the date when the format has none. A date given with a time of day to a field without a time keeps only its day: `getDate()` and `dateChange` report midnight. Use a format with a time when the time matters.

```html
<label class="form-label" id="dateInputDateOfBirthLabel">Date of birth</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" data-coreui-date="2000-01-15" aria-labelledby="dateInputDateOfBirthLabel"></div>
```

## Min and max dates

Constrain the selectable range with `minDate` and `maxDate`. A completed date outside the range blocks the submit, whether the field is required or not, with the browser's own message, which names the limit the date crosses, as for a native `<input type="date">` with `min` and `max`. The field gets the `.is-invalid` class at once and keeps the date as its value: `getDate()` returns it, `dateChange` carries it with the limit in `event.error`, and the value field holds it, as a native date input keeps a value past `max`. A date field compares the limits by the day. A field with a time compares them to the smallest unit it shows, and there a `maxDate` without a time of day covers its whole day.

```html
<label class="form-label" id="dateInputDateInJuly2026Label">Date in July 2026</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" data-coreui-min-date="2026-07-01" data-coreui-max-date="2026-07-31" aria-labelledby="dateInputDateInJuly2026Label"></div>
```

## Disabled dates

Beyond a simple range, the `disabledDates` option excludes specific dates — single `Date`s, `[start, end]` ranges, or a matcher function. Unlike in the [date picker](https://coreui.io/bootstrap/docs/forms/date-picker/#disabled-dates), there is no calendar to gray out: a completed date that hits a disabled entry gets the `.is-invalid` class and blocks the submit, and stays the value, with `'disabledDate'` in `event.error`. A native date input has nothing like `disabledDates`, so the browser has no message for such a date; the field gives its own, `disabledDateMessage` (`'This date is not available.'`), which the browser shows in its bubble. Give your own hint next to the field as well, such as the days you deliver on, and link it with `aria-describedby`: a screen reader reads that hint with the field, not the bubble.

In this example July 4–7 and July 16 can't be entered — try typing one of them:

```html
<label class="form-label" id="dateInputDeliveryDateLabel2">Delivery date</label>
<div class="form-control form-date-time" id="myDateInputDisabledDates" aria-labelledby="dateInputDeliveryDateLabel2"></div>
```

```js
const myDateInputDisabledDates = document.getElementById('myDateInputDisabledDates')

const optionsDateInputDisabledDates = {
  locale: 'en-US',
  format: 'dd.MM.yyyy',
  date: new Date(2026, 6, 10),
  disabledDates: [
    [new Date(2026, 6, 4), new Date(2026, 6, 7)],
    new Date(2026, 6, 16)
  ],
  minDate: new Date(2026, 6, 1),
  maxDate: new Date(2026, 6, 31)
}

new coreui.DateInput(myDateInputDisabledDates, optionsDateInputDisabledDates)
```

### Disabling weekends

Pass a function to disable dates by rule — here Saturdays and Sundays:

```html
<label class="form-label" id="dateInputBusinessDayLabel">Business day</label>
<div class="form-control form-date-time" id="myDateInputDisabledDates2" aria-labelledby="dateInputBusinessDayLabel"></div>
```

```js
const myDateInputDisabledDates2 = document.getElementById('myDateInputDisabledDates2')

const optionsDateInputDisabledDates2 = {
  disabledDates(date) {
    const day = date.getDay()
    return day === 0 || day === 6
  },
  format: 'dd.MM.yyyy',
  locale: 'en-US'
}

new coreui.DateInput(myDateInputDisabledDates2, optionsDateInputDisabledDates2)
```

## Dates that do not exist

The field keeps a typed day up to 31 and a typed week up to 53, also when the finished entry names a day or a week that does not exist: 31 April, 29 February of a year that is not a leap year, or week 53 of a year with 52 weeks. It does not move such an entry to the nearest day. The entry stays as typed, the field gets the `.is-invalid` class and blocks the submit, whether it is required or not, and `errorChange` reports `'invalidDate'`. There is no date to give, so `getDate()` returns `null` and the value field is empty; `dateChange` fires only when the field held a date before, with `null` in `event.date` and `'invalidDate'` in `event.error`. The field gives its own message for such an entry, `invalidDateMessage` (`'This date does not exist.'`), which the browser shows in its bubble.

A change of the month or the year keeps the day as well. In this example press <kbd>Arrow Up</kbd> on the month: 01/31/2026 becomes 02/31/2026 with the error, and the next press gives 03/31/2026. On such a day <kbd>Arrow Down</kbd> goes to the last day of the month and <kbd>Arrow Up</kbd> to the first:

```html
<label class="form-label" id="dateInputInvalidDateLabel">Last day of the contract</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-format="MM/dd/yyyy" data-coreui-date="2026-01-31" data-coreui-invalid-date-message="This month has fewer days." aria-labelledby="dateInputInvalidDateLabel"></div>
```

In a field with a time the same goes for a time the clocks skip when daylight saving time starts, such as 02:30 on 03/29/2026 in Warsaw: the entry stays as typed, with the same error and message, and <kbd>Arrow Up</kbd> on the hour moves on to 03:30. A time or a day picked in the panel of a [date picker](https://coreui.io/bootstrap/docs/forms/date-picker/) gives a time that exists instead, here 03:30. The field works in the time zone of the browser.

## Custom formats

The built-in token parser covers dayjs, moment, date-fns, and luxon format strings for date masks, so you can reuse the format string from the date library you already work with — the library itself isn't required to render or edit the mask. Pair it with `inputDateParse` when you want that library to also parse text pasted into the field.

In this example the mask uses the dayjs format `MMMM DD, YYYY`, and dayjs (with the `customParseFormat` plugin) parses pasted strings:

```html
<label class="form-label" id="dateInputDayjsFormatLabel">dayjs format</label>
<div class="form-control form-date-time" id="myDateInputCustomFormats1" aria-labelledby="dateInputDayjsFormatLabel"></div>
```

```html
<script src="https://cdn.jsdelivr.net/npm/dayjs@1/dayjs.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/dayjs@1/plugin/customParseFormat.js"></script>
```

```js
const myDateInputCustomFormats1 = document.getElementById('myDateInputCustomFormats1')

dayjs.extend(window.dayjs_plugin_customParseFormat)
const optionsDateInputCustomFormats1 = {
  locale: 'en-US',
  date: new Date(2022, 8, 3),
  format: 'MMMM DD, YYYY',
  inputDateParse: value => dayjs(value, 'MMMM DD, YYYY', 'en').toDate()
}

new coreui.DateInput(myDateInputCustomFormats1, optionsDateInputCustomFormats1)
```

Localized formats work the same way — the section names come from the component's `locale` (or the `monthNames` option), while the dayjs locale file handles parsing pasted text, here in Spanish:

```html
<label class="form-label" id="dateInputLocalizedDayjsFormatLabel">Localized dayjs format</label>
<div class="form-control form-date-time" id="myDateInputCustomFormats2" aria-labelledby="dateInputLocalizedDayjsFormatLabel"></div>
```

```html
<script src="https://cdn.jsdelivr.net/npm/dayjs@1/dayjs.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/dayjs@1/plugin/customParseFormat.js"></script>
<script src="https://cdn.jsdelivr.net/npm/dayjs@1/locale/es.js"></script>
```

```js
const myDateInputCustomFormats2 = document.getElementById('myDateInputCustomFormats2')

dayjs.extend(window.dayjs_plugin_customParseFormat)
dayjs.locale('es')
const optionsDateInputCustomFormats2 = {
  locale: 'es-ES',
  date: new Date(2022, 8, 3),
  format: 'YYYY MMMM DD',
  inputDateParse: value => dayjs(value, 'YYYY MMMM DD', 'es').toDate()
}

new coreui.DateInput(myDateInputCustomFormats2, optionsDateInputCustomFormats2)
```

## Validation

The field shows its validation state on the element and on its sections, and links the message that follows it, the way the [form plugin](https://coreui.io/bootstrap/docs/forms/validation/) does for a native field. It keeps its value in a `<textarea>` laid invisibly over the field, which takes part in native constraint validation: a `required` field that is empty or incomplete blocks the submit, and the browser, or the [form plugin](https://coreui.io/bootstrap/docs/forms/validation/#usage), puts focus on its first empty section, the browser with its own message over the field. A field that is not required and empty or incomplete does not block, unless it has a time and its day is complete and outside `minDate`/`maxDate`: no time brings that day within the limits, so the field shows the error and blocks before the time is typed. A rejected date blocks the submit whether the field is required or not, through a second hidden `<textarea>` the component places before the value field. That control has no name, so it is never submitted, it carries the browser's message for the limit the date crosses, and it is disabled and read-only with the field, so a disabled or read-only field never blocks. Reach the value field through `form.elements[name]`, not as the first `<textarea>` of the field. A submit your code makes with `form.submit()` skips validation, as it does for native fields, so call `form.checkValidity()` before it.

The state comes from four places, in this order:

- The limits: a completed date outside `minDate`/`maxDate`/`disabledDates` makes the field invalid until it is corrected, whatever else is set. The date stays the value, so `getDate()` returns it and the value field holds it: a submit the browser does not validate, with `novalidate`, `formnovalidate` or `form.submit()`, sends it, and so does a read-only field. Check the date on the server as well. The field shows the error at once, in any form and outside one, as it always did, and now also blocks the submit; a disabled or read-only field, also one in a disabled `<fieldset>`, neither shows nor blocks it, as a native date field does, and shows it again once it is enabled. A date before year 1 counts as before `minDate` even without that option, with the browser's message for an empty field; when the field loses the focus, its year becomes 1. An entry of a date that does not exist makes the field invalid the same way, but it is no value, see [Dates that do not exist](#dates-that-do-not-exist).
- The `validationState` option: `'valid'`, `'invalid'` or a state you added to `$validation-states`. In the markup, for example from a server that has already checked the date, set it with `data-coreui-validation-state`.
- A validation that reports the field invalid: a submit, `checkValidity()` or `reportValidity()`, which the form plugin calls as well. From then on the field shows it invalid whenever its date is invalid, until a native reset of the form. This holds in a form with `data-coreui-validate`, in a form the form plugin validated, and outside a form; in any other form the field shows what a native field shows after a blocked submit, the browser's message and the focus, see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components).
- In a form with `data-coreui-validate`, the `:user-invalid` and `:user-valid` states of the value field, the same states the stylesheet reads on a native field. A field becomes `.is-valid` after a submit only when the form opts into success styling with `data-coreui-validate="valid"`.

A state you give stays until you change it: the user's edits, a native form reset and a change your own code makes, with `setDate()`, `clear()` or `reset()`, keep it. Every edit that changes the date fires `dateChange.coreui.date-input`, once the section the user types in is complete or the user leaves it, so to clear the state when the user changes the date, call `setValidationState(null)` in a `dateChange.coreui.date-input` listener. A listener there also clears the state on a native form reset and on `clear()` and `reset()`, which fire `dateChange.coreui.date-input` when they change the date; `setDate()` fires it only with `triggerChange`. To change it, there or after a server response, call `setValidationState()`. It updates the state without rebuilding the field. A `.is-invalid` or `.is-valid` class or an `aria-invalid` written on the element is not read, at start or later; the class stays yours and paints the field without giving the sections `aria-invalid` or a linked message, see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components). A given state does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the value field, `form.elements[name]`, which the component leaves as it is, see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components). A native form reset returns the field to the date it was created with and keeps the state; when that date is one the field refuses, the submit stays blocked. A `reset` listener that calls `preventDefault()` cancels the whole reset.

Sibling `.valid-feedback`/`.invalid-feedback` elements work as with any other form control. While the field is invalid, its error message, an `.invalid-feedback` or `.invalid-tooltip` after the field, after the frame around it or in its `.form-field`, describes every section, so a screen reader reads the error with the field. A message placed anywhere else can be named in `data-coreui-invalid-feedback` on the field, and one with the `hidden` attribute is left out, so an `errorChange` listener can show the message that matches `event.error` and hide the rest. A message the page adds later, while the field stays invalid, is picked up the next time the field changes, or right away when it is added in an `errorChange` listener.

```html
<div class="mb-4 form-field">
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" data-coreui-date="2026-07-14" data-coreui-validation-state="valid"></div>
  <div class="valid-feedback">Looks good!</div>
</div>
<div class="form-field">
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" data-coreui-date="2026-07-20" data-coreui-validation-state="invalid"></div>
  <div class="invalid-feedback">We have no delivery slots left on this date.</div>
</div>
```

```html
<form data-coreui-validate novalidate>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-name="delivery" data-coreui-required="true"></div>
  <div class="invalid-feedback">Please provide a delivery date.</div>
  <button type="submit">Submit</button>
</form>
```

## Placeholder

Set `data-coreui-placeholder` to show a text of your own in an empty field. It stands in for the mask until the field gets focus; from then on the mask is there to type into, and it stays once any section has a value. A field cleared and left shows the text again.

```html
<label class="form-label" id="dateInputPlaceholderLabel">Delivery date</label>
<div class="form-control form-date-time" data-coreui-date-input data-coreui-locale="en-US" data-coreui-placeholder="Pick a date" aria-labelledby="dateInputPlaceholderLabel"></div>
```

Keep a visible label next to it: the text is gone as soon as the user enters the field, so it cannot replace the label or carry anything the user needs while typing. A field nothing else names takes its accessible name from the placeholder. Under a [floating label](#floating-labels) the text shows only when the label is [always floating](https://coreui.io/bootstrap/docs/forms/floating-labels/#always-floating), because a resting label takes its place.

## Floating labels

The date input supports [floating labels](https://coreui.io/bootstrap/docs/forms/floating-labels/). When the field is empty and not focused, the mask placeholders are hidden so the label can rest inside the field; focusing the field floats the label and reveals the mask.

Give the label an `id` and point `aria-labelledby` on the field at it, so the label also names the field; a `<label for>` cannot name a `<div>`.

```html
<div class="form-floating">
  <label id="floatingDateInputLabel">Delivery date</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" aria-labelledby="floatingDateInputLabel"></div>
</div>
```

Add `.form-floating-always` to the wrapper, or to any ancestor, to keep the label [always floating](https://coreui.io/bootstrap/docs/forms/floating-labels/#always-floating) with the mask, or the [placeholder](#placeholder), showing.

## Sizing

The field renders as a `.form-control`, so the standard sizing classes work — add `.form-control-sm` or `.form-control-lg` to the container. Validation states (`.is-invalid` set automatically for out-of-range dates, or a state you give with `data-coreui-validation-state` or `setValidationState()`) and input groups work the same way.

```html
<div class="mb-4">
  <label class="form-label" id="dateInputLargeLabel">Large</label>
  <div class="form-control form-date-time form-control-lg" data-coreui-date-input data-coreui-format="dd.MM.yyyy" aria-labelledby="dateInputLargeLabel"></div>
</div>
<div class="mb-4">
  <label class="form-label" id="dateInputDefaultLabel">Default</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" aria-labelledby="dateInputDefaultLabel"></div>
</div>
<div>
  <label class="form-label" id="dateInputSmallLabel">Small</label>
  <div class="form-control form-date-time form-control-sm" data-coreui-date-input data-coreui-format="dd.MM.yyyy" aria-labelledby="dateInputSmallLabel"></div>
</div>
```

## Disabled and readonly

Add `data-coreui-disabled="true"` to disable the field, or `data-coreui-readonly="true"` to make it focusable but non-editable.

Inside a `<fieldset disabled>` the field is disabled with the fieldset and follows it when the fieldset is enabled or disabled later, or when the field moves into or out of one; a field in the fieldset's first `<legend>` stays enabled, as native fields do. To follow the fieldset the component adds a hidden `<coreui-fieldset-watch>` element after its value field. It is listed in `form.elements` and `fieldset.elements`, where it shifts the index of the controls after it, and adds nothing to the submitted data.

```html
<div class="mb-4">
  <label class="form-label" id="dateInputDisabledLabel">Disabled</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" data-coreui-date="2026-07-14" data-coreui-disabled="true" aria-labelledby="dateInputDisabledLabel"></div>
</div>
<div>
  <label class="form-label" id="dateInputReadonlyLabel">Readonly</label>
  <div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" data-coreui-date="2026-07-14" data-coreui-readonly="true" aria-labelledby="dateInputReadonlyLabel"></div>
</div>
```

## Accessibility

The date input implements the [spinbutton pattern](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/) per section, mirroring the internal structure of the native date input:

- **Role attributes**: the container has `role="group"`, every section is a `role="spinbutton"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext` (month sections announce the localized month name).
- **Roving tabindex**: the whole field is a single tab stop; arrow keys move between sections.
- **Labels**: point `aria-labelledby` at the visible label, as the examples on this page do, because a `<label for>` does not name a group. An `aria-label` written on the element stays as it is, and the `ariaLabel` option fills it in only when the element has none, then the `placeholder`, then the default name. Sections receive `aria-label`s (`Day`, `Month`, `Year`), each replaceable on its own — `ariaDayLabel`, `ariaMonthLabel`, `ariaYearLabel` — for localization.
- **Label click**: clicking the label `aria-labelledby` points at moves focus to the first empty section, as clicking the label of an input focuses it. A `<label for>` pointing at the element moves focus too, but does not name the field.
- **Validity**: while the field is invalid (a date outside `minDate` / `maxDate` or in `disabledDates`, a date that does not exist, a date before year 1, a given `'invalid'` state, or a validation that reported the field where the field shows it, see [Validation](#validation)), every section carries `aria-invalid="true"`. The group does not, since ARIA defines no invalid state for a group, and an `aria-invalid` you write on the element is left as it is and does not change the state; set it with `validationState`. A disabled or read-only field is never reported as missing. With `required`, every section carries `aria-required="true"`.
- **Description**: the `aria-describedby` the field has when it starts, pointing at its help text or feedback message, reaches the first section, and every section while the field is invalid, together with the error message shown for the field, so the reason for an error is read wherever the focus sits without the help text repeating on each section. A description the page sets on the field later stays on the field.
- **Mobile input**: sections use `inputmode="numeric"`, so touch devices show the numeric keyboard.

### Keyboard support

| Key | Action |
| --- | --- |
| <kbd>0</kbd>–<kbd>9</kbd> | Type into the focused section; the caret advances when the section is complete |
| <kbd>A</kbd>–<kbd>Z</kbd> | In text month sections, match a month name by prefix; the caret advances when the prefix is unambiguous |
| <kbd>Arrow Up</kbd> / <kbd>Arrow Down</kbd> | Increment / decrement the focused section, wrapping day and month around their bounds; an empty year starts at the current year |
| <kbd>Arrow Right</kbd> / <kbd>Arrow Left</kbd> | Move focus to the next / previous section; in a right-to-left layout the two keys swap |
| <kbd>Home</kbd> / <kbd>End</kbd> | Move focus to the first / last section |
| <kbd>Backspace</kbd> | Clear the focused section; move to the previous section when already empty |
| <kbd>Delete</kbd> | Clear the focused section |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> / <kbd>Cmd</kbd> + <kbd>A</kbd> | Select the whole value; <kbd>Backspace</kbd> then clears all sections, typing restarts from the first section |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> / <kbd>Cmd</kbd> + <kbd>C</kbd> | Copy the whole formatted value after <kbd>Ctrl</kbd> + <kbd>A</kbd> |
| <kbd>Ctrl</kbd> + <kbd>V</kbd> / <kbd>Cmd</kbd> + <kbd>V</kbd> | Paste a date and fill all sections |

A digit that can still grow into a longer number, such as `1` in a month section, waits for the next digit. The field shows it at once, and `getDate()`, the value field and the block of a submit follow it, but `dateChange`, `errorChange`, the native `input` and `change` of the value field and the drawn error wait until the section is complete, focus leaves it or a key such as an arrow changes it. In a [date picker](https://coreui.io/bootstrap/docs/forms/date-picker/), a press in the panel ends such an entry as focus leaves the field, and the calendar and the time selection keep what they show until the click is over, so the click picks what it lands on.

Apart from the shortcuts in the table, a key pressed with <kbd>Alt</kbd>, <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> changes nothing in the field and is not cancelled: arrows, <kbd>Home</kbd> and <kbd>End</kbd> move no focus and change no section, and a digit or letter is not entered. The key stays free for the browser, assistive technology and the picker around the field, where <kbd>Alt</kbd> + <kbd>Arrow Down</kbd> opens the calendar. A character that <kbd>AltGr</kbd> or <kbd>Option</kbd> composes is still entered.

## Usage

### Via data attributes

Add `data-coreui-date-input` to an empty `div`. The component renders the sections, separators, and a value input, which is submitted with the form once you give it a `name`. Include the `form-control form-date-time` classes in the markup — the component adds them on initialization anyway, but having them from the start keeps the field styled and full-height before the JavaScript runs (no flash of an unstyled element on load).

```html
<div class="form-control form-date-time" data-coreui-date-input data-coreui-format="dd.MM.yyyy" data-coreui-name="date"></div>
```

### Via JavaScript

```javascript
const dateInput = new coreui.DateInput(document.querySelector('#myDateInput'), {
  format: 'dd.MM.yyyy',
  date: new Date(2026, 6, 14)
})
```

### Options

Options can be passed via data attributes or JavaScript. For data attributes, append the option name to `data-coreui-`, as in `data-coreui-format="dd.MM.yyyy"`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaDayLabel` | string | `'Day'` | The `aria-label` of the day section. |
| `ariaHourLabel` | string | `'Hour'` | The `aria-label` of the hour section. |
| `ariaLabel` | string, null | `null` | The `aria-label` of the `role="group"` container when the element carries no `aria-label` of its own. `null` takes the `placeholder`, or without one `'Date input'`, `'Date and time input'` on `type="datetime"` and `'Time input'` on `type="time"`. |
| `ariaMeridiemLabel` | string | `'AM/PM'` | The `aria-label` of the meridiem section. |
| `ariaMinuteLabel` | string | `'Minute'` | The `aria-label` of the minute section. |
| `ariaMonthLabel` | string | `'Month'` | The `aria-label` of the month section. |
| `ariaQuarterLabel` | string | `'Quarter'` | The `aria-label` of the quarter section. |
| `ariaSecondLabel` | string | `'Second'` | The `aria-label` of the second section. |
| `ariaWeekLabel` | string | `'Week'` | The `aria-label` of the week section. |
| `ariaYearLabel` | string | `'Year'` | The `aria-label` of the year section. |
| `autofocus` | boolean | `false` | Focus the first section right after initialization |
| `date` | date, number, string, null | `null` | Initial date |
| `dayPlaceholder` | string, null | `null` | Replaces the `DD` the day section shows while it is empty. |
| `disabled` | boolean | `false` | Disable the component. |
| `disabledDateMessage` | string | `'This date is not available.'` | The message the browser shows for a date among `disabledDates` when it blocks the submit. |
| `disabledDates` | array, date, function, null | `null` | Dates (or a matcher function) that can't be selected. A completed date among them blocks the submit, see [Disabled dates](#disabled-dates). |
| `format` | function, string, null | `null` | Mask layout: `null` derives it from the locale, a string is parsed as format tokens, a function receives the locale and returns the section layout |
| `hourPlaceholder` | string, null | `null` | Replaces the `HH` (`hh` on a 12-hour clock) the hour section shows while it is empty. |
| `inputDateParse` | function, null | `null` | Custom parser used for pasted text, e.g. a date library |
| `invalidDateMessage` | string | `'This date does not exist.'` | The message the browser shows for a completed date that does not exist, such as 31 April, when it blocks the submit, see [Dates that do not exist](#dates-that-do-not-exist). |
| `locale` | string | `'default'` | Locale used to derive the mask layout and month names |
| `maxDate` | date, number, string, null | `null` | Latest selectable date. A completed date after it blocks the submit, see [Validation](#validation). |
| `meridiemPlaceholder` | string, null | `null` | Replaces the `AM` the meridiem section shows while it is empty. |
| `minDate` | date, number, string, null | `null` | Earliest selectable date. A completed date before it blocks the submit, see [Validation](#validation). |
| `minutePlaceholder` | string, null | `null` | Replaces the `mm` the minute section shows while it is empty. |
| `monthNames` | array, null | `null` | Twelve custom month names for text month sections (`MMM`/`MMMM`), overriding the locale-derived, date-context grammatical form |
| `monthPlaceholder` | string, null | `null` | Replaces the `MM` the month section shows while it is empty. |
| `name` | string, null | `null` | Name of the value input the value is submitted under. Without it the field is not submitted with the form. |
| `placeholder` | string, null | `null` | Text an empty field shows instead of its mask until it gets focus. It names the field when nothing else does. |
| `quarterPlaceholder` | string, null | `null` | Replaces the `Q` the quarter section shows while it is empty. |
| `readonly` | boolean | `false` | Make the field focusable but non-editable |
| `referenceYear` | number, null | `null` | The year an empty field works in when its `format` has no year; `null` takes the current year. A field with a value keeps the year of the value, see [Formats without a year](#formats-without-a-year) |
| `required` | boolean | `false` | Required attribute of the value input |
| `secondPlaceholder` | string, null | `null` | Replaces the `ss` the second section shows while it is empty. |
| `seconds` | boolean | `false` | Include a seconds section in the locale-derived layout of `type="datetime"` and `type="time"` |
| `type` | string | `'date'` | Which sections the locale-derived layout carries: `'date'`, `'datetime'` or `'time'`. A `format` names the sections itself and overrides this. |
| `validationState` | string, null | `null` | The validation state the field shows: `'valid'`, `'invalid'` or a state of `$validation-states`. `'invalid'` does not block the submit. It stays until you change it, see [Validation](#validation). |
| `weekPlaceholder` | string, null | `null` | Replaces the `WW` the week section shows while it is empty. |
| `yearPlaceholder` | string, null | `null` | Replaces the `YYYY` the year section shows while it is empty. |

### Methods

| Method | Description |
| --- | --- |
| `clear` | Clear all sections |
| `getDate` | Return the current date, also one the field refuses, or `null` when the field is empty or incomplete, or holds a date that does not exist |
| `reset` | Reset the field to the date it was created with, emitting `dateChange` and the native `input` and `change` of the value field when the value moves. A native form reset does the same. |
| `disable()` | Disables the field. |
| `enable()` | Enables the field. |
| `setDate(date, triggerChange)` | Sets the date. By default it fires no `dateChange` and no native `input` or `change` of the value field, since the code that calls it already knows the value; `errorChange` still reports a date the field refuses. Pass `true` as `triggerChange` when the date comes from the user through another control, such as a calendar of your own: the field then fires the events typing that date would; a given validation state stays, as with any change from code. The focused section stays. Without a call the field keeps what the user typed. |
| `setValidationState(state)` | Gives the field a validation state (`'valid'`, `'invalid'` or a state added to `$validation-states`), or drops it with `null`. The value stays. See [Validation](#validation). |

```javascript
const dateInput = coreui.DateInput.getInstance(document.querySelector('#myDateInput'))
dateInput.clear()
dateInput.getDate()
dateInput.setDate('2026-10-19')
```

### Events

| Event | Description |
| --- | --- |
| `dateChange.coreui.date-input` | Fired when the date changes, once the section being typed is complete or left; `event.date` is a `Date`, or `null` when the field is empty or incomplete or holds a date that does not exist, and `event.error` is `'invalidDate'` for one that does not exist, `'minDate'`, `'maxDate'` or `'disabledDate'` for a date the field refuses, otherwise `null`. While the time is incomplete and the day is outside `minDate`/`maxDate`, `event.date` is `null` and `event.error` is `'minDate'` or `'maxDate'` |
| `errorChange.coreui.date-input` | Fired when the validation state changes; `event.error` is `'incomplete'`, `'invalidDate'` for a date that does not exist, `'minDate'`, `'maxDate'`, `'disabledDate'`, `'order'` on the end field of a [date range input](https://coreui.io/bootstrap/docs/forms/date-range-input/) whose end comes before its start, or `null` when the value is valid or the field is empty |

When one change moves both the value and the validation state, `dateChange` fires first and `errorChange` after it, so a date an `errorChange` listener sets replaces the one just reported.

```javascript
document.addEventListener('dateChange.coreui.date-input', event => {
  // eslint-disable-next-line no-console
  console.log('Date changed:', event.date)
})
```

## Customizing

### CSS variables

The date, time, and date-time inputs share one set of styles under the `form-date-time` name. The field is a [`.form-control`](https://coreui.io/bootstrap/docs/forms/form-control/#css-variables), so its frame comes from the `--cui-control-*` tokens; the ones below style the sections inside it. Both sets sit on the field and can be set on a single element.

```scss
// Redeclaring a --cui-control-* token here would shadow `.form-control`
// on the same element, and with it the validation states.
$form-date-time-tokens: () !default;
$form-date-time-tokens: defaults(
  (
    --cui-form-date-time-placeholder-color: var(--cui-fg-3),
    --cui-form-date-time-section-border-radius: .25rem,
    --cui-form-date-time-section-focus-bg: var(--cui-primary-bg-subtle),
  ),
  $form-date-time-tokens
);
```

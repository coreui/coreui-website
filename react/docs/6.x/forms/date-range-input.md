# React Date Range Input Component

> Create a React start and end date field in one frame. Both ends use the section-based mask of the date input, and the range is validated as a whole.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Example

_Added in 6.0.0._

The React Date Range Input component is two [date input](../date-input/) fields and a separator in one frame, held together by the range it owns: both ends share the mask and the limits, and an end before the start marks the whole field invalid.

Each end follows the standard React controlled/uncontrolled pattern of its own: use `defaultStartDate` / `defaultEndDate` for an uncontrolled field, or pair `startDate` / `endDate` with `onStartDateChange` / `onEndDateChange` for a controlled one. A native reset of the form puts back the date each end started with, and a controlled end only asks for it through its callback.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CDateRangeInput label="Stay" locale="en-US" />
      </CCol>
      <CCol sm={6} lg={5}>
        <CDateRangeInput
          defaultEndDate="2026-07-20"
          defaultStartDate="2026-07-14"
          label="Stay"
          locale="en-US"
        />
      </CCol>
    </CRow>
  )
}
```

## Date and time

Set `type="datetime"` and both ends carry the time. The hour cycle follows the locale, and `seconds` adds a seconds section to each field. The range compares its two ends by instant, so an end earlier in the day than the start on the same date marks the field invalid.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputDateTimeExample = () => {
  return (
    <CRow>
      <CCol lg={7}>
        <CDateRangeInput
          endName="shift-end"
          label="Shift"
          locale="en-US"
          startName="shift-start"
          type="datetime"
        />
      </CCol>
    </CRow>
  )
}
```

## With form field

Wrap the control in [`<CFormField>`](https://coreui.io/react/docs/forms/field/) to lay it out with its label and description, and to get validation feedback in the right place.

```html
import React from 'react'
import { CCol, CFormField, CFormLabel, CFormText, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputFormFieldExample = () => {
  return (
    <CRow>
      <CCol lg={6}>
        <CFormField>
          <CFormLabel id="dateRangeInputStayLabel">Stay</CFormLabel>
          <CDateRangeInput
            aria-labelledby="dateRangeInputStayLabel"
            endName="stayEnd"
            locale="en-US"
            startName="stayStart"
          />
          <CFormText>Check-out has to be on or after check-in.</CFormText>
        </CFormField>
      </CCol>
    </CRow>
  )
}
```

## Formats

Set an explicit mask for both ends with the `format` property. The parser is the [date input's](../date-input/#formats), so dayjs/moment tokens (`DD`, `MM`, `YYYY`) and date-fns/Unicode tokens (`dd`, `MM`, `yyyy`) both work, and any other character becomes a literal separator.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputFormatsExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CDateRangeInput format="dd.MM.yyyy" label="dd.MM.yyyy" locale="en-US" />
      </CCol>
      <CCol sm={6} lg={5}>
        <CDateRangeInput format="YYYY-MM-DD" label="YYYY-MM-DD" locale="en-US" />
      </CCol>
    </CRow>
  )
}
```

A mask that leaves out sections works here too — a month-and-year range reports the first day of each month:

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputPartialMasksExample = () => {
  return (
    <CRow>
      <CCol lg={5}>
        <CDateRangeInput format="MM.yyyy" label="Reporting period" locale="en-US" />
      </CCol>
    </CRow>
  )
}
```

A mask without a year works in the year of its date. An empty end takes the year of the other end, then `referenceYear`, then the current year, so a range typed across New Year, such as 12/28 to 01/03, is out of order; use a format with a year there. 29 February needs a leap year, see [Formats without a year](../date-input/#formats-without-a-year).

For picking a whole range on a calendar, use the [date range picker](../date-range-picker/).

## Month names

Use the `MMM` or `MMMM` tokens for text month sections in both ends; typing letters matches a month by prefix. Pass all twelve names through the `monthNames` property to override the locale-derived, date-context grammatical form.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

const POLISH_MONTHS = [
  'styczeń',
  'luty',
  'marzec',
  'kwiecień',
  'maj',
  'czerwiec',
  'lipiec',
  'sierpień',
  'wrzesień',
  'październik',
  'listopad',
  'grudzień',
]

export const DateRangeInputMonthNamesExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CDateRangeInput format="DD MMMM YYYY" label="DD MMMM YYYY" locale="en-US" />
      </CCol>
      <CCol sm={6} lg={5}>
        <CDateRangeInput
          format="DD MMMM YYYY"
          label="Standalone Polish month names"
          locale="pl-PL"
          monthNames={POLISH_MONTHS}
        />
      </CCol>
    </CRow>
  )
}
```

## Locale

Without an explicit format, both masks follow the locale set via the `locale` property.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputLocalesExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CDateRangeInput label="en-US" locale="en-US" />
      </CCol>
      <CCol sm={6} lg={5}>
        <CDateRangeInput label="ja-JP" locale="ja-JP" />
      </CCol>
    </CRow>
  )
}
```

## Min and max dates

`minDate` and `maxDate` constrain both ends. A completed date outside the range gets the `.is-invalid` class on its own field at once and blocks the submit, whether the range is required or not, with the browser's message for the limit. The date stays the value of that end, and its change callback receives the limit as its third argument. When your page changes the limits, the ends it holds stay and only their fields turn invalid.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputMinMaxExample = () => {
  return (
    <CRow>
      <CCol lg={5}>
        <CDateRangeInput
          format="dd.MM.yyyy"
          label="Dates in July 2026"
          locale="en-US"
          maxDate={new Date(2026, 6, 31)}
          minDate={new Date(2026, 6, 1)}
        />
      </CCol>
    </CRow>
  )
}
```

## Disabled dates

Beyond a simple range, the `disabledDates` property excludes specific dates from both ends — single `Date`s, `[start, end]` ranges, or a matcher function. As in the [date input](../date-input/#disabled-dates), a completed date that hits a disabled entry gets `.is-invalid` and blocks the submit, and stays the value of that end, with `'disabledDate'` as the third argument of its change callback. The browser shows `disabledDateMessage` (`'This date is not available.'`) in its bubble; give your own hint next to the range as well and link it with `aria-describedby`.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputDisabledDatesExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CDateRangeInput
          defaultStartDate={new Date(2026, 6, 10)}
          disabledDates={[[new Date(2026, 6, 4), new Date(2026, 6, 7)], new Date(2026, 6, 16)]}
          format="dd.MM.yyyy"
          label="Stay"
          maxDate={new Date(2026, 6, 31)}
          minDate={new Date(2026, 6, 1)}
        />
      </CCol>
      <CCol sm={6} lg={5}>
        <CDateRangeInput
          disabledDates={(date: Date) => date.getDay() === 0 || date.getDay() === 6}
          format="dd.MM.yyyy"
          label="Business days"
        />
      </CCol>
    </CRow>
  )
}
```

## Custom formats

The built-in token parser covers dayjs, moment, date-fns, and luxon format strings, so you can reuse the format string from the date library you already work with — the library itself isn't required to render or edit the masks. Pair it with `inputDateParse` when you want that library to also parse text pasted into either end, here with `date-fns`:

```html
import React from 'react'
import { parse } from 'date-fns'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputCustomFormatsExample = () => {
  return (
    <CRow>
      <CCol lg={6}>
        <CDateRangeInput
          defaultEndDate={new Date(2026, 6, 20)}
          defaultStartDate={new Date(2026, 6, 14)}
          format="MMMM DD, YYYY"
          inputDateParse={(value) => parse(value, 'MMMM dd, yyyy', new Date())}
          label="date-fns format"
          locale="en-US"
        />
      </CCol>
    </CRow>
  )
}
```

## Validation

The frame shows the state of the range and each field shows its own, the way [`<CForm>`](../validation/) does for a native field. Each end keeps its value in a `<textarea>` laid invisibly over its field, which takes part in native constraint validation: a `required` end that is empty or incomplete blocks the submit, and the browser, or `<CForm>`, puts focus on its first empty section. Each end also has a hidden, unnamed control before its value field, which blocks the submit while the end holds a date the limits reject or lies before the start, see [Blocking the submit](#blocking-the-submit).

```html
import React, { useState } from 'react'
import { CButton, CCol, CDateRangeInput, CForm } from '@coreui/react-pro'

export const DateRangeInputValidationExample = () => {
  const [stayState, setStayState] = useState<string | undefined>('invalid')

  return (
    <CForm className="row g-4" noValidate validate>
      <CCol sm={6} lg={5}>
        <CDateRangeInput
          defaultEndDate={new Date(2026, 6, 14)}
          defaultStartDate={new Date(2026, 6, 20)}
          endName="check-out"
          feedbackInvalid="Check-out has to be on or after check-in."
          format="dd.MM.yyyy"
          label="Out of order"
          locale="en-US"
          startName="check-in"
        />
      </CCol>
      <CCol sm={6} lg={5}>
        <CDateRangeInput
          defaultEndDate={new Date(2026, 6, 20)}
          defaultStartDate={new Date(2026, 6, 14)}
          endName="to"
          feedback="Those dates are already booked."
          format="dd.MM.yyyy"
          label="Stay"
          locale="en-US"
          onEndDateChange={() => setStayState(undefined)}
          onStartDateChange={() => setStayState(undefined)}
          startName="from"
          validationState={stayState}
        />
      </CCol>
      <CCol xs={12}>
        <CButton theme="primary" type="submit">
          Submit
        </CButton>
      </CCol>
    </CForm>
  )
}
```

The state comes from these places, in this order:

- The order: an end before the start is a state of the range, not of either date, and only dates the limits accept take part in it, so it lands on the frame and both fields stay editable. The frame shows `.is-invalid` at once, in any form, as it always did, and the order now also blocks the submit; a disabled or read-only range neither shows nor blocks it. Every section of both fields carries `aria-invalid="true"` until the order is fixed, and neither field is drawn valid meanwhile, whatever else is set. While an end holds a date its limits reject or one that does not exist, the field of that end carries the one error to correct; once that error goes, the order counts again. `onError` reports the order for the end field as `'order'`.
- The limits: a completed date outside `minDate`/`maxDate`/`disabledDates` makes its own field invalid at once, which the frame picks up. The date stays the value of that end, so its value field holds it and a submit the browser does not validate sends it; check the dates on the server as well. A date before year 1 counts as before `minDate` even without that prop; when the field loses the focus, its year becomes 1. An end with a date that does not exist, such as 04/31/2026, is invalid the same way, but it has no date and its value field is empty, see [Dates that do not exist](https://coreui.io/react/docs/forms/date-input/#dates-that-do-not-exist).
- `validationState`: `'valid'`, `'invalid'` or a state you added to `$validation-states`, a verdict on the whole range that lands on the frame and on both ends.
- A validation that reports a field (a submit, `checkValidity()` or `reportValidity()`, which `<CForm>` calls as well) where the [date input](../date-input/#validation) shows it, and in a form with the `validate` property of `<CForm>` the `:user-invalid` state of each value field, with `validate="valid"` also its `:user-valid` state, as for the [date input](../date-input/#validation).

A state you give stays until you change it: the user's changes of either end, a native form reset and a change your code makes through `startDate` or `endDate` keep it. To clear it from both ends and the frame when the user changes either end, set it to `undefined` in `onStartDateChange` and `onEndDateChange`, as the second range above does. A given state does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the value field of an end, `form.elements[startName]` or `form.elements[endName]`, as [form components](https://coreui.io/react/docs/forms/validation/#form-components) shows. A native form reset returns both ends to the dates they started with and reports the ends it changes through `onStartDateChange` and `onEndDateChange`, so a state you clear there goes with the reset as well; a `reset` listener that calls `preventDefault()` cancels the whole reset. An end your page controls keeps the value it gives it.

While an end is invalid, an `.invalid-feedback` or `.invalid-tooltip` you render after the range describes each of its sections.

### Blocking the submit

A `required` end that is empty or incomplete blocks the submit by itself. An end holding a date the limits reject blocks it whether it is required or not, and so does an end before the start: the browser's message for it names the start date, and the focus goes to its first section. An optional end that is empty or incomplete does not block, unless it has a time and its day is complete and outside `minDate`/`maxDate`; either way it submits no date. In a form with `noValidate` the browser blocks none of these, so to ask for both dates without `required`, or to check the range there, check the dates before you send them. `onStartDateChange` and `onEndDateChange` report `null` only for an end that is empty or incomplete or holds a date that does not exist, and pass a date the limits reject, so ask the form for the rest: `checkValidity()` is `false` while an end holds a rejected date or comes before the start, also after your page changes the limits:

```tsx
const [start, setStart] = useState<Date | null>(null)
const [end, setEnd] = useState<Date | null>(null)

return (
  <CForm
    onSubmit={(event) => {
      if (!start || !end || !event.currentTarget.checkValidity()) {
        event.preventDefault()
      }
    }}
  >
    <CDateRangeInput onEndDateChange={setEnd} onStartDateChange={setStart} />
    <CButton type="submit">Book</CButton>
  </CForm>
)
```

## Placeholder

Set `placeholder` to a pair of texts, one for each end. Each stands in for the mask of its field until that field gets focus; from then on the mask is there to type into, and it stays once any section has a value. With placeholders the two fields share the frame equally, so a text longer than the mask fits.

```html
import React from 'react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputPlaceholderExample = () => (
  <CDateRangeInput label="Stay" locale="en-US" placeholder={['Check-in', 'Check-out']} />
)
```

Keep a visible label next to the range: a text is gone as soon as the user enters its field, so it cannot replace the label or carry anything the user needs while typing. A field with neither a floating label nor an `ariaStartLabel` or `ariaEndLabel` of its own takes its accessible name from its placeholder, so give the two ends different texts. Under [floating labels](#floating-labels) the texts show only when the labels are [always floating](https://coreui.io/react/docs/forms/floating-labels/#always-floating), because a resting label takes their place.

## Floating labels

Each end can carry its own [floating label](https://coreui.io/react/docs/forms/floating-labels/) through `startFloatingLabel` and `endFloatingLabel`; the text is also that end's accessible name.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputFloatingLabelsExample = () => {
  return (
    <CRow>
      <CCol lg={6}>
        <CDateRangeInput
          endFloatingLabel="Check-out"
          locale="en-US"
          startFloatingLabel="Check-in"
        />
      </CCol>
    </CRow>
  )
}
```

Set `floatingLabelAlways` to keep both labels [always floating](https://coreui.io/react/docs/forms/floating-labels/#always-floating) with the masks, or the [placeholders](#placeholder), showing.

## Separator

The `separator` property takes a node, so the arrow between the two ends can be a word, an icon of your own, or anything else you render. It is hidden from assistive technology either way. Left out, the default arrow renders and flips for right-to-left.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputSeparatorExample = () => {
  return (
    <CRow>
      <CCol lg={6}>
        <CDateRangeInput label="Stay" locale="en-US" separator={<span className="fg-2">to</span>} />
      </CCol>
    </CRow>
  )
}
```

## Sizing

The frame is a `.form-control-group`, so the standard sizing works — set the `size` property to `lg` or `sm` and both ends follow.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputSizingExample = () => {
  return (
    <CRow>
      <CCol className="mb-4" lg={6}>
        <CDateRangeInput label="Large" locale="en-US" size="lg" />
      </CCol>
      <CCol lg={6}>
        <CDateRangeInput label="Small" locale="en-US" size="sm" />
      </CCol>
    </CRow>
  )
}
```

## Disabled and readonly

Set the `disabled` property to disable both ends, or `readOnly` to make them focusable but non-editable.

Inside a disabled [`<CFieldset>`](https://coreui.io/react/docs/forms/fieldset/) the two fields are disabled with it and follow it when it is enabled or disabled later; a field in its `legend` stays enabled. Inside a plain `<fieldset disabled>` the browser disables the value fields, and each field reads the fieldset when it takes the focus: it keeps its place in the tab order, announces itself as disabled and refuses typing. Use `<CFieldset>` to have it disabled from the first render.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CDateRangeInput } from '@coreui/react-pro'

export const DateRangeInputDisabledReadonlyExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CDateRangeInput
          defaultEndDate={new Date(2026, 6, 20)}
          defaultStartDate={new Date(2026, 6, 14)}
          disabled
          format="dd.MM.yyyy"
          label="Disabled"
          locale="en-US"
        />
      </CCol>
      <CCol sm={6} lg={5}>
        <CDateRangeInput
          defaultEndDate={new Date(2026, 6, 20)}
          defaultStartDate={new Date(2026, 6, 14)}
          format="dd.MM.yyyy"
          label="Readonly"
          locale="en-US"
          readOnly
        />
      </CCol>
    </CRow>
  )
}
```

## Accessibility

Each end is a [date input](../date-input/#accessibility) with the spinbutton pattern per section, so the range is two labelled groups rather than one opaque control:

- **Role attributes**: each end has `role="group"`, every section is a `role="spinbutton"` with its value attributes.
- **Names**: `label` names the pair, because the frame around both ends is a `role="group"` pointing at it; the start and end are named separately — the floating label text when one is set, then `ariaStartLabel` and `ariaEndLabel`, then the `placeholder` of that end, then "Start date" and "End date". Each end is described by an `aria-describedby` you pass, then by `text` and the feedback that matches the state of the range. While only the other end is invalid, an end that is fine is not described by the error.
- **Label click**: clicking the label that names the pair moves focus to the first empty section of the start date, as clicking the label of an input focuses it.
- **Separator**: hidden from assistive technology, whatever you render into it.
- **Roving tabindex**: each end is a single tab stop; <kbd>Tab</kbd> moves from the start to the end.

### Keyboard support

| Key | Action |
| --- | --- |
| <kbd>0</kbd>–<kbd>9</kbd> | Type into the focused section; the caret advances when the section is complete |
| <kbd>A</kbd>–<kbd>Z</kbd> | In text month sections, match a month name by prefix |
| <kbd>Arrow Up</kbd> / <kbd>Arrow Down</kbd> | Increment / decrement the focused section |
| <kbd>Arrow Right</kbd> / <kbd>Arrow Left</kbd> | Move focus to the next / previous section, crossing the separator from the last section of the start date into the end date and back; in a right-to-left layout the two keys swap |
| <kbd>Home</kbd> / <kbd>End</kbd> | Move focus to the first / last section of the focused end |
| <kbd>Backspace</kbd> | Clear the focused section; move to the previous section when already empty |
| <kbd>Delete</kbd> | Clear the focused section |
| <kbd>Tab</kbd> | Move from the start date to the end date |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> / <kbd>Cmd</kbd> + <kbd>A</kbd> | Select the whole value of the focused end |
| <kbd>Ctrl</kbd> + <kbd>V</kbd> / <kbd>Cmd</kbd> + <kbd>V</kbd> | Paste a date into the focused end |

Apart from the shortcuts in the table, a key pressed with <kbd>Alt</kbd>, <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> changes nothing in the field and is not cancelled: arrows, <kbd>Home</kbd> and <kbd>End</kbd> move no focus and change no section, and a digit or letter is not entered. The key stays free for the browser, assistive technology and the picker around the field, where <kbd>Alt</kbd> + <kbd>Arrow Down</kbd> opens the calendar. A character that <kbd>AltGr</kbd> or <kbd>Option</kbd> composes is still entered.

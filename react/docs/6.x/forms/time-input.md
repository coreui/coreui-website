# React Time Input Component

> Create React time fields with a section-based input mask. Users type the hour, minutes, and seconds in separate sections with automatic navigation and validation — like the native time input, but with full control over the format.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Example

_Added in 5.27.0._

The React Time Input component renders a masked time field. The mask is split into hour, minute, and — depending on the locale — AM/PM sections. Click or focus a section and type, use arrow keys to adjust values, and the caret moves to the next section automatically.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CTimeInput label="Meeting time" locale="en-US" />
      </CCol>
      <CCol sm={6} lg={5}>
        <CTimeInput label="Meeting time" locale="en-US" defaultTime="14:30" />
      </CCol>
    </CRow>
  )
}
```

## With form field

Wrap the control in [`<CFormField>`](https://coreui.io/react/docs/forms/field/) to lay it out with its label and description, and to get validation feedback in the right place.

```html
import React from 'react'
import { CFormField, CFormText } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputFormFieldExample = () => {
  return (
    <CFormField>
      <span className="form-label">Meeting time</span>
      <CTimeInput locale="en-US" name="meetingTime" />
      <CFormText>Local time, in your own time zone.</CFormText>
    </CFormField>
  )
}
```

## Formats

Set an explicit format with the `format` property: `HH`/`H` for the 23-hour cycle, `hh`/`h` for the 12-hour cycle, `mm` for minutes, `ss` for seconds, and `A`/`a` for the day period. Type `a` or `p` in the AM/PM section to switch it, or use the arrow keys.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputFormatsExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-lg-0" lg={4}>
        <CTimeInput format="HH:mm" label="HH:mm" />
      </CCol>
      <CCol className="mb-4 mb-lg-0" lg={4}>
        <CTimeInput format="HH:mm:ss" label="HH:mm:ss" />
      </CCol>
      <CCol lg={4}>
        <CTimeInput format="hh:mm A" label="hh:mm A" locale="en-US" />
      </CCol>
    </CRow>
  )
}
```

## Locale

Without an explicit format, the hour cycle and layout follow the locale set via the `locale` property — `en-US` gets a 12-hour clock with an AM/PM section, `pl-PL` or `de-DE` a 24-hour one.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputLocalesExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-lg-0" lg={4}>
        <CTimeInput label="en-US" locale="en-US" />
      </CCol>
      <CCol className="mb-4 mb-lg-0" lg={4}>
        <CTimeInput label="pl-PL" locale="pl-PL" />
      </CCol>
      <CCol lg={4}>
        <CTimeInput label="de-DE" locale="de-DE" />
      </CCol>
    </CRow>
  )
}
```

## Seconds

Without an explicit format, enable the seconds section with the `seconds` property.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputSecondsExample = () => {
  return (
    <CRow>
      <CCol lg={5}>
        <CTimeInput label="Time with seconds" seconds />
      </CCol>
    </CRow>
  )
}
```

## Min and max times

Constrain the selectable range with `minDate` and `maxDate` — time strings work here too. A completed time outside the range blocks the submit, whether the field is required or not, with the browser's own message, which names the limit, as for a native `<input type="time">` with `min` and `max`. The field gets the `.is-invalid` class at once and keeps the time as its value: `onTimeChange` receives it with the limit as its third argument, and the value field holds it, as a native time input keeps a value past `max`. When your page changes the limits, the value it holds stays and only the field turns invalid.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputMinMaxExample = () => {
  return (
    <CRow>
      <CCol lg={5}>
        <CTimeInput
          format="HH:mm"
          label="Business hours (09:00–17:00)"
          maxDate="17:00"
          minDate="09:00"
          defaultTime="09:30"
        />
      </CCol>
    </CRow>
  )
}
```

## Disabled times

Exclude specific times with the `disabledDates` property: single `Date`s, `[start, end]` ranges, or a matcher function. Only the time of day of a `Date` counts, so its day can be any, and it is compared to the smallest unit the field shows. A range holds both its ends, and one that starts later than it ends, such as 22:00 to 06:00, goes past midnight. A completed time among them gets the `.is-invalid` class, blocks the submit and stays the value, with `'disabledDate'` as the third argument of `onTimeChange`. The browser shows `disabledDateMessage` in its bubble; its default speaks of a date, so give the field a message of its own. Give a hint with the `text` property as well, such as the hours you are closed: a screen reader reads it with the field, not the bubble.

In the first example 12:00–13:00 and 15:30 can't be entered, and in the second any time before noon, try typing one of them:

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputDisabledTimesExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CTimeInput
          defaultTime="11:30"
          disabledDateMessage="This time is not available."
          disabledDates={[
            [new Date(1970, 0, 1, 12, 0), new Date(1970, 0, 1, 13, 0)],
            new Date(1970, 0, 1, 15, 30),
          ]}
          format="HH:mm"
          label="Pickup time"
          text="Closed from 12:00 to 13:00 and at 15:30."
        />
      </CCol>
      <CCol sm={6} lg={5}>
        <CTimeInput
          disabledDateMessage="Choose a time from noon on."
          disabledDates={(date: Date) => date.getHours() < 12}
          format="HH:mm"
          label="Afternoon appointment"
          text="From 12:00 on."
        />
      </CCol>
    </CRow>
  )
}
```

## Validation

The field takes its validation state [the same way as the date input](../date-input/#validation): a completed time outside `minDate`/`maxDate` makes it invalid whatever else is set and blocks the submit through a hidden, unnamed control before the value field, shown at once in any form, as it always was, and without blocking on a disabled or read-only field, then `validationState`, then a validation that reported the field where the date input shows it, and in a form with the `validate` property of `<CForm>` the `:user-invalid` state of its value field, with `validate="valid"` also its `:user-valid` state. A given state stays until you change it: the user's changes of the time, a native form reset and a change your code makes through `time` keep it. Every change of the time the user makes calls `onTimeChange`; to clear the state then, set it to `undefined` there. A given state does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the value field, `form.elements[name]`, as [form components](https://coreui.io/react/docs/forms/validation/#form-components) shows. The `feedbackValid`/`feedbackInvalid` texts render like for any other form control, and while the field is invalid the error, its own or one you render after the field, describes every section.

```html
import React, { useState } from 'react'
import { CButton, CCol, CForm, CTimeInput } from '@coreui/react-pro'

export const TimeInputValidationExample = () => {
  const [roomState, setRoomState] = useState<string | undefined>('invalid')

  return (
    <CForm className="row g-4" noValidate validate>
      <CCol sm={6} lg={5}>
        <CTimeInput
          feedbackInvalid="Please provide a meeting time."
          format="HH:mm"
          label="Meeting time (required)"
          name="meeting"
          required
        />
      </CCol>
      <CCol sm={6} lg={5}>
        <CTimeInput
          defaultTime="12:30"
          feedback="The room is taken at this time."
          format="HH:mm"
          label="Room booking"
          name="room"
          onTimeChange={() => setRoomState(undefined)}
          validationState={roomState}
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

## Placeholder

Set `placeholder` to show a text of your own in an empty field. It stands in for the mask until the field gets focus; from then on the mask is there to type into, and it stays once any section has a value. A field cleared and left shows the text again.

```html
import React from 'react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputPlaceholderExample = () => (
  <CTimeInput label="Meeting time" locale="en-US" placeholder="Select time" />
)
```

Keep a visible label next to it: the text is gone as soon as the user enters the field, so it cannot replace the label or carry anything the user needs while typing. A field nothing else names takes its accessible name from the placeholder. Under a [floating label](#floating-labels) the text shows only when the label is [always floating](https://coreui.io/react/docs/forms/floating-labels/#always-floating), because a resting label takes its place.

## Floating labels

Use the `floatingLabel` property. When the field is empty and not focused, the mask placeholders are hidden so the label can rest inside the field; focusing the field floats the label and reveals the mask.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputFloatingLabelsExample = () => {
  return (
    <CRow>
      <CCol lg={5}>
        <CTimeInput floatingLabel="Meeting time" format="HH:mm" id="floatingTimeInput" />
      </CCol>
    </CRow>
  )
}
```

Set `floatingLabelAlways` to keep the label [always floating](https://coreui.io/react/docs/forms/floating-labels/#always-floating) with the mask, or the [placeholder](#placeholder), showing.

## Sizing

The field renders as a `.form-control`, so the standard sizing works — set the `size` property to `lg` or `sm`.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputSizingExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-lg-0" lg={4}>
        <CTimeInput format="HH:mm" label="Large" size="lg" />
      </CCol>
      <CCol className="mb-4 mb-lg-0" lg={4}>
        <CTimeInput format="HH:mm" label="Default" />
      </CCol>
      <CCol lg={4}>
        <CTimeInput format="HH:mm" label="Small" size="sm" />
      </CCol>
    </CRow>
  )
}
```

## Disabled and readonly

Set the `disabled` property to disable the field, or `readOnly` to make it focusable but non-editable.

Inside a disabled [`<CFieldset>`](https://coreui.io/react/docs/forms/fieldset/) the field is disabled with it and follows it when it is enabled or disabled later; a field in its `legend` stays enabled. Inside a plain `<fieldset disabled>` the browser disables the value field, and the field reads the fieldset when it takes the focus: it keeps its place in the tab order, announces itself as disabled and refuses typing. Use `<CFieldset>` to have it disabled from the first render.

```html
import React from 'react'
import { CCol, CRow } from '@coreui/react'
import { CTimeInput } from '@coreui/react-pro'

export const TimeInputDisabledReadonlyExample = () => {
  return (
    <CRow>
      <CCol className="mb-4 mb-sm-0" sm={6} lg={5}>
        <CTimeInput disabled format="HH:mm" label="Disabled" defaultTime="14:30" />
      </CCol>
      <CCol sm={6} lg={5}>
        <CTimeInput format="HH:mm" label="Readonly" readOnly defaultTime="14:30" />
      </CCol>
    </CRow>
  )
}
```

## Value semantics

The component reports a `Date` object anchored to `1970-01-01` — the same convention as the CoreUI time picker — so only the time part is meaningful. `minDate`/`maxDate` therefore constrain the time of day. A native reset of the form puts back the time the field started with and calls `onTimeChange` when that changes it; with `time` set it only asks for the first `time` through `onTimeChange`.

## Accessibility

The time input shares the [accessibility model of the date input](../date-input/#accessibility): `role="group"` on the container, named by `label`, a `role="spinbutton"` with full ARIA value attributes per section, a single tab stop with roving focus, and `inputmode` hints for mobile keyboards. Clicking the label that names the field moves focus to the first empty section. The AM/PM section announces its localized name via `aria-valuetext` and can be toggled with the <kbd>A</kbd>/<kbd>P</kbd> letters or arrow keys.

The [keyboard support table](../date-input/#keyboard-support) applies unchanged, including <kbd>Ctrl</kbd> + <kbd>A</kbd> (select all), <kbd>Ctrl</kbd> + <kbd>C</kbd> (copy), and paste.

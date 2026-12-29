# React Form Validation

> Provide valuable, actionable feedback to your users with HTML5 form validation, via browser default behaviors or custom styles and JavaScript.

## Example

For custom CoreUI form validation messages, add the `validate` and `noValidate` properties to your `<CForm>`. The `validate` property renders the `data-coreui-validate` attribute, which opts in to the `:user-invalid` styling — validation styles appear only after the user interacts with a control or attempts to submit, so required fields don't show up as invalid on page load. Pass `validate="valid"` to also show success styling for valid fields. `noValidate` disables the browser default feedback tooltips and hands their job to `<CForm>`. Try to submit the form below.

When the form is submitted with an invalid control, `<CForm>` stops the submit, so `onSubmit` runs only for a submit that goes through, as with the browser's own validation. It marks every invalid control with `.is-invalid` and `aria-invalid="true"`, and adds the message the stylesheet shows for it to its `aria-describedby` while it stays invalid, so a screen reader reads the error with the field. Then it moves focus to the first invalid control, as the browser does. Under `validate="valid"` the valid controls get `.is-valid`. The state follows the corrections the user makes, also in a control the `form` attribute ties to the form from outside it, until the form is reset. A message placed where the stylesheet does not show it for the control can be named in `data-coreui-invalid-feedback` on the control. A [`CAutocomplete`](https://coreui.io/react/docs/forms/autocomplete/#validation), a [`CMultiSelect`](https://coreui.io/react/docs/forms/multi-select/#validation), a [`CChipInput`](https://coreui.io/react/docs/forms/chip-input/#validation), a [`CCombobox`](https://coreui.io/react/docs/forms/combobox/#validation), a [`COneTimePassword`](https://coreui.io/react/docs/forms/one-time-password-input/#validation), the [date and time fields](https://coreui.io/react/docs/forms/date-input/#validation) and the [date](https://coreui.io/react/docs/forms/date-picker/#validation), [time](https://coreui.io/react/docs/forms/time-picker/#validation) and [range](https://coreui.io/react/docs/forms/date-range-picker/#validation) pickers show the state on their frame and on the control that takes the focus, and `<CForm>` leaves the field that carries their value to them. So does a [`CRangeSlider`](https://coreui.io/react/docs/forms/range-slider/#validation), with its handles, and a [`CRating`](https://coreui.io/react/docs/forms/rating/#validation), with its radios.

Custom feedback styles apply custom colors, borders and focus styles to communicate feedback.

```html
import React from 'react'
import {
  CCheckbox,
  CCol,
  CButton,
  CForm,
  CFormFeedback,
  CFormField,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
} from '@coreui/react'

export const ValidationExample = () => {
  return (
    <CForm className="row g-4" noValidate validate="valid">
      <CCol md={4}>
        <CFormInput
          type="text"
          defaultValue="Mark"
          feedbackValid="Looks good!"
          id="validationCustom01"
          label="First name"
          required
        />
      </CCol>
      <CCol md={4}>
        <CFormInput
          type="text"
          defaultValue="Otto"
          feedbackValid="Looks good!"
          id="validationCustom02"
          label="Last name"
          required
        />
      </CCol>
      <CCol md={4}>
        <CFormLabel htmlFor="validationCustomUsername">Username</CFormLabel>
        <CFormField>
          <CInputGroup>
            <CInputGroupText id="inputGroupPrepend">@</CInputGroupText>
            <CFormInput
              type="text"
              aria-describedby="inputGroupPrepend"
              id="validationCustomUsername"
              required
            />
          </CInputGroup>
          <CFormFeedback validationState="invalid">Please choose a username.</CFormFeedback>
        </CFormField>
      </CCol>
      <CCol md={6}>
        <CFormInput
          type="text"
          feedbackInvalid="Please provide a valid city."
          id="validationCustom03"
          label="City"
          required
        />
      </CCol>
      <CCol md={3}>
        <CFormSelect
          feedbackInvalid="Please select a valid state."
          id="validationCustom04"
          label="State"
          required
        >
          <option disabled>Choose...</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md={3}>
        <CFormInput
          type="text"
          feedbackInvalid="Please provide a valid zip."
          id="validationCustom05"
          label="Zip"
          required
        />
      </CCol>
      <CCol xs={12}>
        <CFormField>
          <CCheckbox id="invalidCheck" label="Agree to terms and conditions" required />
          <CFormFeedback validationState="invalid">You must agree before submitting.</CFormFeedback>
        </CFormField>
      </CCol>
      <CCol xs={12}>
        <CButton theme="primary" type="submit">
          Submit form
        </CButton>
      </CCol>
    </CForm>
  )
}
```

### Handling the result yourself

`onValidate` is called first, with `isValid` telling whether every control passed. A validity it sets with `setCustomValidity()`, for example when two passwords differ, counts for the rest of the validation. A handler that moves focus to an element already on the page keeps it there; `<CForm>` still marks the controls and stops an invalid submit. A handler that calls `preventDefault()` takes the whole result over: `<CForm>` then neither stops the submit, nor marks the controls, nor moves focus, and `onSubmit` runs, so stop an invalid submit there yourself. Keep `event.isValid` for that rather than calling `checkValidity()`: the call reports every invalid control again, and the components that follow those reports, such as `CMultiSelect` or the date fields, then show their error. Do that for an error summary that renders only after `onValidate`, and move focus to it once it is rendered. A submit from a button with `formNoValidate` is not validated.

```jsx
const isValid = useRef(true)

<CForm
  validate
  noValidate
  onValidate={(event) => {
    event.preventDefault()
    isValid.current = event.isValid
    showErrorSummary(event.form, event.isValid)
  }}
  onSubmit={(event) => {
    if (!isValid.current) {
      event.preventDefault()
    }
  }}
>
  {/* controls */}
</CForm>
```

## Browser defaults

Not interested in custom validation feedback messages or writing JavaScript to change form behaviors? All good, you can use the browser defaults. Try submitting the form below. Depending on your browser and OS, you'll see a slightly different style of feedback.

While these feedback styles cannot be styled with CSS, you can still customize the feedback text through JavaScript. The form components behave like the native fields next to them there: after a blocked submit they get the browser's message and the focus, without a state class, `aria-invalid` or a linked message, which come with `<CForm validate>`.

```html
import React from 'react'
import {
  CCheckbox,
  CCol,
  CButton,
  CForm,
  CFormField,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
} from '@coreui/react'

export const ValidationBrowserDefaultsExample = () => {
  return (
    <CForm className="row g-4">
      <CCol md={4}>
        <CFormInput
          type="text"
          id="validationDefault01"
          label="First name"
          defaultValue="Mark"
          required
        />
      </CCol>
      <CCol md={4}>
        <CFormInput
          type="text"
          id="validationDefault02"
          label="Last name"
          defaultValue="Otto"
          required
        />
      </CCol>
      <CCol md={4}>
        <CFormLabel htmlFor="validationDefaultUsername">Username</CFormLabel>
        <CInputGroup>
          <CInputGroupText id="inputGroupPrepend02">@</CInputGroupText>
          <CFormInput
            type="text"
            id="validationDefaultUsername"
            defaultValue=""
            aria-describedby="inputGroupPrepend02"
            required
          />
        </CInputGroup>
      </CCol>
      <CCol md={6}>
        <CFormInput type="text" id="validationDefault03" label="City" required />
      </CCol>
      <CCol md={3}>
        <CFormSelect id="validationDefault04" label="State">
          <option disabled>Choose...</option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md={3}>
        <CFormInput type="text" id="validationDefault05" label="Zip" required />
      </CCol>
      <CCol xs={12}>
        <CFormField>
          <CCheckbox id="invalidCheck2" label="Agree to terms and conditions" required />
        </CFormField>
      </CCol>
      <CCol xs={12}>
        <CButton theme="primary" type="submit">
          Submit form
        </CButton>
      </CCol>
    </CForm>
  )
}
```

## Custom validation

In case you require custom or server-side validation, set the state yourself with the `validationState` property: `"valid"` or `"invalid"` renders the matching `is-*` class, and `"invalid"` also sets `aria-invalid` on the control. Any custom state you add to the `$validation-states` Sass map — `"warning"`, say — is accepted the same way. A given state only shows: the state class, `aria-invalid` and the linked message, which a screen reader reads when the user reaches the field. It does not stop the submit. To stop the submit on your own verdict, call `setCustomValidity()` on the control, as [form components](#form-components) describes. A state you give stays until you change it: the user's changes of the value and a native form reset keep it. To clear it when the user changes the value, set it to `undefined` in the control's `onChange`, as the example below does, and the browser's own validation shows again. A native form reset restores the value of these controls without calling `onChange`, so a state you gave stays through a reset until you clear it, for example in the form's `onReset`. Only the radio the user checks calls `onChange`, so keep a radio group's state in one place, give it to every radio in it and clear it from the `onChange` of each. The fields that build their own markup, such as [`CAutocomplete`](https://coreui.io/react/docs/forms/autocomplete/#validation), [`CMultiSelect`](https://coreui.io/react/docs/forms/multi-select/#validation), [`CChipInput`](https://coreui.io/react/docs/forms/chip-input/#validation), [`CCombobox`](https://coreui.io/react/docs/forms/combobox/#validation), [`COneTimePassword`](https://coreui.io/react/docs/forms/one-time-password-input/#validation), the date and time fields and the pickers, work the same way and describe the details on their pages.

Pair it with the `feedback` property: the message is rendered only while a state is set, styled after that state, and added to the control's `aria-describedby` after any `id` you pass there. A date or time field that shows an error of its own, such as a date outside `minDate` and `maxDate`, leaves that message out until the entry is corrected, so a given `'valid'` never describes a rejected date. `feedbackValid` and `feedbackInvalid` belong to the client-side mode above, where the browser decides the state and the stylesheet reveals the matching message. The control watches the same `:user-invalid` and `:user-valid` states the stylesheet reveals the messages by, so it is described by `feedbackInvalid` while the invalid message shows and by `feedbackValid` while the valid one does. A field the form reports invalid through `checkValidity()` or `reportValidity()` counts as reported until the form is reset, even before the user touches it: whenever its value is invalid it gets `aria-invalid` and is described by `feedbackInvalid`, just as after the user has edited it. This holds in a `<CForm validate>` or another form with `data-coreui-validate`, and for a field outside a form. In any other form a blocked submit gives the field only what the browser gives it, its message and the focus, without `aria-invalid` or a linked message. Call `checkValidity()` in a validating form only when the page shows the errors. The date and time fields and the pickers follow their own verdict the same way; the browser judges them by whether a `required` one holds a date they accept. A `validationState` you set takes precedence over the state the browser or the field reports.

```html
import React, { useState } from 'react'
import {
  CCheckbox,
  CCol,
  CButton,
  CForm,
  CFormFeedback,
  CFormField,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
} from '@coreui/react'

export const ValidationCustomExample = () => {
  const [states, setStates] = useState<Record<string, string | undefined>>({
    city: 'invalid',
    email: 'valid',
    repeatEmail: 'valid',
    state: 'invalid',
    terms: 'invalid',
    username: 'invalid',
    zip: 'invalid',
  })
  const clear = (field: string) => () => setStates((prev) => ({ ...prev, [field]: undefined }))

  return (
    <CForm className="row g-4">
      <CCol md={4}>
        <CFormInput
          type="text"
          id="validationServer01"
          label="Email"
          feedback="Looks good!"
          defaultValue="name@surname.com"
          onChange={clear('email')}
          validationState={states.email}
          required
        />
      </CCol>
      <CCol md={4}>
        <CFormInput
          type="text"
          id="validationServer02"
          label="Repeat email"
          feedback="Looks good!"
          defaultValue="name@surname.com"
          onChange={clear('repeatEmail')}
          validationState={states.repeatEmail}
          required
        />
      </CCol>
      <CCol md={4}>
        <CFormLabel htmlFor="validationServerUsername">Username</CFormLabel>
        <CFormField>
          <CInputGroup>
            <CInputGroupText id="inputGroupPrepend03">@</CInputGroupText>
            <CFormInput
              type="text"
              id="validationServerUsername"
              defaultValue=""
              aria-describedby="inputGroupPrepend03 validationServerUsernameFeedback"
              onChange={clear('username')}
              validationState={states.username}
              required
            />
          </CInputGroup>
          <CFormFeedback id="validationServerUsernameFeedback" validationState="invalid">
            Please choose a username.
          </CFormFeedback>
        </CFormField>
      </CCol>
      <CCol md={6}>
        <CFormInput
          type="text"
          id="validationServer03"
          label="City"
          feedback="Please provide a valid city."
          onChange={clear('city')}
          validationState={states.city}
          required
        />
      </CCol>
      <CCol md={3}>
        <CFormSelect
          id="validationServer04"
          label="State"
          feedback="Please select a valid state."
          defaultValue=""
          onChange={clear('state')}
          validationState={states.state}
        >
          <option disabled value="">
            Choose...
          </option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md={3}>
        <CFormInput
          type="text"
          id="validationServer05"
          label="zip"
          feedback="Please provide a valid zip."
          onChange={clear('zip')}
          validationState={states.zip}
          required
        />
      </CCol>
      <CCol xs={12}>
        <CFormField>
          <CCheckbox
            id="invalidCheck3"
            label="Agree to terms and conditions"
            onChange={clear('terms')}
            validationState={states.terms}
            required
          />
          <CFormFeedback validationState="invalid">You must agree before submitting.</CFormFeedback>
        </CFormField>
      </CCol>
      <CCol xs={12}>
        <CButton theme="primary" type="submit">
          Submit form
        </CButton>
      </CCol>
    </CForm>
  )
}
```

## Form components

[`CMultiSelect`](https://coreui.io/react/docs/forms/multi-select/#validation), [`CChipInput`](https://coreui.io/react/docs/forms/chip-input/#validation), [`CCombobox`](https://coreui.io/react/docs/forms/combobox/#validation), [`CDateInput`](https://coreui.io/react/docs/forms/date-input/#validation), [`CTimeInput`](https://coreui.io/react/docs/forms/time-input/#validation) and the pickers built on them keep their value in a native field laid invisibly over the component. That field carries the `name`, takes part in the browser's validation and hands the focus to the component when the browser points at it. [`CAutocomplete`](https://coreui.io/react/docs/forms/autocomplete/#validation) and [`COneTimePassword`](https://coreui.io/react/docs/forms/one-time-password-input/#validation) validate their own input, [`CRangeSlider`](https://coreui.io/react/docs/forms/range-slider/#validation) its handles, and [`CRating`](https://coreui.io/react/docs/forms/rating/#validation) its radios. Each of these components shows one validation state, on its frame and on what takes the focus, and decides it in this order:

1. its own error, such as a date outside `minDate` and `maxDate`. A date, time or range the field rejects (outside `minDate` and `maxDate`, in `disabledDates`, a day, a week or an hour that does not exist, or an end before the start) blocks the submit, whether the field is required or not, through a hidden control without a name that sits before the value field and carries the browser's own message for the limit, as a native `<input type="date">` with `min` and `max` does; for a disabled date, which a native field cannot have, it carries `disabledDateMessage` of the field (`'This date is not available.'`), and for a date that does not exist `invalidDateMessage` (`'This date does not exist.'`). The field shows this error at once, in any form, as it always did; a disabled or read-only field, which the browser does not validate, neither shows nor blocks it;
2. the `validationState` you give it;
3. the state a validation reports for its field: a submit, `<CForm>`, or your own `checkValidity()` or `reportValidity()` call. It shows where a native field next to the component shows the error as well: in a `<CForm validate>` or another form with `data-coreui-validate`, which marks the native fields. It also shows for a component outside a form. In any other form a blocked submit gives the component what it gives a native field, the browser's message and the focus, without a state class, a message or `aria-invalid`. The component reads the form each time it draws its state, so `data-coreui-validate` that you add before a validation counts for it;
4. `:user-invalid` or `:user-valid` of its field, in a `<CForm validate>`.

A component the browser leaves out of validation, because it is disabled, read-only or inside a disabled `CFieldset`, shows only the state you give it, as a native field stops matching `:invalid` and `:user-invalid`. Its own error and the error a validation reported come back once it takes part again, without a new validation.

Each date or time field adds one control without a name to `form.elements`, before its value field, and a range adds one for each end. A block can also come or go when a native reset puts back a date the field rejects. To follow it, use `onError` of the date and time fields and pickers, which they call when they start and when they stop rejecting the entry, with the reason. A range calls its `onError` with the end as the second argument, and with `'order'` for an end before the start. For a rejected entry that control is the first target of the form's `invalid` event, and it has no name and no label, so a page that builds its own list of errors from `invalid` events or from `form.elements` should skip controls without a name. A submit your code makes with `form.submit()` skips validation, as it does for native fields, so call `form.checkValidity()` before it.

On a native form reset, these components and [`CChipFilter`](https://coreui.io/react/docs/forms/chip-filter/) go back to the value they started with, or ask your page for it when you control the value, a moment after `form.reset()` returns, once the `reset` handlers of the page have run. Until then a field can still hold the value from before the reset, or no value, so do not submit the form or read its data right after `form.reset()`.

`CAutocomplete`, `CMultiSelect`, `COneTimePassword` and the pickers also take the deprecated `invalid` and `valid` props. Pass the message with the state, through `feedback` or `feedbackInvalid`, so it is linked to the field when the state shows.

A given state only shows: the state class and, for `'invalid'`, `aria-invalid` and the linked message, which a screen reader reads when the user reaches the field. It does not stop the submit, since the browser checks only the constraints of the field that carries the value and, in a date or time field, the control that carries the field's own error: a valid value is submitted under a given `'invalid'`, and an empty `required` field keeps blocking under a given `'valid'`, which shows over the reported error. A given state stays until you change it: the user's changes of the value, such as a pick, a removed chip, the cleaner or <kbd>Backspace</kbd>, a native form reset and a change of the value from props keep it. To clear it when the user changes the value, set it to `undefined` in the handler the component calls for every such change: `onChange`, `onDateChange`, `onStartDateChange` and `onEndDateChange` on the date fields and pickers, `onTimeChange` on the time fields, and `onInputChange` on `CAutocomplete`. `onInputChange` also reports the label a pick puts in the field after `onChange`, and the label of a `defaultValue` whose option arrives later, so set the state there from the text, the state you gave for the text you judged and `undefined` for another, as [`CAutocomplete`](https://coreui.io/react/docs/forms/autocomplete/#validation) shows. The component shows the state of the value at once.

```jsx
const [state, setState] = useState('invalid')

return (
  <CMultiSelect
    name="country"
    onChange={() => setState(undefined)}
    options={options}
    validationState={state}
  />
)
```

You can bring your own validation in three ways:

- **Your own rules next to the browser's.** To stop the submit on your own verdict, call `setCustomValidity()` with your message on the field that carries the value, and clear it with `setCustomValidity('')` once the verdict no longer holds, since nothing else removes it. You reach the field through `form.elements`: `form.elements[name]` for a component with one value field, the start and the end of a range by `startName` and `endName`, and `form.elements['<name>-0']` for the first handle of a range slider (or the first name when you pass `name` as an array). For a rating, use the radio that takes the focus, as [`CRating`](https://coreui.io/react/docs/forms/rating/#validation) shows. Clear the validity in the handler the component calls when the user changes the value: `onChange`, `onDateChange`, `onStartDateChange` and `onEndDateChange` on the date fields and pickers, `onTimeChange` on the time fields, and `onInputChange` on `CAutocomplete`, whose `onChange` reports only the selected option; set it there from the text, as for a given state. A component that keeps its own value renders again after the change and drops the error at once; `CFormInput`, `CFormTextarea`, `CFormSelect`, `CNumberInput` and `CPasswordInput` render again only when you control them with `value`, so without it they keep showing the error until the form sees the next change or the focus leaves a field. The component leaves a validity you set as it is, and shows it once a validation reports the field, in the forms where the third step of the order above shows a reported error. A field the user cannot reach, such as one in a hidden tab or a collapsed section, still blocks while the browser has nowhere to show its message, so clear the validity of a field you hide. Give `validationState` as well when the component should show your verdict before a validation runs. A given state and a validity you set are cleared the same way, by you, so clear both in the same handler.
- **Taking the whole result over.** Call `preventDefault()` in `onValidate` and keep `event.isValid`, as [handling the result yourself](#handling-the-result-yourself) shows. No field is reported then, so the components show only `:user-invalid` or `:user-valid` of their field, as a plain field in the same form does after a submit attempt.
- **Showing the errors.** A `checkValidity()` or `reportValidity()` call reports every invalid field, and each component marks itself in a `<CForm validate>` or another form with `data-coreui-validate`, and outside a form, so make that call there only when the page shows the errors. In any other form, `reportValidity()` gives a component what it gives a native field: the browser's message and the focus.

The components link and show the invalid feedback, `feedbackInvalid` or the `.invalid-feedback` after the component, not the text you pass to `setCustomValidity()`. The browser shows that text only in its own message bubble, which a form with `noValidate` does not show, and `<CForm validate>` reads it out only for a field without invalid feedback, when the focus is already on the field or cannot move to it. Keep the feedback next to the component.

Nothing announces a given state or a refused submit by itself. When the browser or `<CForm validate>` refuses a submit, the focus moves to the first invalid field. Where the errors a validation reports are shown, as the third step of the order above lists, the field is described by its message, and a screen reader reads that message there; in any other form only the browser's own message is given. A page that refuses a submit in its own handler should do the same: call `form.elements[name].focus()`, which every component hands to the element the user works in, or tell the user why with [`announce()`](https://coreui.io/react/docs/accessibility/screen-readers/#announcing-messages) from `@coreui/react-pro`. A component without a `name` has no field in `form.elements`; call `focus()` on its `ref` instead, as [form libraries](https://coreui.io/react/docs/forms/form-libraries/#focus) do.

## Supported elements

Validation styles are available for the following form controls and components:

- `<CCheckbox>`
- `<CFormInput>`
- `<CFormSelect>`
- `<CFormTextarea>`
- `<CRadio>`
- `<CSwitch>`

```html
import React from 'react'
import {
  CButton,
  CCheckbox,
  CForm,
  CFormFeedback,
  CFormField,
  CFormInput,
  CFormSelect,
  CFormTextarea,
  CRadio,
} from '@coreui/react'

export const ValidationSupportedElementsExample = () => {
  return (
    <CForm>
      <div className="mb-4">
        <CFormTextarea
          feedbackInvalid="Please enter a message in the textarea."
          id="validationTextarea"
          validationState="invalid"
          label="Textarea"
          placeholder="Required example textarea"
          required
        ></CFormTextarea>
      </div>
      <CFormField className="mb-4">
        <CCheckbox
          id="validationFormCheck1"
          validationState="invalid"
          label="Check this checkbox"
          required
        />
        <CFormFeedback validationState="invalid">Example invalid feedback text</CFormFeedback>
      </CFormField>
      <CFormField>
        <CRadio
          name="radio-stacked"
          id="validationFormCheck2"
          validationState="invalid"
          label="Check this checkbox"
          required
        />
      </CFormField>
      <CFormField className="mb-4">
        <CRadio
          name="radio-stacked"
          id="validationFormCheck3"
          validationState="invalid"
          label="Or toggle this other radio"
          required
        />
        <CFormFeedback validationState="invalid">More example invalid feedback text</CFormFeedback>
      </CFormField>
      <div className="mb-4">
        <CFormSelect
          feedbackInvalid="Example invalid select feedback"
          aria-label="select example"
          validationState="invalid"
          required
        >
          <option selected value="">
            Open this select menu
          </option>
          <option value="1">One</option>
          <option value="2">Two</option>
          <option value="3">Three</option>
        </CFormSelect>
      </div>
      <div className="mb-4">
        <CFormInput
          type="file"
          id="validationFile"
          feedbackInvalid="Example invalid form file feedback"
          aria-label="file example"
          validationState="invalid"
          required
        />
      </div>
      <div className="mb-4">
        <CButton type="submit" theme="primary" disabled>
          Submit form
        </CButton>
      </div>
    </CForm>
  )
}
```

## Tooltips

If your form layout allows it, you can swap the text for the tooltip to display validation feedback in a styled tooltip. Be sure to have a parent with `position: relative` on it for tooltip positioning. In the example below, our column classes have this already, but your project may require an alternative setup.

```html
import React from 'react'
import {
  CCol,
  CButton,
  CForm,
  CFormFeedback,
  CFormField,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
} from '@coreui/react'

export const ValidationTooltipsExample = () => {
  return (
    <CForm className="row g-4" noValidate validate="valid">
      <CCol md={4} className="position-relative">
        <CFormInput
          type="text"
          defaultValue="Mark"
          feedbackValid="Looks good!"
          id="validationTooltip01"
          label="First name"
          required
          tooltipFeedback
        />
      </CCol>
      <CCol md={4} className="position-relative">
        <CFormInput
          type="text"
          defaultValue="Otto"
          feedbackValid="Looks good!"
          id="validationTooltip02"
          label="Last name"
          required
          tooltipFeedback
        />
      </CCol>
      <CCol md={4} className="position-relative">
        <CFormLabel htmlFor="validationTooltipUsername">Username</CFormLabel>
        <CFormField>
          <CInputGroup>
            <CInputGroupText id="validationTooltipUsernamePrepend">@</CInputGroupText>
            <CFormInput
              type="text"
              aria-describedby="validationTooltipUsernamePrepend"
              id="validationTooltipUsername"
              required
            />
          </CInputGroup>
          <CFormFeedback tooltip validationState="invalid">
            Please choose a username.
          </CFormFeedback>
        </CFormField>
      </CCol>
      <CCol md={6} className="position-relative">
        <CFormInput
          type="text"
          feedbackInvalid="Please provide a valid city."
          id="validationTooltip03"
          label="City"
          required
          tooltipFeedback
        />
      </CCol>
      <CCol md={3} className="position-relative">
        <CFormSelect
          feedbackInvalid="Please select a valid state."
          id="validationTooltip04"
          label="State"
          required
          tooltipFeedback
        >
          <option selected disabled value="">
            Choose...
          </option>
          <option>...</option>
        </CFormSelect>
      </CCol>
      <CCol md={3} className="position-relative">
        <CFormInput
          type="text"
          feedbackInvalid="Please provide a valid zip."
          id="validationTooltip05"
          label="Zip"
          required
          tooltipFeedback
        />
      </CCol>
      <CCol xs={12} className="position-relative">
        <CButton theme="primary" type="submit">
          Submit form
        </CButton>
      </CCol>
    </CForm>
  )
}
```

## Accessibility

With `validate` and `noValidate` on `CForm`, a failed submit marks every invalid control with `.is-invalid` and `aria-invalid`, adds the `id` of its invalid feedback to its `aria-describedby` and moves focus to the first invalid control. Without `noValidate`, the browser shows and reads its own messages. For server-side feedback, associate the message with the field through `aria-describedby` yourself.

# Vue Form Validation

> Provide valuable, actionable feedback to your users with HTML5 form validation, via browser default behaviors or custom styles and JavaScript.

## Example

For custom CoreUI form validation messages, add the `validate` and `novalidate` properties to your `<CForm>`. The `validate` property renders the `data-coreui-validate` attribute, which opts in to the `:user-invalid` styling — validation styles appear only after the user interacts with a control or attempts to submit, so required fields don't show up as invalid on page load. Pass `validate="valid"` to also show success styling for valid fields. `novalidate` disables the browser default feedback tooltips and hands their job to `<CForm>`. Try to submit the form below.

When the form is submitted with an invalid control, `<CForm>` stops the submit, so the `submit` event is emitted only for a submit that goes through, as with the browser's own validation, and `@submit.prevent` stays safe to use. It marks every invalid control with `.is-invalid` and `aria-invalid="true"`, and adds the message the stylesheet shows for it to its `aria-describedby` while it stays invalid, so a screen reader reads the error with the field. Then it moves focus to the first invalid control, as the browser does. Under `validate="valid"` the valid controls get `.is-valid`. The state follows the corrections the user makes, also in a control the `form` attribute ties to the form from outside it, until the form is reset. A message placed where the stylesheet does not show it for the control can be named in `data-coreui-invalid-feedback` on the control. A [`CAutocomplete`](https://coreui.io/vue/docs/forms/autocomplete/#validation), a [`CMultiSelect`](https://coreui.io/vue/docs/forms/multi-select/#validation), a [`CChipInput`](https://coreui.io/vue/docs/forms/chip-input/#validation), a [`CCombobox`](https://coreui.io/vue/docs/forms/combobox/#validation), a [`COneTimePassword`](https://coreui.io/vue/docs/forms/one-time-password-input/#validation), the [date and time fields](https://coreui.io/vue/docs/forms/date-input/#validation) and the [date](https://coreui.io/vue/docs/forms/date-picker/#validation), [time](https://coreui.io/vue/docs/forms/time-picker/#validation) and [range](https://coreui.io/vue/docs/forms/date-range-picker/#validation) pickers show the state on their frame and on the control that takes the focus, and `<CForm>` leaves the field that carries their value to them. So does a [`CRangeSlider`](https://coreui.io/vue/docs/forms/range-slider/#validation), with its handles, and a [`CRating`](https://coreui.io/vue/docs/forms/rating/#validation), with its radios.

Custom feedback styles apply custom colors, borders and focus styles to communicate feedback.

```html
<template>
  <CForm class="row g-4" novalidate validate="valid">
    <CCol md="4">
      <CFormInput
        id="validationCustom01"
        feedback-valid="Looks good!"
        label="First name"
        required
        value="Mark"
      />
    </CCol>
    <CCol md="4">
      <CFormInput
        id="validationCustom02"
        feedback-valid="Looks good!"
        label="Last name"
        value="Otto"
        required
      />
    </CCol>
    <CCol md="4">
      <CFormLabel for="validationCustomUsername">Username</CFormLabel>
      <CFormField>
        <CInputGroup>
          <CInputGroupText id="inputGroupPrepend">@</CInputGroupText>
          <CFormInput id="validationCustomUsername" aria-describedby="inputGroupPrepend" required />
        </CInputGroup>
        <CFormFeedback validation-state="invalid">Please choose a username.</CFormFeedback>
      </CFormField>
    </CCol>
    <CCol md="6">
      <CFormInput
        id="validationCustom03"
        feedback-invalid="Please provide a valid city."
        label="City"
        required
      />
    </CCol>
    <CCol md="3">
      <CFormSelect
        id="validationCustom04"
        feedback-invalid="Please select a valid state."
        label="State"
        required
      >
        <option selected="" disabled="" value="">Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="3">
      <CFormInput
        id="validationCustom05"
        feedback-invalid="Please provide a valid zip."
        label="Zip"
        required
      />
    </CCol>
    <CCol xs="12">
      <CFormField>
        <CCheckbox id="invalidCheck" label="Agree to terms and conditions" required />
        <CFormFeedback validation-state="invalid">You must agree before submitting.</CFormFeedback>
      </CFormField>
    </CCol>
    <CCol xs="12">
      <CButton theme="primary" type="submit">Submit form</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CButton,
  CCheckbox,
  CCol,
  CForm,
  CFormFeedback,
  CFormField,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
} from '@coreui/vue'
</script>
```

### Handling the result yourself

The `validate` event is emitted first, with `isValid` telling whether every control passed. A validity a listener sets with `setCustomValidity()`, for example when two passwords differ, counts for the rest of the validation. A listener that moves focus to an element already on the page keeps it there; `<CForm>` still marks the controls and stops an invalid submit. A listener that calls `preventDefault()` takes the whole result over: `<CForm>` then neither stops the submit, nor marks the controls, nor moves focus, and `submit` is emitted, so stop an invalid submit there yourself. Keep `event.isValid` for that rather than calling `checkValidity()`: the call reports every invalid control again, and the components that follow those reports, such as `CMultiSelect` or the date fields, then show their error. Do that for an error summary that renders only after the `validate` event, and move focus to it once it is rendered. A submit from a button with `formnovalidate` is not validated.

```vue
<CForm
  validate
  novalidate
  @validate="(event) => { event.preventDefault(); isValid = event.isValid; showErrorSummary(event.form, event.isValid) }"
  @submit="(event) => { if (!isValid) event.preventDefault() }"
>
  <!-- controls -->
</CForm>
```

## Browser defaults

Not interested in custom validation feedback messages or writing JavaScript to change form behaviors? All good, you can use the browser defaults. Try submitting the form below. Depending on your browser and OS, you'll see a slightly different style of feedback.

While these feedback styles cannot be styled with CSS, you can still customize the feedback text through JavaScript. The form components behave like the native fields next to them there: after a blocked submit they get the browser's message and the focus, without a state class, `aria-invalid` or a linked message, which come with `<CForm validate>`.

```html
<template>
  <CForm class="row g-4">
    <CCol md="4">
      <CFormInput
        id="validationDefault01"
        feedback-valid="Looks good!"
        label="First name"
        required
        value="Mark"
      />
    </CCol>
    <CCol md="4">
      <CFormInput
        id="validationDefault02"
        feedback-valid="Looks good!"
        label="Last name"
        value="Otto"
        required
      />
    </CCol>
    <CCol md="4">
      <CFormLabel for="validationDefaultUsername">Username</CFormLabel>
      <CFormField>
        <CInputGroup>
          <CInputGroupText id="inputGroupPrepend02">@</CInputGroupText>
          <CFormInput
            id="validationDefaultUsername"
            aria-describedby="inputGroupPrepend02"
            required
          />
        </CInputGroup>
        <CFormFeedback validation-state="invalid">Please choose a username.</CFormFeedback>
      </CFormField>
    </CCol>
    <CCol md="6">
      <CFormInput
        id="validationDefault03"
        feedback-invalid="Please provide a valid city."
        label="City"
        required
      />
    </CCol>
    <CCol md="3">
      <CFormSelect
        id="validationDefault04"
        feedback-invalid="Please select a valid state."
        label="State"
        required
      >
        <option selected="" disabled="" value="">Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="3">
      <CFormInput
        id="validationDefault05"
        feedback-invalid="Please provide a valid zip."
        label="Zip"
        required
      />
    </CCol>
    <CCol xs="12">
      <CFormField>
        <CCheckbox id="invalidCheck2" label="Agree to terms and conditions" required />
        <CFormFeedback validation-state="invalid">You must agree before submitting.</CFormFeedback>
      </CFormField>
    </CCol>
    <CCol xs="12">
      <CButton theme="primary" type="submit">Submit form</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CButton,
  CCheckbox,
  CCol,
  CForm,
  CFormFeedback,
  CFormField,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
} from '@coreui/vue'
</script>
```

## Custom validation

In case you require custom or server-side validation, set the state yourself with the `validation-state` property: `"valid"` or `"invalid"` renders the matching `is-*` class, and `"invalid"` also sets `aria-invalid` on the control. Any custom state you add to the `$validation-states` Sass map — `"warning"`, say — is accepted the same way. A given state shows the state class, `aria-invalid` and the linked message, which a screen reader reads when the user reaches the control, but does not stop the submit, since the browser checks only the control's own constraints. To stop the submit on your own verdict, set a custom validity on the control, as [form components](#form-components) describes. A state you give stays until you change it: the user's changes of the value and a native form reset keep it. To clear it when the user changes the value, set it to `undefined` in the `update:modelValue` handler, as the example below does; the browser's own validation then shows again. A native form reset puts the control's value back without emitting `update:modelValue`, so the state stays through the reset until you clear it, for example in a `reset` listener on the form. Only the radio the user checks emits `update:modelValue`, so keep a radio group's state in one place, give it to every radio in it and clear it from the `update:modelValue` handler of each. The fields that build their own markup, such as [`CAutocomplete`](https://coreui.io/vue/docs/forms/autocomplete/#validation), [`CMultiSelect`](https://coreui.io/vue/docs/forms/multi-select/#validation), [`CChipInput`](https://coreui.io/vue/docs/forms/chip-input/#validation), [`CCombobox`](https://coreui.io/vue/docs/forms/combobox/#validation), [`COneTimePassword`](https://coreui.io/vue/docs/forms/one-time-password-input/#validation), the date and time fields and the pickers, work the same way and describe the details on their pages.

Pair it with the `feedback` property: the message is rendered only while a state is set, styled after that state, and added to the control's `aria-describedby` after any `id` you pass there. A date or time field that shows an error of its own, such as a date outside `minDate` and `maxDate`, leaves that message out until the entry is corrected, so a given `'valid'` never describes a rejected date. `feedback-valid` and `feedback-invalid` belong to the client-side mode above, where the browser decides the state and the stylesheet reveals the matching message. The control watches the same `:user-invalid` and `:user-valid` states the stylesheet reveals the messages by, so it is described by `feedback-invalid` while the invalid message shows and by `feedback-valid` while the valid one does. A field the form reports invalid through `checkValidity()` or `reportValidity()` counts as reported until the form is reset, even before the user touches it: whenever its value is invalid it gets `aria-invalid` and is described by `feedback-invalid`, just as after the user has edited it. This holds in a `<CForm validate>` or another form with `data-coreui-validate`, and for a field outside a form. In any other form a blocked submit gives the field only what the browser gives it, its message and the focus, without `aria-invalid` or a linked message. Call `checkValidity()` in a validating form only when the page shows the errors. The date and time fields and the pickers follow their own verdict the same way; the browser judges them by whether a `required` one holds a date they accept. A `validation-state` you set takes precedence over the state the browser or the field reports.

```html
<template>
  <CForm class="row g-4">
    <CCol md="4">
      <CFormInput
        id="validationServer01"
        v-model="email"
        feedback="Looks good!"
        label="Email"
        required
        :validation-state="states.email"
        @update:model-value="states.email = undefined"
      />
    </CCol>
    <CCol md="4">
      <CFormInput
        id="validationServer02"
        v-model="repeatEmail"
        feedback="Looks good!"
        label="Repeat email"
        required
        :validation-state="states.repeatEmail"
        @update:model-value="states.repeatEmail = undefined"
      />
    </CCol>
    <CCol md="4">
      <CFormLabel for="validationServerUsername">Username</CFormLabel>
      <CFormField>
        <CInputGroup>
          <CInputGroupText id="inputGroupPrepend03">@</CInputGroupText>
          <CFormInput
            id="validationServerUsername"
            aria-describedby="inputGroupPrepend03 validationServerUsernameFeedback"
            :validation-state="states.username"
            required
            @update:model-value="states.username = undefined"
          />
        </CInputGroup>
        <CFormFeedback id="validationServerUsernameFeedback" validation-state="invalid">
          Please choose a username.
        </CFormFeedback>
      </CFormField>
    </CCol>
    <CCol md="6">
      <CFormInput
        id="validationServer03"
        feedback="Please provide a valid city."
        :validation-state="states.city"
        label="City"
        required
        @update:model-value="states.city = undefined"
      />
    </CCol>
    <CCol md="3">
      <CFormSelect
        id="validationServer04"
        feedback="Please select a valid state."
        :validation-state="states.state"
        label="State"
        @update:model-value="states.state = undefined"
      >
        <option selected disabled value="">Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="3">
      <CFormInput
        id="validationServer05"
        feedback="Please provide a valid zip."
        :validation-state="states.zip"
        label="zip"
        required
        @update:model-value="states.zip = undefined"
      />
    </CCol>
    <CCol xs="12">
      <CFormField>
        <CCheckbox
          id="invalidCheck3"
          :validation-state="states.terms"
          label="Agree to terms and conditions"
          required
          @update:model-value="states.terms = undefined"
        />
        <CFormFeedback validation-state="invalid">You must agree before submitting.</CFormFeedback>
      </CFormField>
    </CCol>
    <CCol xs="12">
      <CButton theme="primary" type="submit">Submit form</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import { reactive, ref } from 'vue'
import {
  CButton,
  CCheckbox,
  CCol,
  CForm,
  CFormFeedback,
  CFormField,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
} from '@coreui/vue'

const email = ref('name@surname.com')
const repeatEmail = ref('name@surname.com')
const states = reactive({
  city: 'invalid',
  email: 'valid',
  repeatEmail: 'valid',
  state: 'invalid',
  terms: 'invalid',
  username: 'invalid',
  zip: 'invalid',
})
</script>
```

## Form components

[`CMultiSelect`](https://coreui.io/vue/docs/forms/multi-select/#validation), [`CChipInput`](https://coreui.io/vue/docs/forms/chip-input/#validation), [`CCombobox`](https://coreui.io/vue/docs/forms/combobox/#validation), [`CDateInput`](https://coreui.io/vue/docs/forms/date-input/#validation), [`CTimeInput`](https://coreui.io/vue/docs/forms/time-input/#validation) and the pickers built on them keep their value in a native field laid invisibly over the component. That field carries the `name`, takes part in the browser's validation and hands the focus to the component when the browser points at it. [`CAutocomplete`](https://coreui.io/vue/docs/forms/autocomplete/#validation) and [`COneTimePassword`](https://coreui.io/vue/docs/forms/one-time-password-input/#validation) validate their own input, [`CRangeSlider`](https://coreui.io/vue/docs/forms/range-slider/#validation) its handles, and [`CRating`](https://coreui.io/vue/docs/forms/rating/#validation) its radios. Each of these components shows one validation state, on its frame and on what takes the focus, and decides it in this order:

1. its own error, such as a date outside `minDate` and `maxDate`. A date, time or range the field rejects (outside `minDate` and `maxDate`, in `disabledDates`, a day, a week or an hour that does not exist, or an end before the start) blocks the submit, whether the field is required or not, through a hidden control without a name that sits before the value field and carries the browser's own message for the limit, as a native `<input type="date">` with `min` and `max` does; for a disabled date, which a native field cannot have, it carries `disabledDateMessage` of the field (`'This date is not available.'`), and for a date that does not exist `invalidDateMessage` (`'This date does not exist.'`). The field shows this error at once, in any form, as it always did; a disabled or read-only field, which the browser does not validate, neither shows nor blocks it;
2. the `validation-state` you give it;
3. the state a validation reports for its field: a submit, `<CForm>`, or your own `checkValidity()` or `reportValidity()` call. It shows where a native field next to the component shows the error as well: in a `<CForm validate>` or another form with `data-coreui-validate`, which marks the native fields. It also shows for a component outside a form. In any other form a blocked submit gives the component what it gives a native field, the browser's message and the focus, without a state class, a message or `aria-invalid`. The component reads the form each time it draws its state, so `data-coreui-validate` that you add before a validation counts for it;
4. `:user-invalid` or `:user-valid` of its field, in a `<CForm validate>`.

A component the browser leaves out of validation, because it is disabled, read-only or inside a disabled `CFieldset`, shows only the state you give it, as a native field stops matching `:invalid` and `:user-invalid`. Its own error and the error a validation reported come back once it takes part again, without a new validation.

Each date or time field adds one control without a name to `form.elements`, before its value field, and a range adds one for each end. A block can also come or go when a native reset puts back a date the field rejects. To follow it, listen to the `error` event of the date and time fields and pickers, which they emit when they start and when they stop rejecting the entry, with the reason. A range emits its `error` event with the end as the second argument, and with `'order'` for an end before the start. For a rejected entry that control is the first target of the form's `invalid` event, and it has no name and no label, so a page that builds its own list of errors from `invalid` events or from `form.elements` should skip controls without a name. A submit your code makes with `form.submit()` skips validation, as it does for native fields, so call `form.checkValidity()` before it.

On a native form reset, these components and [`CChipFilter`](https://coreui.io/vue/docs/forms/chip-filter/) go back to the value they started with, or ask your page for it when you bind the value, a moment after `form.reset()` returns, once the `reset` handlers of the page have run. Until then a field can still hold the value from before the reset, or no value, so do not submit the form or read its data right after `form.reset()`.

`CAutocomplete`, `CMultiSelect`, `COneTimePassword` and the pickers also take the deprecated `invalid` and `valid` props. Pass the message with the state, through `feedback` or `feedback-invalid`, so it is linked to the field when the state shows. An `.invalid-feedback` you render after the component yourself is linked too, but one that appears or is replaced while the field stays invalid is linked only when the component next updates.

A given state only shows: the state class and, for `'invalid'`, `aria-invalid` and the linked message. It does not stop the submit, since the browser checks only the constraints of the field that carries the value and, in a date or time field, the control that carries the field's own error: a valid value is submitted under a given `'invalid'`, and an empty `required` field keeps blocking under a given `'valid'`, which shows over the reported error. A given state stays until you change it: the user's changes of the value, a native form reset and a change of the value from props keep it. Clear it once your verdict no longer holds, by setting `validation-state` to `undefined` in the handler of the event that reports the new value, listed under the first point below, or in a `reset` listener on the form; the component then shows the state of the value at its next render. These components emit that event on a native reset that changes the value as well, so a handler that clears the state there also clears it on a native reset.

You can bring your own validation in three ways:

- **Your own rules next to the browser's.** To stop the submit on your own verdict, call `setCustomValidity()` on the field that carries the value, and clear it with `setCustomValidity('')` once the verdict no longer holds, since nothing else removes it. You reach the field through `form.elements`: `form.elements[name]` for a component with one value field, the two ends of a range by their `start-name` and `end-name`, and `form.elements['<name>-0']` for the first handle of a range slider named with a string. For a rating, use the radio that takes the focus, the checked one or the first while none is checked, `form.querySelector('input[name="score"]:checked') ?? form.querySelector('input[name="score"]')`, since `form.elements[name]` is a single radio in a one-star rating; when the user picks another star while your verdict still holds, move the validity to the newly checked radio. Clear or move the validity in the handler of the event that reports the new value: `update:modelValue`, `update:date` or `update:time` on the date and time fields and their pickers, `update:startDate` and `update:endDate` on a range, and `update:inputValue` on `CAutocomplete`, whose `update:modelValue` reports only a picked option. `update:inputValue` also reports the label a pick or options that arrive later put in the field, so set it there from the text, for the text you judged and cleared for another, as [the Autocomplete example](https://coreui.io/vue/docs/forms/autocomplete/#validation) does. These events fire at once on every change the user makes, and the component drops the error it shows at its next render. The component leaves a validity you set as it is, and shows it once a validation reports the field, in the forms where the third step of the order above shows a reported error. A field the user cannot reach, such as one in a hidden tab or a collapsed section, still blocks while the browser has nowhere to show its message, so clear the validity of a field you hide. Give `validation-state` as well when the component should show your verdict before a validation runs. A given state and a validity you set are cleared the same way, by you, so clear both in the same handler.
- **Taking the whole result over.** Call `preventDefault()` in a `validate` listener and keep `event.isValid`, as [handling the result yourself](#handling-the-result-yourself) shows. No field is reported then, so the components show only `:user-invalid` or `:user-valid` of their field, as a plain field in the same form does after a submit attempt.
- **Showing the errors.** A `checkValidity()` or `reportValidity()` call reports every invalid field, and each component marks itself in a `<CForm validate>` or another form with `data-coreui-validate`, and outside a form, so make that call there only when the page shows the errors. In any other form, `reportValidity()` gives a component what it gives a native field: the browser's message and the focus.

The components link and show the invalid feedback, `feedback-invalid` or the `.invalid-feedback` after the component, never the text you pass to `setCustomValidity()`. The browser shows that text only in its own message bubble, which a form with `novalidate` does not show, and `<CForm validate>` reads it only for a field without invalid feedback, when the focus is already on the first invalid field or no field can take it. So keep the feedback next to the component.

Nothing announces a given state or a refused submit by itself: a screen reader reads the message linked to a field when the user reaches it. When the browser or `<CForm validate>` refuses the submit over a custom validity, it moves the focus to the first invalid field. Where the errors a validation reports are shown, as the third step of the order above lists, the field is described by its message, and a screen reader reads that message there; in any other form only the browser's own message is given. A page that refuses a submit in its own handler should do the same: move the focus to the field, `form.elements[name].focus()`, which hands it to the element of the component the user works in, or announce the reason with `announce()` from `@coreui/vue-pro`, described under [Announcing messages](https://coreui.io/vue/docs/accessibility/screen-readers/#announcing-messages). A component without `name` has no field in `form.elements`; focus the element the user works in instead.

## Supported elements

Validation styles are available for the following form controls and components:

- `<CCheckbox>`s
- `<CFormInput>`s
- `<CFormSelect>`s
- `<CFormTextarea>`s
- `<CRadio>`s

```html
<template>
  <CForm>
    <div class="mb-4">
      <CFormTextarea
        id="validationTextarea"
        feedback-invalid="Please enter a message in the textarea."
        validation-state="invalid"
        label="Textarea"
        placeholder="Required example textarea"
        required
      />
    </div>
    <CFormField class="mb-4">
      <CCheckbox
        id="validationFormCheck1"
        validation-state="invalid"
        label="Check this checkbox"
        required
      />
      <CFormFeedback validation-state="invalid">Example invalid feedback text</CFormFeedback>
    </CFormField>
    <CFormField>
      <CRadio
        id="validationFormCheck2"
        name="radio-stacked"
        validation-state="invalid"
        label="Check this checkbox"
        required
      />
    </CFormField>
    <CFormField class="mb-4">
      <CRadio
        id="validationFormCheck3"
        name="radio-stacked"
        validation-state="invalid"
        label="Or toggle this other radio"
        required
      />
      <CFormFeedback validation-state="invalid">More example invalid feedback text</CFormFeedback>
    </CFormField>
    <div class="mb-4">
      <CFormSelect
        feedback-invalid="Example invalid select feedback"
        aria-label="select example"
        validation-state="invalid"
        required
      >
        <option selected="" value="">Open this select menu</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </CFormSelect>
    </div>
    <div class="mb-4">
      <CFormInput
        id="validationFile"
        type="file"
        feedback-invalid="Example invalid form file feedback"
        aria-label="file example"
        validation-state="invalid"
        required
      />
    </div>
    <div class="mb-4">
      <CButton type="submit" theme="primary" disabled>Submit form</CButton>
    </div>
  </CForm>
</template>

<script setup>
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
} from '@coreui/vue'
</script>
```

## Tooltips

If your form layout allows it, you can swap the text for the tooltip to display validation feedback in a styled tooltip. Be sure to have a parent with `position: relative` on it for tooltip positioning. In the example below, our column classes have this already, but your project may require an alternative setup.

```html
<template>
  <CForm class="row g-4" novalidate validate="valid">
    <CCol md="4" class="position-relative">
      <CFormInput
        id="validationTooltip01"
        feedback-valid="Looks good!"
        label="First name"
        required
        tooltip-feedback
        value="Mark"
      />
    </CCol>
    <CCol md="4" class="position-relative">
      <CFormInput
        id="validationTooltip02"
        feedback-valid="Looks good!"
        label="Last name"
        required
        tooltip-feedback
        value="Otto"
      />
    </CCol>
    <CCol md="4" class="position-relative">
      <CFormLabel for="validationTooltipUsername">Username</CFormLabel>
      <CFormField>
        <CInputGroup>
          <CInputGroupText id="validationTooltipUsernamePrepend">@</CInputGroupText>
          <CFormInput
            id="validationTooltipUsername"
            aria-describedby="validationTooltipUsernamePrepend"
            required
          />
        </CInputGroup>
        <CFormFeedback tooltip validation-state="invalid">Please choose a username.</CFormFeedback>
      </CFormField>
    </CCol>
    <CCol md="6" class="position-relative">
      <CFormInput
        id="validationTooltip03"
        feedback-invalid="Please provide a valid city."
        label="City"
        required
        tooltip-feedback
      />
    </CCol>
    <CCol md="3" class="position-relative">
      <CFormSelect
        id="validationTooltip04"
        feedback-invalid="Please select a valid state."
        label="State"
        required
        tooltip-feedback
      >
        <option selected="" disabled="" value="">Choose...</option>
        <option>...</option>
      </CFormSelect>
    </CCol>
    <CCol md="3" class="position-relative">
      <CFormInput
        id="validationTooltip05"
        feedback-invalid="Please provide a valid zip."
        label="Zip"
        required
        tooltip-feedback
      />
    </CCol>
    <CCol xs="12" class="position-relative">
      <CButton theme="primary" type="submit">Submit form</CButton>
    </CCol>
  </CForm>
</template>

<script setup>
import {
  CForm,
  CCol,
  CFormFeedback,
  CFormField,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CButton,
} from '@coreui/vue'
</script>
```

## Accessibility

With `validate` and `novalidate` on `CForm`, a failed submit marks every invalid control with `.is-invalid` and `aria-invalid`, adds the `id` of its invalid feedback to its `aria-describedby` and moves focus to the first invalid control. Without `novalidate`, the browser shows and reads its own messages. For server-side feedback, associate the message with the field through `aria-describedby` yourself.

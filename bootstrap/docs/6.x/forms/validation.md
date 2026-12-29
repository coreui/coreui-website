# Bootstrap 6 Validation

> Provide valuable, actionable feedback to your users with HTML5 form validation, via browser default behaviors or custom styles and JavaScript.

## How it works

Here's how form validation works with Bootstrap:

- **Client-side validation** uses CSS pseudo-classes scoped behind the `data-coreui-validate` attribute. Add `data-coreui-validate` to your `<form>` to opt in to `:user-invalid` styling—validation styles only appear **after the user interacts** with a control (e.g., typing and blurring, or attempting to submit), so required fields don't show up as invalid on page load.
- By default, **client-side validation only shows invalid styling.** To also show success styling for valid fields, set `data-coreui-validate="valid"`.
- **Server-side validation** uses the `.is-invalid` and `.is-valid` classes to indicate the state of a native control without requiring user interaction. They work without the `data-coreui-validate` attribute. A [form component](#form-components) does not read these classes and takes its state from `data-coreui-validation-state` instead.
- Custom validation states beyond `valid`/`invalid` (e.g., `warning`) are supported via the `.is-*` class pattern and the `$validation-states` Sass map. There are no generated pseudo-classes for custom states.
- With `novalidate` as well, the [form plugin](#usage) handles the submit: it stops an invalid form, marks its invalid controls with `.is-invalid` and `aria-invalid="true"`, links the message of each to it with `aria-describedby` and moves focus to the first. From then on it keeps that state current as the user changes the controls, also a control the `form` attribute ties to the form from outside it.
- Feedback shows when it follows the control. For a check, a radio, a switch, a `.form-control` or `.form-select` in an input group, or a control placed directly in a component frame, it can sit anywhere in the [`.form-field`](https://coreui.io/bootstrap/docs/forms/field/) around the control.
- All modern browsers support the [constraint validation API](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#the-constraint-validation-api), a series of JavaScript methods for validating form controls.
- Feedback messages may utilize the [browser defaults](#browser-defaults) (different for each browser, and unstylable via CSS) or our custom feedback styles with additional HTML and CSS.
- You may provide custom validity messages with `setCustomValidity` in JavaScript.

With that in mind, consider the following demos for our custom form validation styles, optional server-side classes, and browser defaults.

## Custom styles

For custom CoreUI for Bootstrap form validation messages, add `data-coreui-validate` and the `novalidate` boolean attribute to your `<form>`. The examples on this page use `data-coreui-validate="valid"`, so the fields that pass show their success message too. The `data-coreui-validate` attribute opts in to the `:user-invalid` styling, while `novalidate` disables the browser default feedback tooltips and hands their job to the [form plugin](#usage). Try to submit the form below.

When the form is submitted with an invalid control, the plugin stops the submit before your own `submit` handlers run, so they see `event.defaultPrevented`. It marks every invalid control with `.is-invalid` and `aria-invalid="true"`, and adds the message the stylesheet shows for it to its `aria-describedby` while it stays invalid, so a screen reader reads the error with the field. Then it moves focus to the first invalid control, as the browser does. Under `data-coreui-validate="valid"` the valid controls get `.is-valid`. The state follows the corrections the user makes until the form is reset. It is read again on every `input` and `change` event of the form, so a field you disable in a `change` listener of one of its controls loses the state at once, and a field you disable at another moment loses it with the next of these events. The message can follow the control, its frame or an element around it that carries `.is-invalid`, or sit in the `.form-field` around a check, a radio, a switch, an input group or a frame. A message placed where the stylesheet does not show it for the control can be named in `data-coreui-invalid-feedback` on the control, and a message with the `hidden` attribute is left out, so a field can keep one message per kind of error and show the one that applies. A [multi select](https://coreui.io/bootstrap/docs/forms/multi-select/#validation), a [chip input](https://coreui.io/bootstrap/docs/forms/chip-input/#validation), a [combobox](https://coreui.io/bootstrap/docs/forms/combobox/#validation), an [OTP input](https://coreui.io/bootstrap/docs/forms/otp-input/#validation), a [date input](https://coreui.io/bootstrap/docs/forms/date-input/#validation), a time input and the pickers built on them show the state themselves, on their frame and on what takes the focus, and the plugin leaves the hidden field that carries their value to them; an [autocomplete](https://coreui.io/bootstrap/docs/forms/autocomplete/#validation) does the same with its input, a [range slider](https://coreui.io/bootstrap/docs/forms/range-slider/#validation) with its handles, and a [rating](https://coreui.io/bootstrap/docs/forms/rating/#validation) with its radios; a date or time field, a chip input, an OTP input, an autocomplete, a range slider and a rating read `data-coreui-invalid-feedback` from their own element, and a combobox from its toggle.

Custom feedback styles apply custom colors, borders and focus styles to communicate feedback.

```html
<form class="row g-4" data-coreui-validate="valid" novalidate>
  <div class="col-md-4 form-field">
    <label for="validationCustom01" class="form-label">First name</label>
    <input type="text" class="form-control" id="validationCustom01" value="Mark" required>
    <div class="valid-feedback">
      Looks good!
    </div>
  </div>
  <div class="col-md-4 form-field">
    <label for="validationCustom02" class="form-label">Last name</label>
    <input type="text" class="form-control" id="validationCustom02" value="Otto" required>
    <div class="valid-feedback">
      Looks good!
    </div>
  </div>
  <div class="col-md-4">
    <label for="validationCustomUsername" class="form-label">Username</label>
    <div class="form-field">
      <div class="input-group">
        <span class="input-group-text" id="inputGroupPrepend">@</span>
        <input type="text" class="form-control" id="validationCustomUsername" aria-describedby="inputGroupPrepend" required>
      </div>
      <div class="invalid-feedback">
        Please choose a username.
      </div>
    </div>
  </div>
  <div class="col-md-6 form-field">
    <label for="validationCustom03" class="form-label">City</label>
    <input type="text" class="form-control" id="validationCustom03" required>
    <div class="invalid-feedback">
      Please provide a valid city.
    </div>
  </div>
  <div class="col-md-3 form-field">
    <label for="validationCustom04" class="form-label">State</label>
    <select class="form-control" id="validationCustom04" required>
      <option selected disabled value="">Choose...</option>
      <option>...</option>
    </select>
    <div class="invalid-feedback">
      Please select a valid state.
    </div>
  </div>
  <div class="col-md-3 form-field">
    <label for="validationCustom05" class="form-label">Zip</label>
    <input type="text" class="form-control" id="validationCustom05" required>
    <div class="invalid-feedback">
      Please provide a valid zip.
    </div>
  </div>
  <div class="col-12">
    <div class="form-field">
      <input class="check" type="checkbox" value="" id="invalidCheck" required>
      <label for="invalidCheck">
        Agree to terms and conditions
      </label>
      <div class="invalid-feedback">
        You must agree before submitting.
      </div>
    </div>
  </div>
  <div class="col-12">
    <button class="btn-solid theme-primary" type="submit">Submit form</button>
  </div>
</form>
```

## Browser defaults

Not interested in custom validation feedback messages or writing JavaScript to change form behaviors? All good, you can use the browser defaults. Try submitting the form below. Depending on your browser and OS, you'll see a slightly different style of feedback.

While these feedback styles cannot be styled with CSS, you can still customize the feedback text through JavaScript.

```html
<form class="row g-4">
  <div class="col-md-4">
    <label for="validationDefault01" class="form-label">First name</label>
    <input type="text" class="form-control" id="validationDefault01" value="Mark" required>
  </div>
  <div class="col-md-4">
    <label for="validationDefault02" class="form-label">Last name</label>
    <input type="text" class="form-control" id="validationDefault02" value="Otto" required>
  </div>
  <div class="col-md-4">
    <label for="validationDefaultUsername" class="form-label">Username</label>
    <div class="input-group">
      <span class="input-group-text" id="inputGroupPrepend2">@</span>
      <input type="text" class="form-control" id="validationDefaultUsername"  aria-describedby="inputGroupPrepend2" required>
    </div>
  </div>
  <div class="col-md-6">
    <label for="validationDefault03" class="form-label">City</label>
    <input type="text" class="form-control" id="validationDefault03" required>
  </div>
  <div class="col-md-3">
    <label for="validationDefault04" class="form-label">State</label>
    <select class="form-control" id="validationDefault04" required>
      <option selected disabled value="">Choose...</option>
      <option>...</option>
    </select>
  </div>
  <div class="col-md-3">
    <label for="validationDefault05" class="form-label">Zip</label>
    <input type="text" class="form-control" id="validationDefault05" required>
  </div>
  <div class="col-12">
    <div class="form-field">
      <input class="check" type="checkbox" value="" id="invalidCheck2" required>
      <label for="invalidCheck2">
        Agree to terms and conditions
      </label>
    </div>
  </div>
  <div class="col-12">
    <button class="btn-solid theme-primary" type="submit">Submit form</button>
  </div>
</form>
```

## Server side

We recommend using client-side validation, but in case you require server-side validation, you can indicate invalid and valid form fields with `.is-invalid` and `.is-valid`. Note that `.invalid-feedback` is also supported with these classes.

For invalid fields, ensure that the invalid feedback/error message is associated with the relevant form field using `aria-describedby` (noting that this attribute allows more than one `id` to be referenced, in case the field already points to additional form text).

In a form the [form plugin](#usage) validates, a `.is-invalid` or `.is-valid` you set on a control stays: the plugin leaves that control's classes to you until you remove yours, and only adds and removes its own. Next to another state class you set, such as a state you [added to `$validation-states`](#sass-maps), the plugin adds no `.is-valid`, and adds `.is-invalid` only while the value blocks the submit.

Under `data-coreui-validate="valid"`, a control you mark with `.is-invalid`, or with a state you [added to `$validation-states`](#sass-maps), shows only the message of that state, in its colour, also when the browser finds its value valid.

For a validated input group, wrap the group in a [`.form-field`](https://coreui.io/bootstrap/docs/forms/field/) and place the feedback outside the group, so it renders under the whole frame.

A [form component](#form-components) takes a state the server rendered from `data-coreui-validation-state="invalid"` on its element, not from a class there. The stylesheet does not read that attribute, so the state and its message appear when the component starts: on `DOMContentLoaded` for a chip input and a chip filter, and on the `load` event of the window for the others.

```html
<form class="row g-4">
  <div class="col-md-4 form-field">
    <label for="validationServer01" class="form-label">First name</label>
    <input type="text" class="form-control is-valid" id="validationServer01" value="Mark" required>
    <div class="valid-feedback">
      Looks good!
    </div>
  </div>
  <div class="col-md-4 form-field">
    <label for="validationServer02" class="form-label">Last name</label>
    <input type="text" class="form-control is-valid" id="validationServer02" value="Otto" required>
    <div class="valid-feedback">
      Looks good!
    </div>
  </div>
  <div class="col-md-4">
    <label for="validationServerUsername" class="form-label">Username</label>
    <div class="form-field">
      <div class="input-group">
        <span class="input-group-text" id="inputGroupPrepend3">@</span>
        <input type="text" class="form-control is-invalid" id="validationServerUsername" aria-describedby="inputGroupPrepend3 validationServerUsernameFeedback" required>
      </div>
      <div id="validationServerUsernameFeedback" class="invalid-feedback">
        Please choose a username.
      </div>
    </div>
  </div>
  <div class="col-md-6 form-field">
    <label for="validationServer03" class="form-label">City</label>
    <input type="text" class="form-control is-invalid" id="validationServer03" aria-describedby="validationServer03Feedback" required>
    <div id="validationServer03Feedback" class="invalid-feedback">
      Please provide a valid city.
    </div>
  </div>
  <div class="col-md-3 form-field">
    <label for="validationServer04" class="form-label">State</label>
    <select class="form-control is-invalid" id="validationServer04" aria-describedby="validationServer04Feedback" required>
      <option selected disabled value="">Choose...</option>
      <option>...</option>
    </select>
    <div id="validationServer04Feedback" class="invalid-feedback">
      Please select a valid state.
    </div>
  </div>
  <div class="col-md-3 form-field">
    <label for="validationServer05" class="form-label">Zip</label>
    <input type="text" class="form-control is-invalid" id="validationServer05" aria-describedby="validationServer05Feedback" required>
    <div id="validationServer05Feedback" class="invalid-feedback">
      Please provide a valid zip.
    </div>
  </div>
  <div class="col-12">
    <div class="form-field">
      <input class="check is-invalid" type="checkbox" value="" id="invalidCheck3" aria-describedby="invalidCheck3Feedback" required>
      <label for="invalidCheck3">
        Agree to terms and conditions
      </label>
      <div id="invalidCheck3Feedback" class="invalid-feedback">
        You must agree before submitting.
      </div>
    </div>
  </div>
  <div class="col-12">
    <button class="btn-solid theme-primary" type="submit">Submit form</button>
  </div>
</form>
```

## Form components

A [multi select](https://coreui.io/bootstrap/docs/forms/multi-select/#validation), a [chip input](https://coreui.io/bootstrap/docs/forms/chip-input/#validation), a [combobox](https://coreui.io/bootstrap/docs/forms/combobox/#validation), an [OTP input](https://coreui.io/bootstrap/docs/forms/otp-input/#validation), a [date input](https://coreui.io/bootstrap/docs/forms/date-input/#validation), a [time input](https://coreui.io/bootstrap/docs/forms/time-input/#validation) and the pickers built on them keep their value in a native field laid invisibly over the component. That field carries the `name`, takes part in the browser's validation and hands the focus to the component when the browser points at it. An [autocomplete](https://coreui.io/bootstrap/docs/forms/autocomplete/#validation) validates its own input, a [range slider](https://coreui.io/bootstrap/docs/forms/range-slider/#validation) its handles, and a [rating](https://coreui.io/bootstrap/docs/forms/rating/#validation) its radios. Each of these components shows one validation state, on its frame and on what takes the focus, and decides it in this order:

1. its own error, such as a date outside `minDate` and `maxDate`. A date, time or range the field rejects (outside `minDate` and `maxDate`, in `disabledDates`, a day, a week or an hour that does not exist, or an end before the start) blocks the submit, whether the field is required or not, through a hidden control without a name that sits before the value field and carries the browser's own message for the limit, as a native `<input type="date">` with `min` and `max` does; for a disabled date, which a native field cannot have, it carries `disabledDateMessage` of the field (`'This date is not available.'`), and for a date that does not exist `invalidDateMessage` (`'This date does not exist.'`). The field shows this error at once, in any form, as it always did; a disabled or read-only field, which the browser does not validate, neither shows nor blocks it;
2. the state you give it;
3. the state a validation reports for its field: a submit, the [form plugin](#usage), or your own `checkValidity()` or `reportValidity()` call. It shows where a native field next to the component shows the error as well: in a form with `data-coreui-validate` and in a form the form plugin validated, which mark the native fields. It also shows for a component outside a form. In any other form a blocked submit gives the component what it gives a native field, the browser's message and the focus, without a state class, a message or `aria-invalid`. The component reads the form each time it draws its state, so `data-coreui-validate` that you add before a validation counts for it;
4. `:user-invalid` or `:user-valid` of its field, in a form with `data-coreui-validate`.

A component the browser leaves out of validation, because it is disabled, read-only or inside a disabled `<fieldset>`, shows only the state you give it, as a native field stops matching `:invalid` and `:user-invalid`. Its own error and the error a validation reported come back once it takes part again, without a new validation.

Each date or time field adds one control without a name to `form.elements`, before its value field, and a range adds one for each end. A block can come or go without an `input` event reaching the form, for example when a native reset puts back a date the field rejects. To follow it, listen to `errorChange.coreui.date-input` or `errorChange.coreui.time-input`, which the field fires when it starts and when it stops rejecting its entry, with the reason in `event.error`, and for the order of a range to its `startDateChange` and `endDateChange` events, reading `isRangeValid()`. For a rejected entry that control is the first target of the form's `invalid` event, and it has no name and no label, so a page that builds its own list of errors from `invalid` events or from `form.elements` should skip controls without a name. A submit your code makes with `form.submit()` skips validation, as it does for native fields, so call `form.checkValidity()` before it.

On a native form reset, these components and a [chip filter](https://coreui.io/bootstrap/docs/forms/chip-filter/) go back to the value they started with a moment after `form.reset()` returns, once the `reset` listeners of the page have run. Until then a field can still hold the value from before the reset, or no value, so do not submit the form or read its data right after `form.reset()`.

Give a state with the `validationState` option, which the HTML the server renders sets with `data-coreui-validation-state`, and change it with `setValidationState()`. The autocomplete, the multi select and the pickers also take the deprecated `invalid` and `valid` options (`data-coreui-invalid`, `data-coreui-valid`). Put the message on the page before you set the state, or call `setValidationState()` once it is there: a message added later, with no change of state, is not linked to the field.

The component does not read `.is-invalid`, `.is-valid` or `aria-invalid` written on its element, at start or later. A state class there is yours, as on a native control: the component neither removes it nor puts it back on dispose. Where the stylesheet paints that element, the class colours the frame and shows the message after it, but the field gets no `aria-invalid` and no linked message, so a screen reader hears nothing. A range slider shows its state on the handles, which a class on the slider element leaves uncoloured. The component draws the class of its own state only on a frame that does not already carry it, and takes off only a class it drew. The one exception: a class you write on a frame that already shows the same state, after the component drew it, comes off with the component's when the state changes and on dispose.

A given state only shows: the state class and, for `'invalid'`, `aria-invalid` and the linked message, which a screen reader reads when the user reaches the field. It does not stop the submit, or a [stepper](https://coreui.io/bootstrap/docs/components/stepper/#checking-a-step-before-moving-on) step that checks its form, since the browser checks only the constraints of the field that carries the value and, in a date or time field, the control that carries the field's own error: a valid value is submitted under a given `'invalid'`, and an empty `required` field keeps blocking under a given `'valid'`, which shows over the reported error. A given state stays until you change it: the user's changes of the value, a native form reset and the methods of the component keep it. Clear it with `setValidationState(null)` once your verdict no longer holds, for example in a `reset` listener on the form, or in the change event of the component, which every change the user makes fires, apart from typing with no option selected in an autocomplete, which fires only `input.coreui.autocomplete` (its [recipe](https://coreui.io/bootstrap/docs/forms/autocomplete/#validation) gives the state while the input holds the rejected text and drops it while it holds another). The component then shows the state of the value at once. The change event also fires on a native reset and on the methods of the component that change the value, as the page of each component lists, so a listener there clears the state on them as well.

```js
const element = document.getElementById('country')
const multiSelect = coreui.MultiSelect.getOrCreateInstance(element)

multiSelect.setValidationState('invalid')

element.addEventListener('change.coreui.multi-select', () => {
  multiSelect.setValidationState(null)
})
```

You can bring your own validation in three ways:

- **Your own rules next to the browser's.** To stop the submit on your own verdict, call `setCustomValidity()` on the field that carries the value, and clear it with `setCustomValidity('')` once the verdict no longer holds, since nothing else removes it. You reach the field through `form.elements`: `form.elements[name]` for a component with one value field, the start and the end of a range by their names, and `form.elements['<name>-0']` for the first handle of a range slider. On a [rating](https://coreui.io/bootstrap/docs/forms/rating/#validation), use the radio that takes the focus: the checked one, or the first one while none is checked. Clear or move the validity in an `input` listener you add to the form with `{ capture: true }`: the components send `input` from that field when the user changes the value, apart from the two cases below, and a listener in the capture phase runs before the component reads the field, so the submit passes and the component drops the error at once. An autocomplete changes its input without `input` when the user picks an option or uses the cleaner, or when it empties the field on <kbd>Escape</kbd> or on leaving it with `allowOnlyDefinedOptions`, so listen to its `change.coreui.autocomplete` and `input.coreui.autocomplete` as well; a rating with `allowClear` takes the star off with only `change.coreui.rating`. After those events the autocomplete or the rating can keep showing the error until the user changes the value again or the focus leaves it. A field the user cannot reach, such as one in a hidden tab or a collapsed section, still blocks while the browser has nowhere to show its message, so clear the validity of a field you hide. Give a state as well when the component should show your verdict before a validation runs. A given state and a validity you set are cleared the same way, by you, so clear both in the same listener.
- **Taking the whole result over.** Call `preventDefault()` on `validate.coreui.form` and keep `event.isValid`, as [handling the result yourself](#handling-the-result-yourself) shows. No field is reported then, so the components show only `:user-invalid` or `:user-valid` of their field, as a plain field in the same form does after a submit attempt.
- **Showing the errors.** A `checkValidity()` or `reportValidity()` call reports every invalid field, and each component marks itself in a form with `data-coreui-validate`, in a form the form plugin validated, and outside a form, so make that call there only when the page shows the errors. In any other form, `reportValidity()` gives a component what it gives a native field: the browser's message and the focus.

The component links and shows its invalid feedback, the `.invalid-feedback` after it or the elements named in `data-coreui-invalid-feedback`, and never the text you pass to `setCustomValidity()`. The browser shows that text only in its own message bubble, which a form with `novalidate` does not show, and the [form plugin](#usage) reads it out only for a field without invalid feedback, when the focus stays where it is or no field can take it. Keep the feedback element next to the component.

Nothing announces a given state or a refused submit by itself. When the browser or the form plugin refuses a submit, the focus moves to the first invalid field. Where the errors a validation reports are shown, as the third step of the order above lists, the field is described by its message, and a screen reader reads that message there; in any other form only the browser's own message is given. A page that refuses a submit in its own handler should do the same: call `form.elements[name].focus()`, which every component hands to the element the user works in (a section of a date field, the toggle of a combobox, a chip, a slot of an OTP input, the search of a multi select), or tell the user why with [`announce()`](https://coreui.io/bootstrap/docs/accessibility/screen-readers/#announcing-messages). A component without a `name`, or a chip input built with `create: false`, has no field in `form.elements`; focus the element the user works in instead.

## Supported elements

Validation styles are available for the following form controls and components:

- `<input />`s and `<textarea>`s with `.form-control` (including up to one `.form-control` in input groups)
- `<select>`s with `.form-control`
- checkboxes, radios and switches with `.check`, `.radio` or `.switch`, laid out by a [`.form-field`](https://coreui.io/bootstrap/docs/forms/field/)

```html
<form>
  <div class="mb-4 form-field">
    <label for="validationTextarea" class="form-label">Textarea</label>
    <textarea class="form-control is-invalid" id="validationTextarea" placeholder="Required example textarea" required aria-describedby="validationTextareaFeedback"></textarea>
    <div id="validationTextareaFeedback" class="invalid-feedback">
      Please enter a message in the textarea.
    </div>
  </div>

  <div class="form-field mb-4">
    <input type="checkbox" class="check is-invalid" id="validationFormCheck1" required aria-describedby="validationFormCheck1Feedback">
    <label for="validationFormCheck1">Check this checkbox</label>
    <div id="validationFormCheck1Feedback" class="invalid-feedback">Example invalid feedback text</div>
  </div>

  <div class="form-field">
    <input type="radio" class="radio is-invalid" id="validationFormCheck2" name="radio-stacked" required>
    <label for="validationFormCheck2">Toggle this radio</label>
  </div>
  <div class="form-field mb-4">
    <input type="radio" class="radio is-invalid" id="validationFormCheck3" name="radio-stacked" required aria-describedby="validationFormCheck3Feedback">
    <label for="validationFormCheck3">Or toggle this other radio</label>
    <div id="validationFormCheck3Feedback" class="invalid-feedback">More example invalid feedback text</div>
  </div>

  <div class="form-field mb-4">
    <input type="checkbox" class="switch is-invalid" role="switch" id="validationSwitch" required aria-describedby="validationSwitchFeedback">
    <label for="validationSwitch">Accept the terms</label>
    <div id="validationSwitchFeedback" class="invalid-feedback">You must accept before submitting.</div>
  </div>
  <div class="mb-4 form-field">
    <select class="form-control is-invalid" required aria-label="select example" aria-describedby="validationSelectFeedback">
      <option value="">Open this select menu</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </select>
    <div id="validationSelectFeedback" class="invalid-feedback">Example invalid select feedback</div>
  </div>

  <div class="mb-4 form-field">
    <input type="file" class="form-control is-invalid" aria-label="file example" required aria-describedby="validationFileFeedback">
    <div id="validationFileFeedback" class="invalid-feedback">Example invalid form file feedback</div>
  </div>

  <div class="mb-4">
    <button class="btn-solid theme-primary" type="submit" disabled>Submit form</button>
  </div>
</form>
```

## Tooltips

If your form layout allows it, you can swap the `.{valid|invalid}-feedback` classes for `.{valid|invalid}-tooltip` classes to display validation feedback in a styled tooltip. Be sure to have a parent with `position: relative` on it for tooltip positioning. In the example below, our column classes have this already, but your project may require an alternative setup.

```html
<form class="row g-4" data-coreui-validate="valid" novalidate>
  <div class="col-md-4 position-relative form-field">
    <label for="validationTooltip01" class="form-label">First name</label>
    <input type="text" class="form-control" id="validationTooltip01" value="Mark" required>
    <div class="valid-tooltip">
      Looks good!
    </div>
  </div>
  <div class="col-md-4 position-relative form-field">
    <label for="validationTooltip02" class="form-label">Last name</label>
    <input type="text" class="form-control" id="validationTooltip02" value="Otto" required>
    <div class="valid-tooltip">
      Looks good!
    </div>
  </div>
  <div class="col-md-4 position-relative">
    <label for="validationTooltipUsername" class="form-label">Username</label>
    <div class="form-field">
      <div class="input-group">
        <span class="input-group-text" id="validationTooltipUsernamePrepend">@</span>
        <input type="text" class="form-control" id="validationTooltipUsername" aria-describedby="validationTooltipUsernamePrepend" required>
      </div>
      <div class="invalid-tooltip">
        Please choose a unique and valid username.
      </div>
    </div>
  </div>
  <div class="col-md-6 position-relative form-field">
    <label for="validationTooltip03" class="form-label">City</label>
    <input type="text" class="form-control" id="validationTooltip03" required>
    <div class="invalid-tooltip">
      Please provide a valid city.
    </div>
  </div>
  <div class="col-md-3 position-relative form-field">
    <label for="validationTooltip04" class="form-label">State</label>
    <select class="form-control" id="validationTooltip04" required>
      <option selected disabled value="">Choose...</option>
      <option>...</option>
    </select>
    <div class="invalid-tooltip">
      Please select a valid state.
    </div>
  </div>
  <div class="col-md-3 position-relative form-field">
    <label for="validationTooltip05" class="form-label">Zip</label>
    <input type="text" class="form-control" id="validationTooltip05" required>
    <div class="invalid-tooltip">
      Please provide a valid zip.
    </div>
  </div>
  <div class="col-12">
    <button class="btn-solid theme-primary" type="submit">Submit form</button>
  </div>
</form>
```

## Usage

### Via data attributes

A form with both `data-coreui-validate` and `novalidate` is validated on submit with no code of your own:

```html
<form data-coreui-validate novalidate>
  <input class="form-control" id="email" type="email" required>
  <div class="invalid-feedback">Enter an email address.</div>
</form>
```

Without `novalidate` the browser validates the form itself, and without `data-coreui-validate` the plugin leaves the form alone.

### Via JavaScript

Validate a form without submitting it, for example before saving a draft:

```js
const form = coreui.Form.getOrCreateInstance('#signupForm')

if (form.validate()) {
  saveDraft()
}
```

### Handling the result yourself

Every validation triggers `validate.coreui.form` first, with `event.isValid` telling whether every control passed. A validity the handler sets with `setCustomValidity()`, for example when two passwords differ, counts for the rest of the validation. A submit from a button with `formnovalidate` is not validated, as with the browser's own validation. A handler that moves focus, for example to an error summary, keeps it there; the plugin still marks the controls and stops an invalid submit. A handler that calls `preventDefault()` takes the whole result over: the plugin then neither stops the submit, nor marks the controls, nor moves focus, so stop an invalid submit in your own `submit` handler. Keep `event.isValid` for that rather than calling `checkValidity()`: the call reports every invalid control again, and the components that follow those reports, such as the multi select or the date fields, then show their error.

```js
const form = document.getElementById('signupForm')
let isValid = true

form.addEventListener('validate.coreui.form', event => {
  event.preventDefault()
  isValid = event.isValid
  showErrorSummary(form, isValid)
})

form.addEventListener('submit', event => {
  if (!isValid) {
    event.preventDefault()
  }
})
```

### Methods

| Method | Description |
| --- | --- |
| `dispose()` | Removes the validation state the plugin added, as `reset()` does, and destroys the instance. |
| `getInstance(element)` | Retrieves the Form instance of a `<form>` element. |
| `getOrCreateInstance(element)` | Retrieves the Form instance of a `<form>` element, or creates one. |
| `reset()` | Removes the classes, `aria-invalid` and `aria-describedby` ids the plugin added and stops following the user's corrections. Resetting the form does the same. The [form components](#form-components) keep showing an error a validation reported until their value is valid or the form is reset, as long as the form has `data-coreui-validate`. In a form without it they keep showing that error until their value next changes, also to a value that is still invalid, or the form is reset; leaving the component does not take it off. |
| `validate()` | Validates the form as a submit does, including the focus move, and returns whether it is valid. |

### Events

| Event | Description |
| --- | --- |
| `validate.coreui.form` | Fired when the form is validated, on submit or by `validate()`, before the plugin shows the result. `event.isValid` tells whether every control passed; `preventDefault()` leaves the result to you. |

## Accessibility

With the form plugin (`data-coreui-validate` on a form with `novalidate`), a failed submit:

- sets `aria-invalid="true"` on every invalid control and adds the `id` of its invalid feedback to its `aria-describedby`, keeping the ids the page set; the next validation takes both off a control that is valid again;
- moves focus to the first invalid control that can take it. When focus is already there, or no invalid control can take focus, its message is announced in the page's live region instead.

With the browser's own validation (no `novalidate`), the browser shows and reads its own messages. For server-side feedback (`.is-invalid` in the markup), associate the message with the field through `aria-describedby` yourself, as described in [Server side](#server-side). A [form component](#form-components) does that for a state given with `data-coreui-validation-state`, not for a class.

## Customizing

Validation states can be customized via Sass with the `$validation-states` map. Located in our `scss/mixins/_form-validation.scss` file, this Sass map pairs each state name to a theme color name and is how we generate the default `valid`/`invalid` validation states. While no other states are supported by browsers, those using custom styles can easily add more complex form feedback.

### Sass maps

This is the validation Sass map from `scss/mixins/_form-validation.scss`. Override or extend this to generate different or additional states.

```scss
$validation-states: () !default;
// stylelint-disable-next-line scss/dollar-variable-default
$validation-states: defaults(
  (
    "valid": "success",
    "invalid": "danger",
  ),
  $validation-states
);
```

Each key in the map is a validation state name (e.g., `"valid"`) and the value is a theme color name (e.g., `"success"`). All styling is derived from the theme color's CSS custom properties. Entries you pass through `with ()` are merged on top of the built-in states, so adding a state keeps `valid` and `invalid`. A state takes part in the rules that keep the success of `:user-valid` away only as a key of this map, so add it here rather than calling the mixins alone:

```scss
@use "@coreui/coreui-pro/scss/coreui" with (
  $validation-states: (
    "warning": "warning",
  )
);
```

### Sass mixins

Two mixins are combined together, through our [loop](#sass-loops), to generate our form validation feedback styles.

```scss
@mixin form-validation-state-selector($state) {
  @if $state == "invalid" {
    [data-coreui-validate] #{if(sass(&): "&"; else: "")}:user-invalid,
    #{if(sass(&): "&"; else: "")}.is-#{$state} {
      @content;
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] #{if(sass(&): "&"; else: "")}:user-valid:where(:not(#{form-validation-given-states()})),
    #{if(sass(&): "&"; else: "")}.is-#{$state} {
      @content;
    }
  } @else {
    #{if(sass(&): "&"; else: "")}.is-#{$state} {
      @content;
    }
  }
}
```

```scss
@mixin form-validation-state(
  $state,
  $theme,
  $color: var(--cui-#{$theme}-fg),
  $tooltip-color: var(--cui-#{$theme}-contrast),
  $focus-ring-color: var(--cui-#{$theme}-focus-ring),
  $border-color: var(--cui-#{$theme}-fg)
) {
  $feedback: ":is(.#{$state}-feedback, .#{$state}-tooltip)";
  $given: ".is-invalid";
  @if $state == "valid" {
    $given: form-validation-given-states();
  }
  $without-error: ":not(#{$given}, :has(#{$given}, > :user-invalid, > .form-floating > :user-invalid))";
  $otp-state: ".otp:is(.is-#{$state}, :has(> .is-#{$state}))";
  $range-without-error: "";
  $floating: ".form-floating:not(.input-group *, .form-control-group *)";
  $frame-given: (".is-#{$state}", ":has(> .form-control.is-#{$state})", ":has(> .form-floating > .form-control.is-#{$state})");
  $frame-reported: ();
  $frame-reported-scope: null;

  @if $state == "invalid" {
    $frame-reported-scope: "[data-coreui-validate]";
    $frame-reported: (":has(> .form-control:user-invalid)", ":has(> .form-floating > .form-control:user-invalid)", ":not(.chip-input):has(> select:user-invalid)");
  } @else if $state == "valid" {
    $frame-reported-scope: "[data-coreui-validate~=\"valid\"]";
    $frame-reported: ("#{$without-error}:has(> .form-control:user-valid)", "#{$without-error}:has(> .form-floating > .form-control:user-valid)", ":not(.chip-input)#{$without-error}:has(> select:user-valid)");
  }

  $raised-frame: selector.nest(".input-group", "> .form-control-group:not(:focus-within)");
  $raised-frames: selector.append($raised-frame, $frame-given);

  @if $frame-reported-scope {
    $raised-frames: list.join($raised-frames, selector.nest($frame-reported-scope, selector.append($raised-frame, $frame-reported)), comma);
  }

  @if $state != "invalid" {
    $otp-state: "#{$otp-state}:not(.is-invalid, :has(> .is-invalid))";
    $range-without-error: ":not(.is-invalid)";
    $floating: "#{$floating}#{$without-error}";
  }

  .#{$state}-feedback {
    @include tokens($form-feedback-tokens);

    display: none;
    width: 100%;
    margin-top: var(--cui-form-feedback-margin-top);
    font-size: var(--cui-form-feedback-font-size);
    font-style: var(--cui-form-feedback-font-style, inherit);
    color: $color;
    overflow-wrap: anywhere;
  }

  // More specific to override base tooltip styles
  .tooltip.#{$state}-tooltip,
  .#{$state}-tooltip {
    @include tokens($form-feedback-tokens);

    position: absolute;
    top: 100%;
    z-index: 5;
    display: none;
    max-width: 100%; // Contain to parent when possible
    padding: var(--cui-tooltip-padding-y, var(--cui-form-feedback-tooltip-padding-y)) var(--cui-tooltip-padding-x, var(--cui-form-feedback-tooltip-padding-x));
    margin-top: .1rem;
    font-size: var(--cui-tooltip-font-size, var(--cui-form-feedback-tooltip-font-size));
    line-height: var(--cui-form-feedback-tooltip-line-height, inherit);
    color: $tooltip-color;
    overflow-wrap: anywhere;
    background-color: var(--cui-#{$theme}-bg);
    opacity: 1;
    @include border-radius(var(--cui-tooltip-border-radius, var(--cui-form-feedback-tooltip-border-radius)));
  }

  // Generic sibling feedback display — works for .form-control, .form-range,
  // and any element where feedback is a direct sibling.
  @include form-validation-state-selector($state) {
    ~ #{$feedback} {
      display: block;
    }
  }

  // Form control
  .form-control {
    @include form-validation-state-selector($state) {
      --cui-control-border-color: #{$border-color};
      --cui-control-focus-border-color: #{$border-color};

      &:focus,
      &.form-date-time:focus-within {
        &:not(.form-control-group .form-control) {
          @include focus-ring(true, $color: $focus-ring-color);
        }
      }
    }
  }

  // stylelint-disable selector-no-qualifying-type
  select.form-control,
  .form-control-caret,
  .form-select {
    @include form-validation-state-selector($state) {
      --cui-control-border-color: #{$border-color};
      --cui-control-focus-border-color: #{$border-color};

      &:focus:not(.form-control-group .form-control) {
        @include focus-ring(true, $color: $focus-ring-color);
      }
    }
  }
  // stylelint-enable selector-no-qualifying-type

  // Checkbox — control-level styling (border, checked bg, focus ring).
  .check {
    @include form-validation-state-selector($state) {
      --cui-check-border: var(--cui-border-width) solid #{$border-color};
      --cui-check-checked-bg: var(--cui-#{$theme}-bg);
      --cui-check-checked-border-color: var(--cui-#{$theme}-bg);

      &:checked,
      &:indeterminate {
        background-color: var(--cui-check-checked-bg);
        border-color: var(--cui-check-checked-border-color);

        &::before {
          background-color: var(--cui-#{$theme}-contrast);
        }
      }

      &:focus-visible {
        @include focus-ring(true, $color: $focus-ring-color);
      }
    }
  }

  // Radio — control-level styling.
  .radio {
    @include form-validation-state-selector($state) {
      --cui-radio-border: var(--cui-border-width) solid #{$border-color};
      --cui-radio-checked-bg: var(--cui-#{$theme}-bg);
      --cui-radio-checked-border-color: var(--cui-#{$theme}-bg);

      &:checked {
        background-color: var(--cui-radio-checked-bg);
        border-color: var(--cui-radio-checked-border-color);

        &::before {
          background-color: var(--cui-#{$theme}-contrast);
        }
      }

      &:focus-visible {
        @include focus-ring(true, $color: $focus-ring-color);
      }
    }
  }

  // Switch — control-level styling.
  .switch {
    @include form-validation-state-selector($state) {
      --cui-switch-border-color: #{$border-color};
      --cui-switch-checked-bg: var(--cui-#{$theme}-bg);
      --cui-switch-checked-border-color: var(--cui-#{$theme}-bg);

      &:checked {
        background-color: var(--cui-switch-checked-bg);
        border-color: var(--cui-switch-checked-border-color);
      }

      &:focus-visible {
        @include focus-ring(true, $color: $focus-ring-color);
      }
    }
  }

  // Check, radio and switch — label color and feedback display via .form-field:has().
  .form-field:has(:is(.check, .radio, .switch).is-#{$state}) {
    label { color: $color; }

    #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    [data-coreui-validate] .form-field:has(:is(.check, .radio, .switch):user-invalid) {
      label { color: $color; }

      #{$feedback} { display: block; }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] .form-field:not(:has(#{$given}, :user-invalid)):has(:is(.check, .radio, .switch):user-valid) {
      label { color: $color; }

      #{$feedback} { display: block; }
    }
  }

  // The state has to reach the group: a custom property set on the control
  // inside it only inherits downwards, never back up to the frame.
  #{selector.append(".form-control-group", $frame-given)},
  .is-#{$state} > .form-control-group {
    @include form-control-group-validation-state($color, $border-color, $focus-ring-color);
  }

  @if $frame-reported-scope {
    #{selector.nest($frame-reported-scope, selector.append(".form-control-group", $frame-reported))} {
      @include form-control-group-validation-state($color, $border-color, $focus-ring-color);
    }
  }

  .form-control-group:where(.is-#{$state}, :has(> .is-#{$state}), :has(> .form-floating > .is-#{$state})) {
    ~ #{$feedback} { display: block; }
  }

  .form-field:where(:has(.form-control-group.is-#{$state}, .form-control-group > .is-#{$state}, .form-control-group > .form-floating > .is-#{$state})) {
    #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    [data-coreui-validate] {
      .form-control-group:has(> :user-invalid),
      .form-control-group:has(> .form-floating > :user-invalid) {
        ~ #{$feedback} { display: block; }
      }

      .form-field:has(.form-control-group > :user-invalid),
      .form-field:has(.form-control-group > .form-floating > :user-invalid) {
        #{$feedback} { display: block; }
      }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] {
      .form-control-group#{$without-error}:has(> .form-control:user-valid),
      .form-control-group#{$without-error}:has(> .form-floating > .form-control:user-valid),
      .form-control-group:not(.chip-input)#{$without-error}:has(> select:user-valid) {
        ~ #{$feedback} { display: block; }
      }

      .form-field:not(:has(#{$given}, :user-invalid)):has(.form-control-group > .form-control:user-valid),
      .form-field:not(:has(#{$given}, :user-invalid)):has(.form-control-group > .form-floating > .form-control:user-valid),
      .form-field:not(:has(#{$given}, :user-invalid)):has(.form-control-group:not(.chip-input) > select:user-valid) {
        #{$feedback} { display: block; }
      }
    }

    #{selector.append(".combobox-toggle", $given)},
    #{selector.append(".form-control-group", $given)},
    .form-control-group:has(#{$given}),
    [data-coreui-validate] .form-control-group:has(:user-invalid) {
      ~ #{$feedback} { display: none; }
    }

    .form-field:has(#{selector.append(".form-control-group", $given)}),
    .form-field:has(#{selector.nest(".form-control-group", $given)}),
    [data-coreui-validate] .form-field:has(.form-control-group :user-invalid) {
      #{$feedback} { display: none; }
    }
  }

  // Range — the validation class lives on .form-range-input, while feedback sits outside
  // the .form-range wrapper, so we use :has() to toggle it.
  .form-range-input#{$range-without-error},
  input.form-range#{$range-without-error} {
    @include form-validation-state-selector($state) {
      --cui-theme-bg: var(--cui-#{$theme}-bg);

      &::-webkit-slider-thumb { background: var(--cui-#{$theme}-bg); }
      &::-moz-range-thumb { background: var(--cui-#{$theme}-bg); }

      &:focus-visible {
        &::-webkit-slider-thumb {
          @include focus-ring(true, $color: $focus-ring-color);
        }
        &::-moz-range-thumb {
          @include focus-ring(true, $color: $focus-ring-color);
        }
      }
    }
  }

  .form-range-input#{$range-without-error} {
    @include form-validation-state-selector($state) {
      @at-root .form-range-thumb:has(> :is(#{&})) {
        --cui-theme-bg: var(--cui-#{$theme}-bg);
        background: var(--cui-#{$theme}-bg);

        &:has(> :focus-visible) {
          @include focus-ring(true, $color: $focus-ring-color);
        }
      }

      @at-root .form-range:has(> .form-range-thumb > :is(#{&}))::before {
        --cui-theme-bg: var(--cui-#{$theme}-bg);
      }
    }
  }

  .form-range:has(.form-range-input.is-#{$state}) {
    ~ #{$feedback} { display: block; }
  }

  // Floating label feedback follows the wrapper that contains the control.
  #{$floating}:has(> :where(.form-control, .form-select).is-#{$state}) {
    ~ #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    [data-coreui-validate] #{$floating}:has(> :where(.form-control, .form-select):user-invalid) {
      ~ #{$feedback} { display: block; }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] #{$floating}:has(> :where(.form-control, .form-select):user-valid) {
      ~ #{$feedback} { display: block; }
    }
  }

  .rating.is-#{$state} .rating-item {
    --cui-theme-focus-ring: #{$focus-ring-color};
  }

  // Input group — feedback lives outside the input-group in the parent
  // .form-field, so we use :has() to toggle display.
  .form-field:where(:has(.input-group .form-control.is-#{$state}, .input-group .form-select.is-#{$state})) {
    #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    // stylelint-disable-next-line selector-max-class
    [data-coreui-validate] .form-field:has(.input-group .form-control:user-invalid, .input-group .form-select:user-invalid) {
      #{$feedback} { display: block; }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] .form-field:not(:has(#{$given}, :user-invalid)):has(.input-group .form-control:user-valid, .input-group .form-select:user-valid) {
      #{$feedback} { display: block; }
    }
  }

  .input-group {
    // stylelint-disable-next-line selector-max-class
    > :is(.autocomplete, .date-picker, .time-picker, .multi-select, .form-floating):not(:focus-within),
    > :is(.form-control, .form-select):not(:focus) {
      @include form-validation-state-selector($state) {
        @if $state == "invalid" {
          z-index: 4;
        } @else {
          z-index: 3;
        }
      }
    }
  }

  #{$raised-frames} {
    @if $state == "invalid" {
      z-index: 4;
    } @else {
      z-index: 3;
    }
  }

  #{$otp-state} {
    @include otp-validation-state($border-color, $focus-ring-color);

    ~ #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    [data-coreui-validate] .otp:has(> .otp-input:user-invalid) {
      @include otp-validation-state($border-color, $focus-ring-color);

      ~ #{$feedback} { display: block; }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] .otp#{$without-error}:has(> .otp-input:user-valid) {
      @include otp-validation-state($border-color, $focus-ring-color);

      ~ #{$feedback} { display: block; }
    }
  }
}
```

### Sass loops

Used to iterate over `$validation-states` map values to generate our validation styles. Any modifications to the above Sass map will be reflected in your compiled CSS via this loop.

```scss
@each $state, $theme in $validation-states {
  @include form-validation-state($state, $theme);
}
```

# Angular Form Validation

> Give users actionable feedback with HTML5 form validation, via browser default behaviors or custom styles, and Angular Forms Validation.

## Custom styles

For custom CoreUI form validation messages, add the `novalidate` attribute to your `form`. This disables the
browser default feedback tooltips but keeps access to the form validation APIs in JavaScript. Try to submit the form
below. Our JavaScript intercepts the submit button and relays feedback to you. The `:invalid` and `:valid` styles then
apply to your form controls.

Custom feedback styles apply custom colors, borders, focus styles, and background icons to communicate feedback.

Screen readers do not get these styles: an empty required field shown in red is not announced as invalid. To announce
errors, set `valid` on the fields, as in the server-side example.

## Browser defaults

To skip custom feedback messages and JavaScript that changes form behavior, use the browser defaults with
`ngNativeValidate`. Try submitting the form below. The feedback style differs slightly by browser and OS.

These feedback styles cannot be styled with CSS, but you can still customize the feedback text through JavaScript.

## Server side

We recommend client-side validation. If you require server-side validation, mark form fields as invalid or valid with
the `valid` boolean property.

For invalid fields, associate the feedback/error message with its form field using `aria-describedby`. This attribute
accepts more than one id, in case the field already points to additional form text.

`cFormControl`, `cSelect` and `cFormCheckInput` with `[valid]="false"` also get `aria-invalid="true"`, so screen
readers announce the field as invalid. Button-like, `color` and `hidden` inputs are left to the page. Do not bind
`aria-invalid` on the same field as well. When the state changes, as in the enhanced example below, point
`aria-describedby` at the feedback only while the field is invalid. Feedback hidden with CSS is still read when a field
references it.

Password input, Autocomplete, One-time password, Date picker, Date range picker, Time picker and Multi select set
`aria-invalid="true"` on their fields the same way. Date picker, Date range picker, Time picker and Multi select take
`aria-describedby` on the component and pass it to their own fields. See their Validation sections.

Input group needs an extra `.has-validation` class to fix border radius issues with the `c-form-feedback` element.

## Supported elements

Validation styles are available for the following form controls and components:
- `input cFormControl`
- `select cSelect`
- `c-form-check`

## Tooltips

If your form layout allows it, display validation feedback in a styled tooltip instead of text. The tooltip needs a
parent with `position: relative` for positioning. In the example below, our column classes already have it. Your
project may require an alternative setup.

## Enhanced example

With Angular validators.

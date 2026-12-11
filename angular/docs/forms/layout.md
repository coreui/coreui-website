# Angular Form Layout Component

> Angular form layout options give your forms structure, from inline to horizontal to custom grid implementations.

## Forms

Every group of form fields should reside in a `form` element. CoreUI provides no default styling for the `form`
element, but browsers provide some features by default.

- New to browser forms? See the [MDN form docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form) for
an overview and the complete list of attributes.
- `cButton` defaults to `type="button"`. Set `type="submit"` on the button that submits the form.
- To disable every form element at once, wrap them in a `fieldset` with the `disabled` attribute.

CoreUI applies `display: block` and `width: 100%` to almost all form controls, so forms stack vertically by default.
Use additional classes to vary this layout per form.

## Utilities

[Margin utilities](https://coreui.io/bootstrap/docs/utilities/spacing/) are the easiest way to add structure to forms. They
provide basic grouping of labels, controls, optional form text, and validation messages. We recommend sticking to
`margin-bottom` utilities and one direction throughout the form, for consistency.

## Form grid

Build more complex forms with the grid classes. Use them for layouts that require multiple columns, varied widths, and
additional alignment options.

## Gutters

[Gutter modifier classes](https://coreui.io/angular/docs/layout/gutters/) control the gutter width in both the inline and block
directions.

More complex layouts can also be created with the grid system.

## Horizontal form

Create horizontal forms with the grid. Add the `.row` class to form groups and use the `.col-*-*` classes to set the
width of your labels and controls. Also add `cLabel="col"` to your `label` elements, so they're vertically centered
with their form controls.

You may need margin or padding utilities for exact alignment. For example, we've removed the `padding-top` on our
stacked radio inputs label to better align the text baseline.

## Horizontal form label sizing

Set `sizing="sm"` or `sizing="lg"` on the `cLabel` (on a `label` or `legend`) and on the `cFormControl` to match their
sizes.

## Column sizing

As the previous examples show, you can place any number of `c-col` within a `c-row`. They split the available width
equally. To give some columns more or less space, use specific column classes like `c-col [sm]="7"`. The remaining
columns split the rest equally.

## Auto-sizing

The example below uses a flexbox utility to vertically center the contents. It changes to `c-col xs="auto"`, so each
column takes only the space it needs and sizes itself based on its contents.

You can then remix that with size-specific column classes.

## Inline forms

Use `cRow lg="auto"` with `c-col [xs]="12"` to create horizontal layouts. Gutter modifier classes add gutters in horizontal and vertical
directions. `.align-items-center` aligns the form elements to the middle, so the `c-form-check` aligns properly.

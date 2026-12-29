# Bootstrap 6 Chip Filter

> Bootstrap Chip Filter component for CoreUI — filter chips and choice chips that select values from a fixed list, with keyboard support and form integration.

## Overview

The CoreUI **Bootstrap Chip Filter component** turns a fixed list of chips into filter chips: the user picks one or more values and the selection travels with the form. A selected chip shows a check icon. Single selection gives you choice chips.

- Pick one value or many with the `selectionMode` option.
- Arrow-key navigation, <kbd>Shift</kbd> ranges and <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>A</kbd> in multiple mode.
- Form integration through a hidden field with a configurable `name`, which the browser validates like any field.

Chips in a filter cannot be removed by the user. To show values the user can take away, use a removable [Chip set](https://coreui.io/bootstrap/docs/components/chip-set/#removable-chips), and to let the user type them, use [Chip input](https://coreui.io/bootstrap/docs/forms/chip-input/).

## When to use Chip Filter

Use the Bootstrap Chip Filter component when you need:

- **Filter chips** that narrow a list or search results
- **Choice chips** for picking one option, such as a size
- A compact **multi-value selector** with every option in view, submitted with an HTML form

## Basic example

Add `data-coreui-chip-filter` to the container. Mark the chips that start selected with `data-coreui-selected="true"`; an `active` class in the markup does not select a chip.

```html
<div class="chip-set chip-filter" aria-label="Departments" data-coreui-chip-filter>
  <span class="chip">Design</span>
  <span class="chip" data-coreui-selected="true">Development</span>
  <span class="chip">Marketing</span>
  <span class="chip" data-coreui-selected="true">Sales</span>
</div>
```

## Choice chips

Use `data-coreui-selection-mode="single"` to keep at most one chip selected. Selecting a chip deselects the others.

```html
<div class="chip-set chip-filter" aria-label="Size" data-coreui-chip-filter data-coreui-selection-mode="single">
  <span class="chip" data-coreui-selected="true">Small</span>
  <span class="chip">Medium</span>
  <span class="chip">Large</span>
</div>
```

## Reading the selection

`change.coreui.chip-filter` fires once for each change of the selection, with the selected values in `event.value`.

```html
<div id="chipSelectable" class="chip-set chip-filter" aria-label="Team roles">
  <span class="chip" data-coreui-chip-value="design">Design</span>
  <span class="chip" data-coreui-chip-value="backend">Backend</span>
  <span class="chip" data-coreui-chip-value="qa" data-coreui-selected="true">QA</span>
  <span class="chip" data-coreui-chip-value="devops" data-coreui-selected="true">DevOps</span>
</div>
<p class="form-text mt-3 mb-0">Selected chips: <span id="chipSelectableOutput">None</span></p>
```

## Forms

Give the filter a `name` and its selection is submitted with the form through a hidden `<select multiple>`, one entry per selected chip, as a native `<select multiple>` posts them; read them with `formData.getAll(name)` or as a list on the server. With nothing selected nothing is posted under the name. A `<label for>` pointing at the filter's `id` names it and moves focus to it.

```html
<form class="row g-3" data-coreui-validate novalidate>
  <div class="col-12">
    <label class="form-label" for="chipFilterTopics">Topics</label>
    <div id="chipFilterTopics" class="chip-set chip-filter" data-coreui-chip-filter data-coreui-name="topics" data-coreui-required="true">
      <span class="chip">News</span>
      <span class="chip">Sport</span>
      <span class="chip">Culture</span>
    </div>
    <div class="invalid-feedback">Choose at least one topic.</div>
  </div>
  <div class="col-12">
    <button class="btn-solid theme-primary" type="submit">Submit</button>
  </div>
</form>
```

Add `data-coreui-disabled="true"` to disable the filter, and call `disable()` or `enable()` to change it later; the selection stays. Inside a `<fieldset disabled>` the filter is disabled with the fieldset and follows it when the fieldset is enabled or disabled later, or when the filter moves into or out of one; a filter in the fieldset's first `<legend>` stays enabled, as native fields do. To follow the fieldset the component adds a hidden `<coreui-fieldset-watch>` element after its hidden `<select>`. It is listed in `form.elements` and `fieldset.elements`, where it shifts the index of the controls after it, and adds nothing to the submitted data.

The state comes from `validationState` (`data-coreui-validation-state` in the markup) or from a validation that reports the field invalid, in the forms where the [other form fields](https://coreui.io/bootstrap/docs/forms/chip-input/#validation) show it. A `.is-invalid` or `.is-valid` class written on the filter is not read and stays yours, see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components). A given state stays until you change it: every change of the selection fires `change.coreui.chip-filter`, so to clear the state when the user changes the selection, call `setValidationState(null)` in a `change.coreui.chip-filter` listener. A listener there also clears the state on a native form reset and on `selectChip()`, `selectAll()`, `deselectAll()` and `clear()`, which fire `change.coreui.chip-filter` when they change the selection. A native reset of the form puts back the selection the filter started with, limited to the options it still lists, and keeps the state.

## Usage

### Via data attributes

Add `data-coreui-chip-filter` to initialize the component. Options can be passed as `data-coreui-*` attributes.

```html
<div class="chip-set chip-filter" aria-label="Size" data-coreui-chip-filter data-coreui-selection-mode="single">
  <span class="chip">One</span>
  <span class="chip">Two</span>
</div>
```

### Via JavaScript

```js
const chipFilterElement = document.querySelector('.chip-filter')
const chipFilter = coreui.ChipFilter.getOrCreateInstance(chipFilterElement, {
  name: 'sizes',
  selectionMode: 'single'
})
```

### Options

Options can be passed using data attributes or JavaScript. To do this, append an option name to `data-coreui-`, such as `data-coreui-selection-mode="single"`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `chipClassName` | string, function, null | `null` | CSS class(es) added to chips created through `add`. A function receives the chip value and returns the class string. |
| `disabled` | boolean | `false` | Disables interactions and focus for the chips. |
| `id` | string, null | `null` | Sets the `id` of the filter, which a `<label for>` can point at. |
| `name` | string, null | `null` | Name for the generated hidden field. Without a name the selection is not submitted. |
| `required` | boolean | `false` | Makes the hidden field required and marks the listbox `aria-required`. |
| `selectedIcon` | string | SVG | HTML string used as the check icon on selected chips. |
| `selectionMode` | string | `'multiple'` | Selection behavior: `'multiple'` allows several selected chips, `'single'` keeps at most one. |
| `typeahead` | boolean | `true` | Moves focus to the chip whose label starts with the typed characters. |
| `unique` | boolean | `false` | Prevents adding a chip whose value already exists. |
| `validationState` | string, null | `null` | The state the filter shows: `'valid'`, `'invalid'` or a state of `$validation-states`. `'invalid'` does not block the submit. |

### Methods

| Method | Description |
| --- | --- |
| `add(chip)` | Adds an option. Accepts a `.chip` element or a label string. Returns the chip element or `null` if rejected. |
| `clear()` | Removes every option. |
| `deselectAll()` | Deselects every selected chip. |
| `disable()` | Disables the filter. |
| `dispose()` | Destroys the instance and the chip instances it created, and removes the hidden field. The chips stay in the document. |
| `enable()` | Enables the filter. |
| `getInstance(element)` | Static method that returns the instance associated with a DOM element, or `null`. |
| `getOrCreateInstance(element, config)` | Static method that returns the instance associated with a DOM element, creating it when there is none. |
| `getSelectedValues()` | Returns the values of the selected chips. |
| `getValues()` | Returns the values of every option. |
| `remove(chipOrValue)` | Removes an option by element or value. |
| `selectAll()` | Selects every chip. |
| `selectChip(chip)` | Selects a chip element belonging to the filter. |
| `setValidationState(state)` | Gives the field a validation state, or drops it with `null`. |

### Events

| Event | Description |
| --- | --- |
| `add.coreui.chip-filter` | Fires immediately before an option is added through `add`. Cancelable. Carries the `value`. |
| `change.coreui.chip-filter` | Fired once for each change of the selection; `event.value` is the array of selected values. A change of the list that leaves the selection alone does not fire it. |
| `remove.coreui.chip-filter` | Fires immediately before an option is removed through `remove`. Cancelable. Carries the `value` and `chip` element. |

## Accessibility

- The filter is a `role="listbox"` with `aria-orientation="horizontal"`, and `aria-multiselectable` in multiple mode. Each chip is a `role="option"` with `aria-selected`.
- Name the listbox with `aria-label`, `aria-labelledby`, or a `<label for>` pointing at its `id`.
- `required` puts `aria-required` on the listbox; a validation state puts `aria-invalid` on it and links the message with `aria-describedby`. A submit blocked by an empty filter sends focus to its tab stop, or to the listbox when no chip can take focus.
- While the state is invalid, every chip that takes focus links the message through its own `aria-describedby` too, next to any description it has, so a screen reader reads the error with the chip focus lands on. A state you give stays on the chips until you change it, so the message is read on every chip the user moves to.
- The check icon shows the selected state without relying on color, also in forced colors.

### Keyboard support

| Key | Action |
| --- | --- |
| `Enter` / `Space` | Toggle selection of the focused chip |
| `←` / `→` | Move focus to the previous or next chip |
| `Home` / `End` | Move focus to the first or last chip |
| `Shift` + `←` / `→` | Move focus and select every chip from where the range started to the one it lands on |
| `Shift` + `Home` / `End` | Select every chip from where the range started to the first or last chip |
| `Ctrl` / `Cmd` + `A` | Select every chip |
| a printable character | Move focus to the next chip whose label starts with what you typed (`typeahead`) |

`Shift` + click selects every chip between the last one you interacted with and the one you clicked. The selection keys apply when `selectionMode` is `multiple`. They add to the selection and never clear it. Disabled chips are skipped while navigating.

## Customizing

A chip filter uses the layout of [Chip set](https://coreui.io/bootstrap/docs/components/chip-set/#customizing) and the [chip tokens](https://coreui.io/bootstrap/docs/components/chip/#customizing).

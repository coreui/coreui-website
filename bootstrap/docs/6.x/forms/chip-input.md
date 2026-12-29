# Bootstrap 6 Chip Input

> Bootstrap Chip Input component for CoreUI — create tag-like multi-value inputs for skills, categories, or recipients with keyboard support and form integration.

## Overview

The CoreUI **Bootstrap Chip Input component** lets users enter multiple values as chips inside a single field. Use it as a tag input, multi-value selector, or token field for skills, categories, email recipients, and more. The chip input component supports keyboard-friendly entry and chip removal. To let the user choose from a fixed list instead, use [Chip filter](https://coreui.io/bootstrap/docs/forms/chip-filter/).

- Type values and press `Enter` (or a separator) to create chips.
- Text stays in the field until a chip is made from it, so a duplicate, a value past `maxChips` or one the page refuses can be corrected.
- Chips can be removed with their button, <kbd>Backspace</kbd> or <kbd>Delete</kbd>.
- The input stays inline and grows as you type.
- Full form integration through a hidden field with a configurable `name`, which the browser validates like any field.

The chip input is built on top of the [Chip set](https://coreui.io/bootstrap/docs/components/chip-set/) component, so it inherits the same roving focus and keyboard navigation between chips.

## When to use Chip Input

Use the Bootstrap Chip Input component when you need:

- A **tag input** or **token field** for free-form multi-value entry
- An **email or recipient input** where users add multiple addresses
- A **skills or category selector** in forms

## Basic example

Wrap chips and add `data-coreui-chip-input` to enable behavior. The component adds the `.chip-input` class to the element when the markup leaves it out.

```html
<div class="chip-input" data-coreui-chip-input data-coreui-name="chipInputBasicExample" data-coreui-placeholder="Add a skill...">
  <label class="chip-input-label" for="skillsInputBasic">Skills:</label>
  <span class="chip">JavaScript</span>
  <span class="chip">TypeScript</span>
  <span class="chip">Accessibility</span>
</div>
```

> **Note:** The `` is created automatically by the component when initialized. You can also add it manually in the markup if preferred. A hidden `` is generated alongside it to carry the chip values, and it takes its name from `data-coreui-name` (e.g. `data-coreui-name="chipInputBasicExample"`). Without that attribute the field has no name, so the chips are not submitted with the form.

```html
<div class="chip-input" data-coreui-chip-input data-coreui-name="chipInputBasicExample" data-coreui-placeholder="Add a skill...">
  <label class="chip-input-label" for="skillsInputBasic">Skills:</label>
  <span class="chip">JavaScript</span>
  <span class="chip">TypeScript</span>
  <span class="chip">Accessibility</span>
  <input type="text" id="skillsInputBasic" class="chip-input-field" placeholder="Add a skill...">
</div>
```

### Chip values

A field holds each value once: one it already holds is refused, whether typed, pasted or passed to `add()`, and typed text stays in the field to be corrected. Repeated chips in the page's own markup stay as written, and the form submits every one of them.

A chip's value is its text, unless the chip carries [`data-coreui-chip-value`](https://coreui.io/bootstrap/docs/components/chip-set/#chip-values). Values are compared, not labels, so give two people with the same name labels a user can tell apart, such as "Alex Smith (Design)" and "Alex Smith (Sales)".

## Theme variants

Color a chip with a [`.theme-*` class](https://coreui.io/bootstrap/docs/customize/components/#theme-variants) to represent categories, status, or priority.

```html
<div class="chip-input" data-coreui-chip-input data-coreui-name="issues" data-coreui-placeholder="Add label...">
  <span class="chip theme-primary">Feature</span>
  <span class="chip theme-success">Approved</span>
  <span class="chip theme-warning">Needs review</span>
  <span class="chip theme-danger">Blocking</span>
</div>
```

In the example below, the chip color is assigned dynamically based on the chip text using the `chipClassName` callback. Each value (e.g., `Feature` or `Blocking`) maps to a theme class, so chips remain visually consistent even when added programmatically.

```html
<div id="chipVariants" class="chip-input"></div>
```

The JavaScript below initializes the example:

```js
const chipInputElement = document.querySelector('#chipVariants')
const chipInput = new coreui.ChipInput(chipInputElement, {
  // Class is resolved dynamically from chip value.
  chipClassName(value) {
    const variants = {
      approved: 'theme-success',
      blocking: 'theme-danger',
      feature: 'theme-primary',
      'needs review': 'theme-warning'
    }

    return variants[value.trim().toLowerCase()] || 'theme-secondary'
  },
  placeholder: 'Add a bug...'
})

chipInput.add('Feature')
```

## Sizing

Use `chip-input-sm` and `chip-input-lg` to match surrounding form controls. Default size is provided by `.chip-input` without a size modifier.

```html
<div class="chip-input chip-input-sm mb-4" data-coreui-chip-input data-coreui-placeholder="Add small tag...">
  <label class="chip-input-label" for="skillsInputSm">Small</label>
  <span class="chip">HTML</span>
</div>

<div class="chip-input mb-4" data-coreui-chip-input data-coreui-placeholder="Add default tag...">
  <label class="chip-input-label" for="skillsInputMd">Default</label>
  <span class="chip">JavaScript</span>
</div>

<div class="chip-input chip-input-lg" data-coreui-chip-input data-coreui-placeholder="Add large tag...">
  <label class="chip-input-label" for="skillsInputLg">Large</label>
  <span class="chip">TypeScript</span>
</div>
```

## Empty state

Start with just the input and let users add chips as they type.

```html
<div class="chip-input" data-coreui-chip-input data-coreui-name="tags" data-coreui-placeholder="Start typing tags..."></div>
```

## With form field

Wrap the control in [`.form-field`](https://coreui.io/bootstrap/docs/forms/field/) to lay it out with its label and description, and to get validation feedback in the right place. The label goes inside the container as `.chip-input-label` — that is the one the component points at the text input it builds.

```html
<div class="form-field">
  <div class="chip-input" data-coreui-chip-input data-coreui-name="techStack" data-coreui-placeholder="Add package...">
    <label class="chip-input-label" for="techStackInput">Tech stack</label>
    <span class="chip">Vue</span>
    <span class="chip">Vite</span>
  </div>
  <div class="form-text">Press Enter or comma to add a value.</div>
</div>
```

## Validation

The chip input carries its chips in a hidden `<select multiple>` the browser validates, so `required` blocks the submit of an empty field and the browser shows its message over the chip input. The state shows on the frame and on the text field, and the message that follows the frame is linked to the text field, the way the [form plugin](https://coreui.io/bootstrap/docs/forms/validation/) does for a native field.

```html
<form class="row g-4" data-coreui-validate novalidate>
  <div class="col-12">
    <div class="chip-input" data-coreui-chip-input data-coreui-name="topics" data-coreui-required="true" data-coreui-placeholder="Add a topic...">
      <label class="chip-input-label">Topics</label>
    </div>
    <div class="invalid-feedback">Add at least one topic.</div>
  </div>
  <div class="col-12">
    <button class="btn-solid theme-primary" type="submit">Submit</button>
  </div>
</form>
```

The state comes from three places, in this order:

- The `validationState` option: `'valid'`, `'invalid'` or a state you added to `$validation-states`. In the markup, for example from a server that has already checked the value, set it with `data-coreui-validation-state`.
- A validation that reports the field invalid: a submit, `checkValidity()` or `reportValidity()`, which the form plugin calls as well. From then on the chip input shows it invalid whenever its value is invalid, until a native reset of the form. This holds in a form with `data-coreui-validate`, in a form the form plugin validated, and outside a form; in any other form the chip input shows what a native field shows after a blocked submit, the browser's message and the focus, see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components).
- In a form with `data-coreui-validate`, the `:user-invalid` state of the hidden field, and with `data-coreui-validate="valid"` also its `:user-valid` state.

A state you give stays until you change it: the user's changes of the chips, a native form reset and your own code with `add()`, `remove()` or `clear()` keep it. Every change of the chips fires `change.coreui.chip-input`: a value confirmed with <kbd>Enter</kbd>, a separator or by leaving the text field, a paste, or a chip removed with its button, <kbd>Backspace</kbd> or <kbd>Delete</kbd>. To clear the state when the user changes the chips, call `setValidationState(null)` in a `change.coreui.chip-input` listener. A listener there also clears the state on a native form reset and on `add()`, `remove()` and `clear()`, which fire `change.coreui.chip-input` when they change the chips. To change it, call `setValidationState()`: it updates the state without rebuilding the field. A `.is-invalid` or `.is-valid` class or an `aria-invalid` written on the chip input is not read; the class stays yours and paints the frame without giving the text field `aria-invalid` or a linked message, see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components). A message placed where the stylesheet does not show it for the chip input can be named in `data-coreui-invalid-feedback` on the chip input. A given state does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the field that carries the chips, `form.elements[name]`, as [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components) shows. A native reset of the form puts back the chips the field started with, the same elements, and keeps the state.

```html
<div class="chip-input" data-coreui-chip-input data-coreui-name="recipients" data-coreui-validation-state="invalid">
  <label class="chip-input-label">Recipients</label>
  <span class="chip">ana@example.com</span>
  <span class="chip">bob@example</span>
</div>
<div class="invalid-feedback">bob@example is not a full address.</div>
```

In the controlled mode (`create: false`) there is no hidden field: a given state shows on the frame and the text field, and `required` is left to the component that owns the value.

## Disabled

Set disabled state on the component to make the input and managed chips non-interactive.
Use the `data-coreui-disabled="true"` option. A single chip is disabled with `data-coreui-disabled="true"` on the chip.
For disabled, non-removable chips, combine it with `data-coreui-removable="false"`. To change the state later, call `disable()` or `enable()`; the chips stay.

Inside a `<fieldset disabled>` the chip input is disabled with the fieldset and follows it when the fieldset is enabled or disabled later, or when the chip input moves into or out of one; a chip input in the fieldset's first `<legend>` stays enabled, as native fields do. To follow the fieldset the component adds a hidden `<coreui-fieldset-watch>` element after its value field. It is listed in `form.elements` and `fieldset.elements`, where it shifts the index of the controls after it, and adds nothing to the submitted data.

```html
<div class="chip-input" data-coreui-chip-input data-coreui-disabled="true" data-coreui-removable="false" data-coreui-placeholder="Input disabled">
  <span class="chip">Read only</span>
  <span class="chip">Locked</span>
</div>
```

## Readonly

Use readonly state when chips should stay visible, but values must not change. Read-only chips take no focus; the text field stays focusable.
Set `data-coreui-readonly="true"` (or `readonly: true` in JavaScript) to block adding and removing chips.

```html
<div class="chip-input" data-coreui-chip-input data-coreui-readonly="true" data-coreui-placeholder="Read-only values">
  <span class="chip">JavaScript</span>
  <span class="chip">TypeScript</span>
</div>
```

## Usage

Initialize the Bootstrap Chip Input component via data attributes or JavaScript. The component creates a hidden `<select multiple>` for the chip values; give it a `name` and the chips are submitted with the form.

### Via data attributes

Add `data-coreui-chip-input` to initialize the chip input component. Options can be passed as `data-coreui-*` attributes.

```html
<div class="chip-input" data-coreui-chip-input data-coreui-name="skills" data-coreui-placeholder="Add tags..." data-coreui-separator=","></div>
```

When initialized, Chip Input creates a hidden `<select multiple>` for the chip values. It is submitted only
once you give it a name through `name` (or `data-coreui-name`).

Like a native `<select multiple>`, the chip input posts one entry per chip under that name, so a chip
may hold a comma: `Smith, John` and `Doe` post `names=Smith%2C+John&names=Doe`. Read the list on the
server as a list: PHP and Rails read a name ending in `[]`, so give `data-coreui-name="names[]"` there,
and Django reads `request.POST.getlist('names')`. In the page read it with `formData.getAll(name)`,
since `get()` and the field's `value` give the first chip only. Without chips nothing is posted under
the name, as with an empty `<select multiple>`. A read-only chip input leaves `required` off that
field, so it does not block the submit while it is empty.

### Via JavaScript

```js
const chipInputElement = document.querySelector('.chip-input')
const chipInput = coreui.ChipInput.getOrCreateInstance(chipInputElement, {
  separator: ',',
  maxChips: 5
})
```

### Options

Options can be passed using data attributes or JavaScript. To do this, append an option name to `data-coreui-`, such as `data-coreui-animation="{value}"`. Remember to convert the case of the option name from "_camelCase_" to "_kebab-case_" when using data attributes. For instance, you should write `data-coreui-custom-class="beautifier"` rather than `data-coreui-customClass="beautifier"`.

Starting with CoreUI 4.2.6, all components support an **experimental** reserved data attribute named `data-coreui-config`, which can contain simple component configurations as a JSON string. If an element has attributes `data-coreui-config='{"delay":50, "title":689}'` and `data-coreui-title="Custom Title"`, then the final value for `title` will be `Custom Title`, as the standard data attributes will take precedence over values specified in `data-coreui-config`. Moreover, existing data attributes can also hold JSON values like `data-coreui-delay='{"show":50, "hide":250}'`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaAddedAnnouncement` | string, function | `'added'` | Wording appended to the labels of the added chips when their addition is announced. A function receives these labels and returns the whole message. |
| `ariaRemoveLabel` | string, function | `'Remove'` | Names each chip's remove button with the chip's label: a string has `{label}` replaced by it, or gets it appended when there is no `{label}` (`Remove React`); a function receives the label and returns the whole name. |
| `ariaRemovedAnnouncement` | string, function | `'removed'` | Wording appended to the labels of the removed chips when their removal is announced. A function receives these labels and returns the whole message. |
| `chipClassName` | string, function, null | `null` | Adds classes to chips. Use a string for all chips or a function `(value) => className` for per-chip styling. |
| `create` | boolean | `true` | Turns typed text into chips. Set to `false` for the controlled mode: chips come only from `add()` — a host component's selection, say — typing never creates one, and no hidden field is rendered (the host owns the value). |
| `createOnBlur` | boolean | `true` | Create chips from the input value when the input loses focus; a piece no chip comes from stays. |
| `disabled` | boolean | `false` | Disables the input and marks managed chips as non-interactive. |
| `id` | string, null | auto-generated | Custom id for the generated hidden field. |
| `maxChips` | number, null | `null` | Maximum number of chips allowed. `null` for unlimited. |
| `name` | string, null | `null` | Name for the generated hidden field, which is what carries the chips into a form submission. Without a name that field is not submitted. |
| `placeholder` | string | `''` | Placeholder text for dynamically created inputs. |
| `readonly` | boolean | `false` | Prevents adding and removing chips while keeping input focus behavior. |
| `removable` | boolean | `true` | Add remove buttons to created chips. |
| `removeIcon` | string | SVG | HTML string for the remove button icon. |
| `required` | boolean | `false` | Makes the hidden field required, so an empty chip input blocks the submit, and marks the text field `aria-required`. See [Validation](#validation). |
| `separator` | string, null | `','` | Character that triggers chip creation when typed. Set to `null` to disable. |
| `typeahead` | boolean | `true` | Moves focus to the chip whose label starts with the typed characters. |
| `validationState` | string, null | `null` | The state the chip input shows: `'valid'`, `'invalid'` or a state of `$validation-states`. `'invalid'` does not block the submit. It stays until you change it. See [Validation](#validation). |

### Methods

| Method | Description |
| --- | --- |
| `add(value)` | Adds a chip with the given value. Returns the chip element or `null` if rejected. |
| `clear()` | Removes all chips. |
| `disable()` | Disables the field. |
| `dispose()` | Destroys the component instance and the chip instances it created, and removes the fields it built. The chips stay in the document. |
| `enable()` | Enables the field. |
| `focus()` | Focuses the ghost input. |
| `getInstance(element)` | Static method that returns the instance associated with a DOM element, or `null`. |
| `getOrCreateInstance(element, config)` | Static method that returns the instance associated with a DOM element, creating it when there is none. |
| `getValues()` | Returns an array of all chip values. |
| `remove(chipOrValue)` | Removes a chip by element reference or value string. When the chip had focus, focus moves to the next chip, else the previous one, else the text field. Returns `true` if removed. |
| `setValidationState(state)` | Gives the field a validation state (`'valid'`, `'invalid'` or a state added to `$validation-states`), or drops it with `null`. The value stays. See [Validation](#validation). |

```js
const chipInputElement = document.querySelector('.chip-input')
const chipInput = coreui.ChipInput.getOrCreateInstance(chipInputElement)

chipInput.add('JavaScript')
chipInput.add('TypeScript')

// eslint-disable-next-line no-console
console.log(chipInput.getValues())

chipInput.remove('JavaScript')
chipInput.clear()
```

### Events

| Event | Description |
| --- | --- |
| `add.coreui.chip-input` | Fired before a chip is added. Call `event.preventDefault()` to cancel; a value then stays in the field, whether confirmed with <kbd>Enter</kbd>, by leaving the field, with a separator or in a paste, as it does when the field already holds the value or `maxChips` turns it down. |
| `change.coreui.chip-input` | Fired after any chip is added or removed; `event.value` is the array of chip values. One action fires it once, after its last chip and only when the chips changed: a paste, <kbd>Enter</kbd>, a typed separator or leaving the field that adds several chips, and `clear()`. The value field then sends one native `input` and `change` when its value changed, while `add.coreui.chip-input` and `remove.coreui.chip-input` still fire for every chip. |
| `input.coreui.chip-input` | Fired when the text in the field changes: typing, a paste, a separator, <kbd>Enter</kbd>, leaving the field or <kbd>Escape</kbd>, but not a native reset of the form. `event.value` is the text, not the chips. When the same action also changed the chips, it fires after `change.coreui.chip-input`. Contains `relatedTarget`. |
| `remove.coreui.chip-input` | Fired before a chip is removed by `remove()`, by `clear()` for every chip, or with its button, <kbd>Backspace</kbd> or <kbd>Delete</kbd>. Call `event.preventDefault()` to keep the chip. A native reset of the form that puts back the chips the field started with does not fire it. |

```js
const chipInputElement = document.querySelector('.chip-input')

chipInputElement.addEventListener('add.coreui.chip-input', event => {
  if (event.value.length < 2) {
    event.preventDefault()
  }
})

chipInputElement.addEventListener('input.coreui.chip-input', event => {
  // eslint-disable-next-line no-console
  console.log('Input value:', event.value)
})

chipInputElement.addEventListener('change.coreui.chip-input', event => {
  // eslint-disable-next-line no-console
  console.log('Current values:', event.value)
})
```

## Accessibility

The Bootstrap Chip Input component follows WAI-ARIA patterns to ensure the chip input is fully usable with keyboards and assistive technologies.

- Associate a `<label>` with the ghost input for screen readers. The `.chip-input-label` also names the grid of chips.
- The chips sit in a `role="grid"` wrapper (`.chip-input-grid`, `display: contents`) next to the text field: each chip is a `role="gridcell"` with focus, inside a `.chip-row` that is its `role="row"`. While no chip can take focus the wrapper has no role.
- Each remove button the component creates is a real button named with `ariaRemoveLabel` and the chip's label, `Remove <label>` by default. It stays out of the tab order and a screen reader can reach it.
- Adding and removing chips is announced through [`announce()`](https://coreui.io/bootstrap/docs/accessibility/screen-readers/#announcing-messages) in the live region of the page, or of the modal dialog around the set, one message per update: the labels of the chips the set did not hold before, or else of the chips it no longer holds, joined with commas as in `Vue, Svelte added`, and nothing while the set is hidden; customize the wording with the `ariaAddedAnnouncement` and `ariaRemovedAnnouncement` options. A function in place of the word receives the labels and returns the whole message, so a page can put the word first, agree it with the number of chips or give a count for a long list, as in `(labels) => labels.length > 3 ? labels.length + ' chips added' : labels.join(', ') + ' added'`.
- Use a descriptive `aria-label` or `aria-labelledby` on the chip input, which moves to the grid of chips and names the field the component creates, or a `.chip-input-label` to communicate its purpose (e.g., "Add skills" or "Recipients"). A text field you write yourself keeps its own name; `dispose()` puts the name back on the chip input.
- An `aria-describedby` on the chip input element moves to the text field, after the field's own ids, and the element gets it back on dispose; while the state is `'invalid'` the error message follows it.

### Keyboard support

#### When input is focused

| Key | Action |
| --- | --- |
| `Enter` | Create a chip from each piece of the input value; a piece no chip comes from stays |
| `,` (or separator) | Create a chip from the piece the separator completes; a piece no chip comes from stays |
| `Backspace` / `Delete` | When input is empty, move focus to the last chip, if chips take focus |
| `←` | When cursor is at start, move focus to the last chip, if chips take focus |
| `Escape` | Clear input and blur |

#### When a chip is focused

| Key | Action |
| --- | --- |
| `Backspace` / `Delete` | Remove the chip and move focus to the next chip, else the previous one, else the text field (removable chips) |
| `←` | Move to previous chip |
| `→` | Move to next chip |
| `↑` / `↓` | Move to the previous or next chip |
| `Home` | Move to first chip |
| `End` | Move to last chip |

## Customizing

### CSS variables

A chip input is a `.form-control-group`, so it reads the group's `--cui-control-*` tokens; `.chip-input` only re-points the ones it sets differently — padding, border color and radius, and the gap between chips. Override any group token on the element to restyle a single chip input.

```scss
$chip-input-tokens: () !default;
$chip-input-tokens: defaults(
  (
    --cui-control-padding-y: .25rem,
    --cui-control-padding-x: .75rem,
    --cui-control-border-color: var(--cui-border-color),
    --cui-control-border-radius: var(--cui-radius-4),
    --cui-control-group-gap: .375rem,
  ),
  $chip-input-tokens
);
```

### Sass maps

Each size is one entry, and the map merges with your overrides — add a key to define a size, or set one to `null` to drop it:

```scss
// stylelint-disable-next-line scss/dollar-variable-default
$chip-input-sizes: defaults(
  (
    "sm": (
      padding-y:     .125rem,
      padding-x:     .5rem,
      border-radius: var(--cui-radius-3),
      gap:           .125rem,
    ),
    "lg": (
      padding-y:     .375rem,
      padding-x:     1rem,
      border-radius: var(--cui-radius-5),
      gap:           .5rem,
    ),
  ),
  $chip-input-sizes
);
```

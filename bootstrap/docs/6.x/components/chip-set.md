# Bootstrap 6 Chip Set

> Bootstrap Chip set component for CoreUI — group static or removable chips into an accessible, keyboard-navigable container.

## Overview

The CoreUI **Bootstrap Chip set component** groups [chips](https://coreui.io/bootstrap/docs/components/chip/) into one container. On its own it shows static labels; with `removable` it lets the user take chips away, and it manages focus for the whole group:

- Arrow-key navigation between chips, with <kbd>Home</kbd>/<kbd>End</kbd> jumping to the edges.
- Moving focus to a neighboring chip, or to the set once no enabled chip is left, when the focused chip is removed.
- A flexible, wrapping layout with a configurable gap.

To let the user choose from a fixed list, use [Chip filter](https://coreui.io/bootstrap/docs/forms/chip-filter/). To let the user type new values, use [Chip input](https://coreui.io/bootstrap/docs/forms/chip-input/).

A chip set instantiates the child `.chip` elements for you, so you don't need to initialize each chip separately.

## Basic chip set

Wrap your chips in `.chip-set` and enable the plugin with `data-coreui-chip-set`.

```html
<div class="chip-set" data-coreui-chip-set>
  <span class="chip">Apple</span>
  <span class="chip">Banana</span>
  <span class="chip">Cherry</span>
  <span class="chip">Date</span>
</div>
```

## Removable chips

Set `data-coreui-removable="true"` to add a remove button to every chip, for example for a list of applied filters. A chip with `data-coreui-removable="false"` keeps no button but stays in the focus order. When the focused chip is removed, focus moves to a neighboring chip. Once no enabled chip is left, focus moves to the set itself, which holds `tabindex="-1"` until focus leaves it. Removing a chip that does not have focus, for example with `remove()`, leaves focus where it is.

```html
<div class="chip-set" aria-label="Applied filters" data-coreui-chip-set data-coreui-removable="true">
  <span class="chip">Filter one</span>
  <span class="chip">Filter two</span>
  <span class="chip" data-coreui-disabled="true">Filter three</span>
</div>
```

## JavaScript plugin

### Data attributes

Add `data-coreui-chip-set` to enable the plugin and configure behavior with `data-coreui-*` options. The options are forwarded to every chip in the set.

```html
<div class="chip-set" aria-label="Applied filters" data-coreui-chip-set data-coreui-removable="true">
  <span class="chip">One</span>
  <span class="chip">Two</span>
</div>
```

### Chip values

Every chip carries a value, and that is what the plugin works with: `unique` and `maxChips` compare values, the `add` and `remove` events report one, and `getValues()` returns them.

A chip's value is its trimmed text content, with the remove button left out. Add `data-coreui-chip-value` when the value the plugin should carry is not the label the user reads:

```html
<div class="chip-set" data-coreui-chip-set>
  <span class="chip" data-coreui-chip-value="pl">Poland</span>
  <span class="chip" data-coreui-chip-value="de">Germany</span>
</div>
```

### JavaScript

```js
const chipSet = document.querySelector('#myChipSet')
coreui.ChipSet.getOrCreateInstance(chipSet, {
  removable: true
})
```

### Options

Options can be passed using data attributes or JavaScript. To do this, append an option name to `data-coreui-`, such as `data-coreui-animation="{value}"`. Remember to convert the case of the option name from "_camelCase_" to "_kebab-case_" when using data attributes. For instance, you should write `data-coreui-custom-class="beautifier"` rather than `data-coreui-customClass="beautifier"`.

Starting with CoreUI 4.2.6, all components support an **experimental** reserved data attribute named `data-coreui-config`, which can contain simple component configurations as a JSON string. If an element has attributes `data-coreui-config='{"delay":50, "title":689}'` and `data-coreui-title="Custom Title"`, then the final value for `title` will be `Custom Title`, as the standard data attributes will take precedence over values specified in `data-coreui-config`. Moreover, existing data attributes can also hold JSON values like `data-coreui-delay='{"show":50, "hide":250}'`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaAddedAnnouncement` | string, function | `'added'` | Wording appended to the labels of the added chips when their addition is announced. A function receives these labels and returns the whole message. |
| `ariaRemovedAnnouncement` | string, function | `'removed'` | Wording appended to the labels of the removed chips when their removal is announced. A function receives these labels and returns the whole message. |
| `ariaRemoveLabel` | string, function | `'Remove'` | Names each chip's remove button with the chip's label: a string has `{label}` replaced by it, or gets it appended when there is no `{label}` (`Remove React`); a function receives the label and returns the whole name. |
| `chipClassName` | string, function, null | `null` | CSS class(es) added to chips created through `add`. A function receives the chip value and returns the class string. |
| `disabled` | boolean | `false` | Disables interactions and focus for the chips in the set. |
| `maxChips` | number, null | `null` | Maximum number of chips allowed. `null` means no limit. |
| `removable` | boolean | `false` | Adds a remove button to each chip and makes the set a grid. A chip can only turn it off for itself. |
| `removeIcon` | string | SVG | HTML string used as the remove icon. |
| `typeahead` | boolean | `true` | Moves focus to the chip whose label starts with the typed characters. |
| `unique` | boolean | `false` | Prevents adding a chip whose value already exists in the set. |

### Methods

| Method | Description |
| --- | --- |
| `add` | Adds a chip to the set. Accepts an existing `.chip` element or a label string (a chip element is created for you). A chip taken from another set leaves that set as if that set had removed it; a disabled or read-only set keeps its chip and `add` returns `null`. Honors `unique` and `maxChips`. Returns the chip element (or `null` if rejected). |
| `clear` | Removes every chip from the set. |
| `dispose` | Destroys a chip set instance and the chip instances it created, and puts the chips back as direct children of the set, with no role. The chips stay in the document with the attributes their instances wrote; a new instance writes them again from its options. (Removes stored data on the DOM element) |
| `getInstance` | Static method to get the chip set instance: `coreui.ChipSet.getInstance(element)`. |
| `getOrCreateInstance` | Static method to get or create a chip set instance: `coreui.ChipSet.getOrCreateInstance(element)`. |
| `getValues` | Returns the array of chip values. |
| `remove` | Removes a chip from the set. Accepts a chip element or its value string. |

### Events

Chip set events are fired from the chip set element. Individual `*.coreui.chip` events still fire from each chip and bubble up.

| Event type | Description |
| --- | --- |
| `add.coreui.chip-set` | Fires immediately before a chip is added through `add`. Cancelable. Carries the `value`. |
| `change.coreui.chip-set` | Fired when the set's membership changes (a chip is added or removed); `event.value` is the array of chip values. `clear` fires it once, after the last chip is gone and only when the chips changed, a chip a listener adds or removes meanwhile included, while `remove.coreui.chip-set` still fires for every chip. |
| `remove.coreui.chip-set` | Fires immediately before a chip is removed: through `remove`, through `clear` for every chip, or with its button, <kbd>Backspace</kbd> or <kbd>Delete</kbd>. Cancelable: `preventDefault()` keeps the chip. Carries the `value` and `chip` element. |

```js
const myChipSet = document.getElementById('myChipSet')
myChipSet.addEventListener('change.coreui.chip-set', event => {
  // event.value is the array of chip values
})
```

## Accessibility

- A static set is a `role="list"` of `role="listitem"` chips, which take no focus. An empty one has no role.
- A removable set is a `role="grid"`: each chip is a `role="gridcell"` with focus, inside a `.chip-row` that is its `role="row"` and takes no box of its own (`display: contents`). A set with no chip left to focus falls back to `role="group"`.
- The remove button stays a real `<button>` named with `ariaRemoveLabel` inside the cell, so it is in the accessibility tree and a touch screen reader can reach it, and it stays out of the tab order. The chip takes its name from its content, `Vue Remove Vue` by default.
- Add a descriptive `aria-label` to the chip set element (e.g., "Applied filters"); a grid needs one.
- The chip set manages roving focus, so the arrow keys move focus between chips rather than relying on the browser's default tab order.
- Adding and removing chips is announced through [`announce()`](https://coreui.io/bootstrap/docs/accessibility/screen-readers/#announcing-messages) in the live region of the page, or of the modal dialog around the set, one message per update: the labels of the chips the set did not hold before, or else of the chips it no longer holds, joined with commas as in `Vue, Svelte added`, and nothing while the set is hidden; customize the wording with the `ariaAddedAnnouncement` and `ariaRemovedAnnouncement` options. A function in place of the word receives the labels and returns the whole message, so a page can put the word first, agree it with the number of chips or give a count for a long list, as in `(labels) => labels.length > 3 ? labels.length + ' chips added' : labels.join(', ') + ' added'`.

### Keyboard support

When a chip inside a chip set is focused:

| Key | Action |
| --- | --- |
| `Backspace` / `Delete` | Remove the focused chip (when `removable` is enabled) |
| `←` | Move focus to the previous chip |
| `→` | Move focus to the next chip |
| `↑` / `↓` | Move focus to the previous or next chip (removable sets) |
| `Home` | Move focus to the first chip |
| `End` | Move focus to the last chip |
| a printable character | Move focus to the next chip whose label starts with what you typed; repeating a letter moves through the chips that start with it (`typeahead`) |

Disabled chips (`data-coreui-disabled="true"` on the chip, or the set's `disabled` option) are skipped while navigating.

## Customizing

### CSS variables

```scss
$chip-set-tokens: defaults(
  (
    --cui-chip-set-gap: .25rem,
  ),
  $chip-set-tokens
);
```

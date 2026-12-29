# React Chip Input Component Accessibility

> Detailed overview of the accessibility and keyboard support features implemented in the CoreUI React Chip Input component.

## Accessible React Chip Input

Chip inputs are commonly used for tags, labels, recipients, and tokenized multi-value entry. When used in forms, they should remain keyboard accessible, clearly labeled, and understandable to assistive technologies. This guide explains how CoreUI React Chip Input supports accessible usage patterns.

### Semantic Structure

- **Inline text input**: `CChipInput` renders a real text input for entering new values, which keeps typing, focus, and screen reader behavior predictable.

- **Grid of chips**: Existing values are chips in a `role="grid"` before the inline input, each one a `role="gridcell"` in a `role="row"` that holds a real remove button.

- **Form compatibility**: When `name` is provided, a hidden input is rendered so chip values can participate in traditional form submission.

### ARIA Attributes

CoreUI React Chip Input supports accessible labeling and chip state communication:

- **External labels**: Associate the input with a `<label>` using `id` and `htmlFor` for clear screen reader context.

- **Remove buttons**: Each remove button is named with `ariaRemoveLabel` and the chip's value, `Remove <value>` by default. Put `{label}` where the value goes, or pass a function of the value for another word order.

- **Announcements**: Adding and removing chips is announced through [`announce()`](https://coreui.io/react/docs/accessibility/screen-readers/#announcing-messages) in the live region of the page, or of the modal dialog around the field, one message per update: the labels of the chips the field did not hold before, or else of the chips it no longer holds, joined with commas as in `Vue, Svelte added`. Customize the wording with the `ariaAddedAnnouncement` and `ariaRemovedAnnouncement` props. A function in place of the word receives the labels and returns the whole message, so a page can put the word first, agree it with the number of chips or give a count for a long list, as in `(labels) => labels.length > 3 ? labels.length + ' chips added' : labels.join(', ') + ' added'`.

- **Disabled and readonly states**: Disabled and readonly states are reflected so assistive technologies can identify interaction constraints.

### Focus Management

- **Input-first workflow**: Users can type directly into the inline input without extra setup.

- **Chip navigation**: When the input is empty, keyboard navigation can move focus to chips for removal.

- **Chips**: Focusable chips can be traversed with arrow keys once focus enters the grid.

### Visual Indicators

- **Visible focus states**: The input and focusable chips provide visible focus styles for keyboard users.

- **Disabled and readonly styling**: Reduced emphasis communicates when the field or chips are not editable.

### Keyboard support
The React Chip Input component supports keyboard interaction for both the input and the rendered chips:

| Key | Function |
| --- | --- |
| <kbd>Enter</kbd> | Create a chip from each piece of the input value; a piece no chip comes from stays. |
| <kbd>,</kbd> or separator key | Create a chip from the piece the separator completes when a separator is configured. |
| <kbd>Backspace</kbd> or <kbd>Delete</kbd> | When the input is empty, move focus to the last chip. When a removable chip is focused, remove it. |
| <kbd>Left Arrow</kbd> | When the caret is at the start of the input, move focus to the last chip. When a chip is focused, move to the previous chip. |
| <kbd>Right Arrow</kbd> | When a chip is focused, move to the next chip. |
| <kbd>Up Arrow</kbd> / <kbd>Down Arrow</kbd> | When a chip is focused, move to the previous or next chip. |
| <kbd>Home</kbd> | Move focus to the first focusable chip. |
| <kbd>End</kbd> | Move focus to the last focusable chip. |
| <kbd>Escape</kbd> | Clear the current input value and blur the input. |

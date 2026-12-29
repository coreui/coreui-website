# React Chip Filter Component Accessibility

> Detailed overview of the accessibility and keyboard support features implemented in the CoreUI React Chip Filter component.

## Accessible React Chip Filter

### Semantic Structure

- **List box**: `CChipFilter` is a horizontal `role="listbox"`, with `aria-multiselectable` in multiple mode.

- **Options**: Each chip is a `role="option"` with `aria-selected`.

- **Form compatibility**: When `name` is provided, a hidden field carries the selection for form submission.

### ARIA Attributes

- **Name**: Use `label`, `aria-label` or `aria-labelledby`. A list box needs a name.

- **Required and invalid**: `aria-required` and `aria-invalid` sit on the list, and `aria-describedby` points to the feedback. While the list is invalid, every chip that is not disabled points its own `aria-describedby` at the feedback too, so the error is read with the chip a failed submit focuses. A `validationState` you give stays on the chips until you change it.

- **Disabled**: `aria-disabled` is set on the list and on each disabled chip.

### Focus Management

- **One tab stop**: The list is one stop in the tab order, and the arrow keys move between the chips.

- **Failed submit**: Focus moves to the tab stop of the list, or to the list when no chip can take focus.

### Visual Indicators

- **Selected chips**: Each selected chip shows a check icon, so the state does not depend on color alone.

### Keyboard support

| Key | Function |
| --- | --- |
| <kbd>Space</kbd> or <kbd>Enter</kbd> | Toggle the focused chip. |
| <kbd>Left Arrow</kbd> / <kbd>Right Arrow</kbd> | Move focus to the previous or next chip. Mirrored in right-to-left layouts. |
| <kbd>Home</kbd> / <kbd>End</kbd> | Move focus to the first or last chip. |
| <kbd>Shift</kbd> + <kbd>Left Arrow</kbd> / <kbd>Right Arrow</kbd> | Move focus and select every chip from the anchor to the chip it lands on (multiple mode). The anchor is the last chip navigated to or clicked without <kbd>Shift</kbd>, or the focused chip at the first key. |
| <kbd>Shift</kbd> + <kbd>Home</kbd> / <kbd>End</kbd> | Select every chip from the anchor to the first or last chip (multiple mode). |
| <kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>A</kbd> | Select every chip (multiple mode). |
| A printable character | Move focus to the next chip whose label starts with what you typed (`typeahead`). |

Selecting a range works with the pointer too: <kbd>Shift</kbd> + click selects every chip between the last one you interacted with and the one you clicked.

# React Chip Component Accessibility

> Detailed overview of the accessibility and keyboard support features implemented in the CoreUI React Chip component.

## Accessible React Chip

Chips are commonly used for tags, labels, filters, and compact selection controls. When chips are interactive, they should remain keyboard accessible and expose clear state to assistive technologies. This guide explains how CoreUI React Chip supports accessible usage patterns.

### Semantic Structure

- **Native interactive elements**: Chips can be rendered as native interactive elements such as `<button>` using the `as` prop, which keeps behavior predictable for keyboard and assistive technology users.

- **Meaningful structure**: Non-interactive chips remain simple text-like UI elements, while interactive chips use stateful classes and attributes to reflect their behavior.

### ARIA Attributes

CoreUI React Chip applies accessibility attributes to reflect state:

- **`aria-selected` and `aria-pressed`**: `aria-selected` on the options of a [Chip Filter](https://coreui.io/react/docs/forms/chip-filter/), `aria-pressed` on a standalone selectable chip, synchronized with the selected state.

- **`aria-disabled`**: Applied when the chip is disabled so assistive technologies can identify non-interactive items.

- **Remove button contrast**: The remove glyph rests at `.8` opacity, which keeps it at 3:1 or more against an active chip in every theme color, and is fully opaque under the pointer and with keyboard focus.

- **Remove button label**: The remove button is named with `ariaRemoveLabel` and the chip's text, `Remove <text>` by default. A string places the text at `{label}`, or appends it when there is no `{label}`; a function receives the text and returns the whole name.

### Focus Management

- **Automatic focusability**: Selectable chips and chips in a set are focusable. A standalone removable chip leaves the focus to its remove button.

- **Keyboard navigation**: Focus can move between chips in the same container using arrow keys, with `Home` and `End` support for jumping to the first or last chip.

- **Remove flow**: Inside a chip set, focus moves to a nearby chip when the focused chip is removed. For a chip on its own, focus and any announcement after the removal belong to the page.

### Visual Indicators

- **Visible focus styles**: Focusable chips display a visible focus state for keyboard users.

- **Selected and active states**: Selectable chips visually reflect their current state, helping users understand which chips are active.

- **Disabled state**: Disabled chips use reduced emphasis to communicate that they are not interactive.

### Keyboard support
The React Chip component supports keyboard interaction when chips are `selectable` and/or `removable`:

| Key | Function |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next focusable element. |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves focus to the previous focusable element. |
| <kbd>Space</kbd> or <kbd>Enter</kbd> | Toggles the selected state of the focused chip when `selectable` is enabled. |
| <kbd>Backspace</kbd> or <kbd>Delete</kbd> | Triggers chip removal when `removable` is enabled, from the chip or from its remove button. |
| <kbd>Left Arrow</kbd> | Moves focus to the previous focusable chip in the same container. |
| <kbd>Right Arrow</kbd> | Moves focus to the next focusable chip in the same container. |
| <kbd>Home</kbd> | Moves focus to the first focusable chip in the container. |
| <kbd>End</kbd> | Moves focus to the last focusable chip in the container. |

# React Chip Set Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI React Chip Set, ensuring compliance with WAI-ARIA guidelines.

## Accessibility

- The chip set manages roving focus, so the arrow keys move focus between chips rather than relying on the browser's default tab order.
- Add a descriptive `aria-label` to the chip set when the group has a meaningful role (e.g., "Applied filters").
- A set of static chips is a `role="list"` of `role="listitem"` chips, with no role while empty.
- A `removable` set is a `role="grid"`: each chip is a `role="gridcell"` inside a `.chip-row` with `role="row"`, and it holds a real remove button named with `ariaRemoveLabel`. With no chip able to take focus the set is a `role="group"`. See the [Chip](https://coreui.io/react/docs/components/chip/) accessibility notes.
- Adding and removing chips is announced through [`announce()`](https://coreui.io/react/docs/accessibility/screen-readers/#announcing-messages) in the live region of the page, or of the modal dialog around the set, one message per update: the labels of the chips the set did not hold before, or else of the chips it no longer holds, joined with commas as in `Vue, Svelte added`, and nothing while the set is hidden; customize the wording with the `ariaAddedAnnouncement` and `ariaRemovedAnnouncement` props. A function in place of the word receives the labels and returns the whole message, so a page can put the word first, agree it with the number of chips or give a count for a long list, as in `(labels) => labels.length > 3 ? labels.length + ' chips added' : labels.join(', ') + ' added'`.

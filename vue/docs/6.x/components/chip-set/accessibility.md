# Vue Chip Set Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI Vue Chip Set, ensuring compliance with WAI-ARIA guidelines.

## Accessibility

- A set of static chips is a `role="list"` of `role="listitem"` chips, with no role while empty.
- A `removable` set is a `role="grid"`: every chip is a focusable `role="gridcell"` in a `role="row"`, and a set with no chip to focus is a `role="group"`. Each chip takes its name from its content, `Vue Remove Vue`, so the chip says it can be removed.
- Each chip with a remove button holds a real `<button>`, named with `ariaRemoveLabel`.
- A chip rendered as a link or a button stays one: it takes no cell role and no remove button, and in a static set it sits inside the list item.
- The set manages roving focus: one chip is in the Tab order and the arrow keys move between them.
- Add a descriptive `aria-label` to the chip set (e.g., "Applied filters").
- Adding and removing chips is announced through [`announce()`](https://coreui.io/vue/docs/accessibility/screen-readers/#announcing-messages) in the live region of the page, or of the modal dialog around the set, one message per update: the labels of the chips the set did not hold before, or else of the chips it no longer holds, joined with commas as in `Vue, Svelte added`, and nothing while the set is hidden; customize the wording with the `ariaAddedAnnouncement` and `ariaRemovedAnnouncement` props. A function in place of the word receives the labels and returns the whole message, so a page can put the word first, agree it with the number of chips or give a count for a long list, as in `(labels) => labels.length > 3 ? labels.length + ' chips added' : labels.join(', ') + ' added'`.

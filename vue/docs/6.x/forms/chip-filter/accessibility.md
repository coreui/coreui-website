# Vue Chip Filter Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI Vue Chip Filter, ensuring compliance with WAI-ARIA guidelines.

## Accessibility

The Vue Chip Filter component follows the [listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/), so the choices are fully usable with keyboards and assistive technologies.

- The list is a horizontal `role="listbox"`, with `aria-multiselectable` in multiple mode. Each chip is a `role="option"` with `aria-selected`.
- Name the list with `label`, `aria-label` or `aria-labelledby`, or with a `<label>` whose `for` matches the `id` of the component.
- `required` sets `aria-required` on the list, and an invalid state sets `aria-invalid` and links the feedback through `aria-describedby`. After a failed submit focus lands on the chip that is the list's tab stop, or on the list when no chip can take focus.
- While the state is invalid, every chip that is not disabled links the feedback through its own `aria-describedby` too, next to any description it has, so a screen reader reads the error with the chip focus lands on. A `validation-state` you give stays on the chips until you change it, so the message is read on every chip the user moves to.
- A chip cannot be removed here, so no remove button sits inside an option. Use a [Chip Set](https://coreui.io/vue/docs/components/chip-set/) with `removable` for chips that can be removed.
- The selection is carried by `aria-selected`, so changes are not announced through a live region.
- Tab enters the list on the first selected chip, or on the first chip when none is selected.

### Keyboard support

When a chip is focused:

| Key | Action |
| --- | --- |
| `Enter` / `Space` | Toggle the focused chip |
| `←` / `→` | Move focus between chips, mirrored in right-to-left layouts |
| `Home` / `End` | Move focus to the first or last chip |
| `Shift` + `←` / `→` | Move focus and select every chip from the chip focus started on to the chip it lands on |
| `Shift` + `Home` / `End` | Select every chip from the chip focus started on to the first or last chip |
| `Ctrl` / `Cmd` + `A` | Select every enabled chip (multiple mode) |
| a printable character | Move focus to the next chip whose label starts with what you typed (`typeahead`) |

The selection keys apply in multiple mode. `Shift` + click selects every chip between the last one you interacted with and the one you clicked. Disabled chips are skipped.

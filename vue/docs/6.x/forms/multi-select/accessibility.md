# Vue Multi Select Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI Vue Multi Select, ensuring compliance with WAI-ARIA guidelines.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Accessibility

The Vue Multi Select component is designed with accessibility in mind, implementing WAI-ARIA standards to ensure compatibility with screen readers and assistive technologies.

### ARIA Attributes

The component automatically includes the following ARIA attributes:

- **`role="combobox"`** on the search box when `search` is on, otherwise on a `.multi-select-value` element at the end of the selection, after the chips. Its text is what a screen reader reads as the value: the placeholder, the selected labels separated by commas, or the count in the `counter` selection; with chips, that text is there for assistive technology only. The chips, their remove buttons and the picker button are not <kbd>Tab</kbd> stops: the arrows and <kbd>Backspace</kbd> lead to the chips from the combobox, and the keys that open the panel make the picker button redundant from the keyboard; the clear button stays a stop
- **`aria-haspopup="dialog"`** indicates that the control opens a dialog holding the list of options
- **`aria-expanded`** reflects the current state of the dropdown (true when open, false when closed)
- **`aria-controls`** points the combobox control at the dropdown dialog while the dropdown is open
- **`role="listbox"`** on the list of options inside the dropdown
- **`aria-labelledby`** names the control and the dropdown after the label: `label`, `floatingLabel`, or a `<label>` pointing at the component's `id`, read when the component mounts or its `id` changes; an `aria-labelledby` or `aria-label` given to the component takes precedence. A `<label>` wrapping the component is left out, because its text would take in the control's own content and selection. With `search` on, the search box takes that name followed by `ariaSearchLabel`.
- **`aria-required`** on the focused control, the search box when `search` is on, when `required` is set or an `aria-required` is given to the component
- **`aria-hidden="true"`** on the native `<select>` that carries the value into the form, so assistive technology meets only the combobox
- **Focus that reaches the native `<select>`**, from the browser's validation or from the label, goes on to the control (the search box when `search` is on). Where a reported error is shown, see [Validation](https://coreui.io/vue/docs/forms/multi-select/#validation), the control carries `aria-invalid` and the `feedback-invalid` description.
- **`aria-multiselectable`** indicates whether multiple selections are allowed
- **`role="option"`** on each selectable option
- **`aria-selected`** on options to indicate their selection state

### Keyboard support
The component supports full keyboard navigation:

| Key | Action |
| --- | --- |
| <kbd>Enter/Space</kbd> | Open the panel from the control on the selected option, otherwise the first option, or select the focused option; <kbd>Enter</kbd> in the closed search box opens the panel and keeps the focus there, and in an open panel selects or deselects the option the list points at, the first match after you type, with the focus still in the box; with `allowCreateOptions` and text in the box it takes the option with that label or creates it. In the list, during a typed search, `Space` continues the search when an option starts with the typed text and a space. |
| <kbd>Arrow Up/Down</kbd> | Open the panel from the control or the search box and move the focus to the selected option, otherwise the first option (the last one for <kbd>Arrow Up</kbd>); in an open panel, navigate through options. <kbd>Alt</kbd> with an arrow does the same; in the closed search box, an arrow with <kbd>Ctrl</kbd>, <kbd>Cmd</kbd> or <kbd>Shift</kbd>, or while an input method composes text, stays with the field |
| Any character on the control | Open the panel on the first option starting with it, after the selected one (without `search`) |
| <kbd>F4</kbd> | Open the panel as a click does; from the search box the focus stays there. With a modifier held, the key stays with the browser |
| <kbd>Home</kbd> | Focus the first option; on the closed control, nothing |
| <kbd>End</kbd> | Focus the last option; on the closed control, nothing |
| <kbd>Backspace/Delete</kbd> | In the empty search box, or on the combobox without `search`, focus the last chip; on a chip, remove it and move the focus to the next chip, else the previous one, else the search box, or the field when there is none. Entering the chips closes an open panel. In the empty search box, a single select and the `counter` and `text` selections remove the last selected item at once |
| <kbd>Arrow Left/Arrow Right</kbd> | From the start of the search box, or from the combobox without `search`, focus the last chip; between the chips, move the focus; past the last chip, return to the search box or the combobox (mirrored in right-to-left) |

A disabled selected option is skipped, and when no option can take the focus it stays in the search box. A key pressed on a chip, the cleaner or the picker button stays with it.

### Screen Reader Support

- All interactive elements have appropriate accessible names
- While the focus is on an option, the option says whether it is selected
- With `multiple`, a change made in the list that leaves the focus in the search box is announced: <kbd>Enter</kbd> on the typed text, an option created with `allowCreateOptions`, or a pick with `clearSearchOnSelect`, worded with `ariaAddedAnnouncement` and `ariaRemovedAnnouncement`
- A removal through a chip, <kbd>Backspace</kbd> or the cleaner is announced with `ariaRemovedAnnouncement`
- A pick in a single select is not announced, since the field shows it
- A change made by a button of the `header` slot is not announced, so let the button's label or state show the result, as the counts in the [example](https://coreui.io/vue/docs/forms/multi-select/#custom-dropdown-header) do
- Loading states are properly communicated
- Option groups are properly labeled and associated

### Customizable Labels

You can customize the accessible labels for better user experience:

```vue
<CMultiSelect
  label="Frameworks"
  :options="options"
  aria-added-announcement="selected"
  aria-cleaner-label="Remove all selected items"
  aria-picker-label="Open options menu"
  aria-removed-announcement="deselected"
/>
```

### Best Practices

- Always provide a meaningful `label` prop for the component
- Use descriptive option labels that make sense when read by screen readers
- Consider the `placeholder` text as it may be announced by some screen readers
- Test with actual screen readers to ensure the experience meets your users' needs

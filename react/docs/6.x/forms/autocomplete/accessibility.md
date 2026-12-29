# React Autocomplete Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI React Autocomplete, ensuring compliance with WAI-ARIA guidelines.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Accessibility

The React Autocomplete component includes several accessibility features:

- **ARIA attributes**: Proper `role`, `aria-expanded`, `aria-haspopup`, and `aria-autocomplete` attributes
- **Screen reader support**: Descriptive labels and announcements for state changes
- **Keyboard navigation**: Full keyboard support with arrow keys, Enter, Escape, and Tab
- **Focus management**: Proper focus handling and visual focus indicators
- **Semantic markup**: Uses appropriate HTML elements and structure

### Keyboard support
| Key | Action |
| --- | --- |
| <kbd>Arrow Down</kbd> | With the list closed, open it on the selected option, otherwise on the first; with the list open, highlight the next option |
| <kbd>Arrow Up</kbd> | With the list closed, open it on the selected option, otherwise on the last; with the list open, highlight the previous option |
| <kbd>Alt</kbd> + <kbd>Arrow Down/Up</kbd> | The same as the arrow alone |
| <kbd>F4</kbd> | Open the list without highlighting an option; with a modifier, the key is left to the browser |
| <kbd>Ctrl/Cmd/Shift</kbd> + <kbd>Arrow Down/Up</kbd> | Stay with the text: the list does not open. So does an arrow during an input method composition, or when there is nothing to show |
| <kbd>Home</kbd> | Move the caret to the start of the text; the list does not open |
| <kbd>End</kbd> | Move the caret to the end of the text; the list does not open |
| Any character | Typing opens the list once the text is not empty and something can be shown, and drops the highlighted option, so <kbd>Tab</kbd> and <kbd>Enter</kbd> act on the typed text. |
| <kbd>Enter</kbd> | Select the highlighted option, or the option whose label is the typed text; with the list closed, also submit the form |
| <kbd>Escape</kbd> | Close the dropdown; the input keeps focus and the highlighted option clears. With `allowOnlyDefinedOptions`, an Escape with the list already closed clears text that names no option, or puts back the label of a value you keep |
| <kbd>Tab</kbd> | With no modifier held, select the highlighted option and move to the next element of the page; without a highlighted option, accept the hint completion and keep the focus in the field; otherwise move to the next element of the page and close the list |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Move to the previous element of the page and close the list; neither the highlighted option nor the hint is taken |
| <kbd>Backspace/Delete</kbd> | Delete one character and clear a held selection |

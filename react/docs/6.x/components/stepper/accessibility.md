# React Stepper Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI React Stepper, ensuring compliance with WAI-ARIA guidelines.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Accessibility

The stepper picks one of two patterns from its steps:

- **Tabs**, when every step has a button and the stepper has panes. The list gets `role="tablist"`, each step `role="presentation"`, and each button `role="tab"`, `aria-selected` and `aria-controls`. Each pane gets `role="tabpanel"`, `tabIndex={0}` and the name of its step. Only the current step's button is in the <kbd>Tab</kbd> order; the arrow keys move between the steps.
- **A list** in every other case: steps without buttons, a mix of both, the vertical layout, or no panes. The list and its items keep their native roles. Each step button that is not disabled is in the <kbd>Tab</kbd> order. A button whose step has content gets `aria-expanded` and `aria-controls`, and the current one `aria-disabled`. Panes and step contents get `role="region"` and the name of their step.

`aria-current="step"` marks the current step, on its button or, in a step without a button, on the step. Screen readers read that state on a button only, so in a step without a button the stepper adds visually hidden text to its label, `current step` by default. Translate it with `ariaCurrentStepLabel`. Measured with VoiceOver in Chrome on macOS; other screen readers are not measured yet.

Give the steps a name: `aria-label` or `aria-labelledby` on `CStepper` with `steps`, which passes it to the list, or on `CStepperSteps`.

When a step change takes focus away, for example from a **Next** button in the content being closed or one that is no longer rendered, focus moves to the label of the new step. In a vertical stepper, once the content of the new step has expanded, the label or button of that step is scrolled to the middle of the viewport when it still has focus and the content that closed above it moved it out of view. A button that stays rendered and enabled, in `actions` or outside the stepper, keeps focus; announce the new step in `onStepChanged` then. Finishing does not move focus: move it to your completion message.

### Keyboard support

| Key | Function |
| --- | --- |
| <kbd>ArrowLeft</kbd> / <kbd>ArrowUp</kbd> | Moves focus to the previous step button. In a right-to-left layout <kbd>ArrowLeft</kbd> moves to the next one. |
| <kbd>ArrowRight</kbd> / <kbd>ArrowDown</kbd> | Moves focus to the next step button. In a right-to-left layout <kbd>ArrowRight</kbd> moves to the previous one. |
| <kbd>Home</kbd> / <kbd>End</kbd> | Moves focus to the first or last step button. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Opens the step of the focused button. |

The arrow keys work in the tabs pattern and in the vertical layout, skip disabled buttons and wrap from the last step to the first. In a horizontal list without panes they are left to the page. A key pressed with <kbd>Alt</kbd>, <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> is left to the browser.

# Vue Stepper Component API

> Explore the API reference for the Vue Stepper component and its parts, and discover how to effectively utilize their props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CStepper

```jsx
import { CStepper } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activeStepNumber` | `number` | `1` | The step the stepper starts on when not using `v-model`, and returns to on `reset()`. Step numbers are 1-based. |
| `ariaCurrentStepLabel` | `string` | `'current step'` | Visually hidden text added to the label of the current step when the step has no button, so a screen reader announces which step is current. |
| `beforeStepChange` | `(request: StepChangeRequest) => boolean \| void` | - | Called before every step forward and before finishing, with the number of the step the user leaves, the number of the step they go to (`null` when finishing) and whether this is the finish. Return `false` to stay on the step. Going back and `reset()` do not call it. |
| `clickableSteps` | `boolean` | `false` | Renders each step of `steps` as a button, so the user can open a step by clicking it. In linear mode only the steps already done and the next one can be opened. |
| `id` | `string` | - | Optional unique ID used for accessibility attributes like `aria-labelledby`. |
| `layout` | `string` | `'horizontal'` | Sets the layout direction of the Vue Stepper component. - `'horizontal'` – Steps in a row and the content of the current step in a pane after them. - `'vertical'` – Steps stacked vertically, with the content of each step under its label. |
| `linear` | `boolean` | `true` | Enables linear step progression. - `true`: Users can open only the steps already done and the next one. - `false`: Users can open any clickable step. Moving forward still asks `beforeStepChange`. |
| `modelValue` | `number` | - | The current active step number of the Vue Stepper (used for controlled mode with `v-model`). If this prop is not provided, the stepper uses `activeStepNumber` as its initial value. |
| `stepButtonLayout` | `string` | `'horizontal'` | Places the label of each step of a horizontal stepper beside its circle (`'horizontal'`, default) or under it (`'vertical'`). It has no effect when `layout` is `'vertical'`. |
| `steps` | `(StepperStepData \| string)[]` | - | Defines the steps of a simple stepper. Each step is a string or an object with a `label` and an optional `indicator`; the `step-N` slot holds the content of step N. For a stepper built from components, leave it out and use `CStepperSteps`, `CStep` and the other parts in the default slot. |
| `theme` | `Color` | - | Sets the color context of the component to one of CoreUI’s themed colors. |

### Events

| Name | Description |
| --- | --- |
| `finish` | Emitted when the user completes the last step. |
| `reset` | Emitted when the stepper is reset to its initial step. The stepper does not reset the forms in its steps; reset them here. |
| `stepChange` | Emitted when the active step is about to change, after `beforeStepChange` let it. |
| `stepChanged` | Emitted after the active step has changed and the new step is shown, in the vertical layout once its content has expanded. Also emitted when the parent changes `v-model`, by `reset()` when it changes the step, and when the steps end before the active step, which makes the last step active. Not emitted when the stepper starts or finishes. |
| `update:modelValue` | Emitted when the current active step changes. |

### Slots

| Name | Description |
| --- | --- |
| `default` | The parts of a stepper built from components: `CStepperSteps` with `CStep` items and `CStepperContent` with `CStepperPane` items. Ignored when `steps` is given. |
| `actions` | The action buttons of the stepper, rendered once in a `.stepper-actions` container after the step content. Receives the 1-based `step`, `isFirst`, `isLast` and the `next`, `prev`, `finish` and `reset` actions. The container is hidden once the stepper is finished. |

## CStepperSteps

```jsx
import { CStepperSteps } from '@coreui/vue-pro'
```

## CStep

```jsx
import { CStep } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `indicator` | - | - | Replaces the number of the step, for example with an icon. A complete step still shows the check mark. |

### Slots

| Name | Description |
| --- | --- |
| `default` | The label of the step, a `CStepButton` for a clickable step, and in the vertical layout a `CStepContent` with the content of the step. |

## CStepButton

```jsx
import { CStepButton } from '@coreui/vue'
```

### Events

| Name | Description |
| --- | --- |
| `click` | Event emitted when the user clicks the step button, before the stepper opens the step. Call `preventDefault()` on it to keep the step. |

## CStepContent

```jsx
import { CStepContent } from '@coreui/vue'
```

## CStepperContent

```jsx
import { CStepperContent } from '@coreui/vue-pro'
```

## CStepperPane

```jsx
import { CStepperPane } from '@coreui/vue-pro'
```

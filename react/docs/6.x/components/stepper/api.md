# React Stepper Component API

> Explore the API reference for the React Stepper component and its parts, and discover how to effectively utilize their props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CStepper

```jsx
import { CStepper } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | `((data: StepperActionsData) => ReactNode)` | - | Renders the action buttons of the stepper once, in a `.stepper-actions` container after the step content. Receives the 1-based number of the active step, whether it is the first or the last step, and the `next`, `prev`, `finish` and `reset` actions. The container is hidden once the stepper is finished. |
| `activeStepNumber` | `number` | - | Controls the currently active step number in the React Stepper component (Controlled mode). Use this prop when you want full control over the active step from the parent component. Step numbers are 1-based (1, 2, 3, ...). |
| `ariaCurrentStepLabel` | `string` | `current step` | Visually hidden text added to the label of the current step when the step has no button, so a screen reader announces which step is current. |
| `beforeStepChange` | `((request: StepChangeRequest) => boolean \| void)` | - | Called before every step forward and before finishing, with the number of the step the user leaves, the number of the step they go to (`null` when finishing) and whether this is the finish. Return `false` to stay on the step. Going back and `reset()` do not call it. |
| `className` | `string` | - | Custom CSS class name applied to the main React Stepper container. |
| `clickableSteps` | `boolean` | - | Renders each step of `steps` as a button, so the user can open a step by clicking it. In linear mode only the steps already done and the next one can be opened. |
| `defaultActiveStepNumber` | `number` | - | Sets the initial active step number for the Form Wizard when the React Stepper is used in Uncontrolled mode. Useful when you want the Stepper to manage its own state internally. Step numbers are 1-based (1, 2, 3, ...). |
| `layout` | `"horizontal" \| "vertical"` | `horizontal` | Defines the overall layout orientation of the React Stepper component. - `'horizontal'`: Steps in a row and the content of the current step in a pane after them (default). - `'vertical'`: Steps stacked vertically, with the content of each step under its label. |
| `linear` | `boolean` | `true` | Defines whether the Stepper enforces linear progression (cannot skip steps). - `true`: Users can open only the steps already done and the next one. - `false`: Users can open any clickable step. Moving forward still asks `beforeStepChange`. |
| `onFinish` | `(() => void)` | - | Callback fired when the user completes the last step of the Form Wizard. |
| `onReset` | `(() => void)` | - | Callback fired when the user triggers the reset action on the React Stepper. The stepper does not reset the forms in its steps; reset them here. |
| `onStepChange` | `((stepNumber: number) => void)` | - | Callback fired when the active step is about to change, after `beforeStepChange` let it. |
| `onStepChanged` | `((stepNumber: number) => void)` | - | Callback fired after the active step has changed and the new step is shown, in the vertical layout once its content has expanded. Also fired when the parent changes `activeStepNumber`, by `reset()` when it changes the step, and when the steps end before the active step, which makes the last step active. Not fired when the stepper starts or finishes. |
| `stepButtonLayout` | `"horizontal" \| "vertical"` | `horizontal` | Places the label of each step of a horizontal stepper beside its circle (`'horizontal'`, default) or under it (`'vertical'`). It has no effect when `layout="vertical"` is used. |
| `steps` | `string[] \| StepperStepData[]` | - | Defines the steps of a simple stepper. Each step is a string or an object with a `label`, an optional `content` and an optional `indicator`. For a stepper built from components, leave it out and use `CStepperSteps`, `CStep` and the other parts as children. |
| `theme` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |

## CStepperSteps

```jsx
import { CStepperSteps } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the list of steps. |

## CStep

```jsx
import { CStep } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the step. |
| `indicator` | `ReactNode` | - | Replaces the number of the step, for example with an icon. A complete step still shows the check mark. |

## CStepButton

```jsx
import { CStepButton } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the step button. |

## CStepContent

```jsx
import { CStepContent } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the content of the step. |

## CStepperContent

```jsx
import { CStepperContent } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the container of the panes. |

## CStepperPane

```jsx
import { CStepperPane } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the pane. |

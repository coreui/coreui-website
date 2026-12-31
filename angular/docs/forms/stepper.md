# Angular Stepper

> Build multi-step forms and form wizards with the Angular Stepper component.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

_Added in 5.5.2._

Use the Angular Stepper component to build multi-step forms (Form Wizards). It supports horizontal and vertical layouts, built-in form validation, custom indicators, and integration with Angular forms.

## Examples

This example shows a basic horizontal form wizard. Each step defines its content. The stepper's methods manage navigation between steps.

### Vertical indicator

With `stepButtonLayout="vertical"`, each step indicator sits above its label. The form content keeps its horizontal flow. Use it for compact, balanced step navigation with clearly separated steps, especially in narrow layouts.

### Vertical layout
With `layout="vertical"`, both the step indicators and the step content stack vertically. The whole wizard then guides users from top to bottom. Use it on mobile devices or in designs that prefer a vertical flow.

### Linear Form Wizard
By default (`[linear]="true"`), the Angular Stepper is a linear wizard. Users cannot skip steps.
They must finish the current step to unlock the next.

Use a linear stepper for a guided, controlled experience, such as:

- Checkout process
- Registration wizard
- Multi-step forms with validation

This ensures data integrity and keeps the flow focused.

### Non-linear Stepper

Set `[linear]="false"` for non-sequential navigation. Users can then jump freely between steps. With `validation`, an invalid current step still blocks a move forward.

Use a non-linear stepper when users should have full control over navigation, for example:

- Survey forms
- Onboarding flows where some steps are optional
- Complex multi-section forms where order doesn't matter

In non-linear mode, all steps are accessible unless disabled.

## Form Validation

The Angular Stepper supports step-by-step form validation with no extra code. Use it to ensure required fields are filled and basic data integrity holds across all steps.
The example below uses HTML5 validation and template-driven forms. Each step contains a form. With the `validation` prop enabled, users must complete each form before moving to the next step. An invalid form blocks navigation until it is valid.
`stepValidationComplete` emits `{ stepNumber, isValid }` for a step whose `valid` is `true` or `false`. `stepNumber` counts from 1. The event fires when the user moves forward from the step or calls `next()`, and on `finish()` for the active step. A move or a finish refused because of another invalid step still reports only that one step. A move through `activeStepIndex` reports nothing.

Validation and step order are checked when the user moves forward. A bound `activeStepIndex` moves the stepper without these checks. When that step is disabled or missing, the first enabled step shows and the bound value stays. Enabling the step later does not move the stepper. With `[(activeStepIndex)]` the bound value follows the user's moves. `stepper.activeStepIndex()` returns the index of the step on screen.

### Browser Validation

### Custom Validation
Beyond default HTML5 validation, you can define custom validation rules for each step, including complex logic. In the example below, built with Angular reactive forms, custom validation triggers additional UI feedback.

### Skip validation
To skip form validation and allow free navigation between steps, set `[linear]="false"`. Validation is off by default
(`[validation]="false"`):

## Accessibility (a11y)

The CoreUI Stepper is built with accessibility in mind:

- Each step button gets the ARIA role `role="tab"` and attributes like `aria-selected`, `aria-controls`, and `tabindex`.
- Step contents (stepper-pane) use `role="tabpanel"` and are linked to their trigger buttons.
- Live updates are announced to screen readers with `aria-live="polite"`.
- Keyboard navigation is fully supported.

### Keyboard Support

The Stepper supports these keys out of the box:

<div class="table-api table-responsive border rounded mb-3">

<table class="table table-bordered">
     <thead>
     <tr>
       <th>Key</th>
       <th>Function</th>
       <th>Note</th>
     </tr>
     </thead>
     <tbody>
     <tr>
       <td><kbd>ArrowLeft</kbd></td>
       <td>Moves focus to the previous step</td>
       <td rowspan="2"><code>layout="horizontal"</code></td>
     </tr>
     <tr>
       <td><kbd>ArrowRight</kbd></td>
       <td>Moves focus to the next step</td>
     </tr>
     <tr>
       <td><kbd>ArrowUp</kbd></td>
       <td>Moves focus to the previous step</td>
       <td rowspan="2"><code>layout="vertical"</code></td>
     </tr>
     <tr>
       <td><kbd>ArrowDown</kbd></td>
       <td>Moves focus to the next step</td>
     </tr>
     <tr>
       <td><kbd>Home</kbd></td>
       <td>Moves focus to the first step</td>
       <td rowspan="2"><code>[linear]="false"</code></td>
     </tr>
     <tr>
       <td><kbd>End</kbd></td>
       <td>Moves focus to the last step</td>
     </tr>
     </tbody>
</table>
</div>

## Customizing
### CSS variables

Angular CoreUI Stepper uses local CSS variables for real-time customization. Their values are set via Sass, so Sass customization still works.

```scss
.stepper {
  --cui-stepper-steps-gap: #{$stepper-steps-gap};
  --cui-stepper-step-gap: #{$stepper-step-gap};
  --cui-stepper-step-button-width: #{$stepper-step-button-width};
  --cui-stepper-step-button-color: #{$stepper-step-button-color};
  --cui-stepper-step-button-active-color: #{$stepper-step-button-active-color};
  --cui-stepper-step-button-complete-color: #{$stepper-step-button-complete-color};
  --cui-stepper-step-button-disabled-color: #{$stepper-step-button-disabled-color};
  --cui-stepper-step-indicator-width: #{$stepper-step-indicator-width};
  --cui-stepper-step-indicator-height: #{$stepper-step-indicator-height};
  --cui-stepper-step-indicator-bg: #{$stepper-step-indicator-bg};
  --cui-stepper-step-indicator-color: #{$stepper-step-indicator-color};
  --cui-stepper-step-indicator-border-width: #{$stepper-step-indicator-border-width};
  --cui-stepper-step-indicator-border-color: #{$stepper-step-indicator-border-color};
  --cui-stepper-step-indicator-transition: #{$stepper-step-indicator-transition};
  --cui-stepper-step-indicator-active-color: #{$stepper-step-indicator-active-color};
  --cui-stepper-step-indicator-active-bg: #{$stepper-step-indicator-active-bg};
  --cui-stepper-step-indicator-active-border-color: #{$stepper-step-indicator-active-border-color};
  --cui-stepper-step-indicator-complete-color: #{$stepper-step-indicator-complete-color};
  --cui-stepper-step-indicator-complete-bg: #{$stepper-step-indicator-complete-bg};
  --cui-stepper-step-indicator-complete-border-color: #{$stepper-step-indicator-complete-border-color};
  --cui-stepper-step-indicator-disabled-color: #{$stepper-step-indicator-disabled-color};
  --cui-stepper-step-indicator-disabled-bg: #{$stepper-step-indicator-disabled-bg};
  --cui-stepper-step-indicator-disabled-border-color: #{$stepper-step-indicator-disabled-border-color};
  --cui-stepper-step-indicator-focus-box-shadow: #{$stepper-step-indicator-focus-box-shadow};
  --cui-stepper-step-indicator-icon: #{$stepper-step-indicator-icon};
  --cui-stepper-step-indicator-icon-color: #{$stepper-step-indicator-icon-color};
  --cui-stepper-step-indicator-icon-size: #{$stepper-step-indicator-icon-size};
  --cui-stepper-step-connector-height: #{$stepper-step-connector-height};
  --cui-stepper-step-connector-gap: #{$stepper-step-connector-gap};
  --cui-stepper-step-connector-bg: #{$stepper-step-connector-bg};
  --cui-stepper-step-connector-complete-bg: #{$stepper-step-connector-complete-bg};
  --cui-stepper-step-connector-transition: #{$stepper-step-connector-transition};
  --cui-stepper-step-content-transition: #{$stepper-step-content-transition};
}
```

#### How to use CSS variables

### Sass variables

```scss
$stepper-steps-gap:                             .5rem !default;
$stepper-step-gap:                              .5rem !default;
$stepper-step-button-width:                     8rem !default;
$stepper-step-button-color:                     var(--cui-secondary-color) !default;
$stepper-step-button-active-color:              var(--cui-secondary-color) !default;
$stepper-step-button-complete-color:            var(--cui-secondary-color) !default;
$stepper-step-button-disabled-color:            var(--cui-secondary-color) !default;
$stepper-step-indicator-width:                  2rem !default;
$stepper-step-indicator-height:                 2rem !default;
$stepper-step-indicator-color:                  var(--cui-secondary) !default;
$stepper-step-indicator-bg:                     transparent !default;
$stepper-step-indicator-border-width:           var(--cui-border-width) !default;
$stepper-step-indicator-border-color:           var(--cui-border-color) !default;
$stepper-step-indicator-transition:             color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out !default;
$stepper-step-indicator-active-color:           var(--cui-primary) !default;
$stepper-step-indicator-active-bg:              rgba(var(--cui-primary-rgb), .05) !default;
$stepper-step-indicator-active-border-color:    var(--cui-primary) !default;
$stepper-step-indicator-complete-color:         var(--cui-white) !default;
$stepper-step-indicator-complete-bg:            var(--cui-primary) !default;
$stepper-step-indicator-complete-border-color:  var(--cui-primary) !default;
$stepper-step-indicator-disabled-color:         var(--cui-secondary) !default;
$stepper-step-indicator-disabled-bg:            transparent !default;
$stepper-step-indicator-disabled-border-color:  var(--cui-border-color) !default;
$stepper-step-indicator-focus-box-shadow:       $focus-ring-box-shadow !default;
$stepper-step-indicator-icon:                   url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cpolygon fill='var(--ci-primary-color, currentColor)' points='200.359 382.269 61.057 251.673 82.943 228.327 199.641 337.731 428.686 108.687 451.314 131.313 200.359 382.269' class='ci-primary'/%3E%3C/svg%3E") !default;
$stepper-step-indicator-icon-color:             var(--cui-white) !default;
$stepper-step-indicator-icon-size:              1rem !default;

$stepper-step-connector-height:                 .125rem !default;
$stepper-step-connector-gap:                    1rem !default;
$stepper-step-connector-bg:                     var(--cui-secondary-bg) !default;
$stepper-step-connector-complete-bg:            var(--cui-primary) !default;
$stepper-step-connector-transition:             background-color .15s ease-in-out !default;

$stepper-step-content-transition:               height .3s ease-in-out !default;
```

### Button Templates
Customize step buttons with templates. Use them for custom step indicators and labels, or to add icons and custom HTML content.

## API reference

### Stepper Module

```ts
import { NgModule } from '@angular/core';
import { StepperModule } from '@coreui/angular-pro';

@NgModule({
  imports: [StepperModule]
})
export class CustomAppModule {}
```

### Stepper Standalone

```ts
import { Component } from '@angular/core';
import { StepContentComponent, StepperComponent } from '@coreui/angular-pro';

@Component({
  template: `
    <c-stepper>
      <c-stepper-step label="Step 1">
        <p>This is the content of step 1.</p>
      </c-stepper-step>
    </c-stepper>
  `,
  imports: [StepperComponent, StepContentComponent],
  standalone: true
})
export class CustomAppComponent {}
```

### c-stepper
_component_

<br />

```jsx
import { StepperComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activeStepIndex` | `number` | `undefined` | Active step index. Without it, falls back to `defaultActiveStepIndex` (`0`). Moves the stepper without validation or step order. A disabled or missing step gives the first enabled step. |
| `defaultActiveStepIndex` | `number` | `0` | Initial active step index, also the step `reset()` returns to. When that step is disabled or out of range, the first enabled step is used. |
| `id` | `string` | `'stepper-<nextId>'` | Unique id of the stepper. Generated if not set. |
| `layout` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout orientation: - `'horizontal'`: step indicators and content placed horizontally (default). - `'vertical'`: step indicators and content stacked vertically. `'vertical'` suits mobile or narrow designs. |
| `linear` | `boolean` | `true` | Linear progression: steps cannot be skipped. - `true`: users complete steps in order. - `false`: users jump freely between steps. |
| `stepButtonLayout` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout of the step indicator (icon and label): - `'vertical'`: label below the icon. - `'horizontal'`: label beside the icon (default). No effect with `layout="vertical"`. |
| `validation` | `boolean` | `false` | Step validation: each step must be valid before advancing to the next. |

### Events

| Name | Description |
| --- | --- |
| `activeStepIndexChange` | Emits the active step index when the user, `next()`, `prev()` or `reset()` changes the step. |
| `finished` | Emits `true` when the user completes the last step of the Form Wizard. Use it to submit or redirect. Emits `false` at start and when `reset()` follows a finish. |
| `onReset` | Emits when the user triggers `reset()`. Use it to reset or clear related form data. |
| `stepValidationComplete` | Emits after a step's validation check, when the user moves forward from it or finishes on it. Carries the step number (from 1) and the result (`true` or `false`). Only with `validation`, for a step that binds `valid`. |

##### Methods
  
| name | description | type |
| ---- | ----------- | ---- |
| `finish` | Triggers the finish action, marking the stepper as completed. | `void` |
| `reset` | Emits `onReset`, then returns to `defaultActiveStepIndex` (the first enabled step when it is disabled). | `void` |
| `next` | Moves to the next step, if available and valid. | `void` |
| `prev` | Moves to the previous step, if available. | `void` |

<br />

### c-stepper-step
_component_

<br />

```jsx
import { StepperStepComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Whether the step is disabled. |
| `id` | `string` | `undefined` | Id prefix of the step button and panel: `<id>-step-<index>`. Without it, the stepper id. |
| `indicator` | `string \| TemplateRef<any>` | `step number, from 1` | Indicator shown in the step. A `TemplateRef` for custom icons. |
| `indicatorCtx` | `unknown` | `undefined` | Context passed to `indicator` when it is a `TemplateRef`. |
| `label` | `string \| TemplateRef<any>` | - | Label of the step, required. A `TemplateRef` for custom labels. |
| `labelCtx` | `unknown` | `undefined` | Context passed to `label` when it is a `TemplateRef`. |
| `valid` | `boolean \| null` | `undefined` | Whether the step is valid. Can mark it as completed successfully. |

<br />

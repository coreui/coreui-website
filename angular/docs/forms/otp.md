# Angular One Time Password (OTP) Input Component

> Angular One Time Password (OTP) input offers automatic navigation, paste support, validation, and customizable options for authentication flows.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

_Added in 5.5.23._

## Example

The `c-one-time-password` component and `cOtp` directive create secure Angular OTP input fields. They offer automatic character navigation and validation. Use them for two-factor authentication, SMS verification codes, and secure login flows.

## One-time password types

The one-time password input supports several input types.

## Placeholders

Show placeholder text in the OTP input fields as a visual cue. Use a single character for all fields, or a different placeholder for each field.

## Pre-filled values

Set the initial value with `defaultValue`.

## Input modes

Control user input behavior with linear and non-linear modes.

## Auto-submit

Enable automatic form submission when all one-time password fields are completed.

## Custom layouts

Create custom one-time password layouts with separators and different field counts.

## Sizing variants

Choose small, normal (default), or large inputs to match our similarly sized text inputs.

## Disabled state

Disable the entire one-time password input by adding the `disabled` prop.

## Readonly state

<span class="badge bg-info badge-sm">~5.7.46</span> Use the `readonly` prop, or a `readonly()` rule of signal forms, to make the one-time password input non-editable but still selectable.

`readOnly` is deprecated. `ng generate @coreui/angular-pro:readonly-input-migration` renames it to `readonly` in templates and warns about places to change by hand. With Prettier in the project, the CLI then formats each changed file in full.

## Validation state

Use the `valid` prop to indicate input validity. `[valid]="false"` also sets `aria-invalid="true"` on every `cOtp` input.

## Forms

CoreUI One Time Password (OTP) Input for Angular supports reactive, template-driven and signal forms.

### Reactive

Bind the OTP Input value to a form control with the `formControlName` directive.

### Template-driven

Register the control with `ngModel` and a `name`. The form (`#otpForm="ngForm"`) holds its value.

### Signal forms

Bind a field of the form to the component with the `[formField]` directive. The code, its validation state and the touched flag stay in the signal model.

## Accessibility (a11y)
The one-time password input follows WCAG guidelines for form inputs.

- __Slot names__: `ariaLabel` names each slot, `Digit 1 of 6` by default. A slot with its own non-blank `aria-label` or a `<label>` keeps that name; a `title` becomes its description. The names are set in the browser: server-rendered slots get them on hydration.
- __Group name__: The container has `role="group"`. Name it with `aria-labelledby` pointing at the visible label, or with `aria-label`. A `<label for>` pointing at `c-one-time-password` names nothing.
- __Keyboard navigation__: Full keyboard support with arrow keys, Tab, and Backspace.
- __Validation__: With `[valid]="false"`, each slot gets `aria-invalid="true"`.
- __Focus management__: Automatic focus handling for navigation.

### Customizing accessibility

<span class="badge bg-info badge-sm">~5.7.45</span> Pass a function to `ariaLabel` to translate the slot names or to word them differently. It receives the slot index, from 0, and the number of slots. It runs again when the function, the slots or a signal it reads change.

### Keyboard support

| Key | Action |
| --- | --- |
|<kbd>ArrowLeft</kbd> |  Move focus to the previous field |
|<kbd>ArrowRight</kbd>  | Move focus to the next field |
|<kbd>Backspace</kbd>  | Delete the current character or move to the previous field (if empty) |
|<kbd>Tab</kbd>  | Move to the next focusable element (respects linear mode) |
|<kbd>Shift</kbd> + <kbd>Tab</kbd>  | Move to the previous focusable element |
|<kbd>Ctrl</kbd> + <kbd>V</kbd> / <kbd>Cmd</kbd> + <kbd>V</kbd>  | Paste clipboard content and auto-fill fields |

## Customizing

### CSS Classes

The One Time Password Input components use the following CSS classes:

- `.form-otp`: Applied to the wrapper container
- `.form-otp-sm`: Small size variant
- `.form-otp-lg`: Large size variant
- `.form-otp-control`: Applied to individual input elements

### Sass variables

```scss
$form-otp-gap:                         .125rem !default;
$form-otp-control-width:               2rem !default;
$form-otp-control-padding-y:           $input-padding-y !default;
$form-otp-control-padding-x:           0 !default;
$form-otp-control-font-family:         $input-font-family !default;
$form-otp-control-font-size:           $input-font-size !default;
$form-otp-control-font-weight:         $input-font-weight !default;
$form-otp-control-line-height:         $input-line-height !default;
$form-otp-control-color:               $input-color !default;
$form-otp-control-bg:                  $input-bg !default;
$form-otp-control-border-width:        $input-border-width !default;
$form-otp-control-border-color:        $input-border-color !default;
$form-otp-control-border-radius:       $input-border-radius !default;
$form-otp-control-box-shadow:          $input-box-shadow !default;
$form-otp-control-transition:          $input-transition !default;
$form-otp-control-focus-color:         $input-focus-color !default;
$form-otp-control-focus-bg:            $input-focus-bg !default;
$form-otp-control-focus-border-color:  $input-focus-border-color !default;
$form-otp-control-focus-box-shadow:    $input-focus-box-shadow !default;

$form-otp-control-width-sm:            1.5rem !default;
$form-otp-control-padding-y-sm:        $input-padding-y-sm !default;
$form-otp-control-padding-x-sm:        0 !default;
$form-otp-control-font-size-sm:        $input-font-size-sm !default;
$form-otp-control-border-radius-sm:    $input-border-radius-sm !default;

$form-otp-control-width-lg:            2.5rem !default;
$form-otp-control-padding-y-lg:        $input-padding-y-lg !default;
$form-otp-control-padding-x-lg:        0 !default;
$form-otp-control-font-size-lg:        $input-font-size-lg !default;
$form-otp-control-border-radius-lg:    $input-border-radius-lg !default;
```

## API reference

### OTP Module

```ts
import { NgModule } from '@angular/core';
import { OneTimePasswordModule } from '@coreui/angular-pro';

@NgModule({
  imports: [OneTimePasswordModule]
})
export class CustomAppModule {}
```

### OTP Standalone

```ts
import { Component } from '@angular/core';
import { OneTimePasswordComponent, OtpDirective } from '@coreui/angular-pro';

@Component({
  template: `
    <c-one-time-password>
      <input cOtp />
      <input cOtp />
      <input cOtp />
      <input cOtp />
    </c-one-time-password>
  `,
  imports: [OneTimePasswordComponent, OtpDirective]
})
export class CustomAppComponent {}
```

### c-one-time-password
_component_

<br />

```jsx
import { OneTimePasswordComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `object` | `(index, total) => `Digit ${index + 1} of ${total}`` | Names the slots: returns the `aria-label` of a slot from its index (0-based) and the number of slots. A slot with its own `aria-label` or `<label>` keeps that name. An empty string adds none. |
| `autoSubmit` | `boolean` | `false` | Automatically submit the form when all one-time password fields are filled. |
| `defaultValue` | `string \| number` | `undefined` | Initial value for Angular one-time password input. |
| `disabled` | `boolean` | `false` | Disable all one-time password (OTP) input fields. |
| `linear` | `boolean` | `true` | Enforce sequential input (users must fill fields in order). |
| `masked` | `boolean` | `false` | Show input as a password (masked characters). |
| `placeholder` | `string` | `''` | Placeholder text for input fields. Single character applies to all fields, longer strings apply character-by-character. |
| `readonly` | `boolean` | `false` | Make the Angular OTP input component read-only. Signal Forms set it from a `readonly()` rule. |
| `readOnly` | `boolean` | `false` | Make the Angular OTP input component read-only. |
| `sizing` | `'' \| 'sm' \| 'lg'` | `undefined` | Sets the visual size of the Angular one-time password (OTP) input. Use 'sm' for small or 'lg' for large input fields. |
| `type` | `'number' \| 'text'` | `'number'` | Input validation type: 'number' for digits only, or 'text' for free text. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid, which also sets `aria-invalid="true"` on every input, `undefined` none. Do not bind `aria-invalid` on the inputs as well. |
| `value` | `string \| number` | `undefined` | Current value for OTP input. |

### Events

| Name | Description |
| --- | --- |
| `complete` | Callback triggered when all Angular one-time password (OTP) fields are filled. |
| `valueChange` | Event triggered when the Angular one-time password (OTP) value changes. |

<br />

### input[cOtp]
_directive_

<br />

```jsx
import { OtpDirective } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Disabled state of the slot, overwritten by the `disabled` state of `c-one-time-password`. |
| `placeholder` | `string` | `''` | Placeholder for the slot. A string longer than one character is spread across the slots, one character each; when unset the parent component's placeholder is used. |
| `value` | `string \| number` | `''` | Value of the slot, kept in sync with the input element. |

<br />

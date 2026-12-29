# Angular Form Components

> Examples and usage guidelines for Angular form control styles, layout options, and custom components for many kinds of forms.

## Overview
CoreUI’s form controls expand on our Rebooted form styles with classes. Use these classes to opt into customized
displays that render more consistently across browsers and devices.

Use an appropriate `type` attribute on all inputs (e.g., `email` for email address or `number` for numerical
information). It enables newer input controls like email verification, number selection, and more.

## Form text
Block-level or inline-level form text can be created using `cFormText`.

Explicitly associate form text with its form control using the `aria-describedby` attribute. Assistive technologies,
such as screen readers, then announce this form text when the user focuses or enters the control.

Style form text below inputs with `cFormText`. A block-level element gets a top margin for spacing from the inputs
above.

Inline text can use any typical inline HTML element (`span`, `small`, or another) with only the `.form-text` class.

## Disabled forms
Add the `disabled` boolean attribute on an input to prevent user interactions and make it appear lighter.

Add the disabled attribute to a `fieldset` to disable all the controls within. Browsers treat all native form controls
(`input`, `select`, and `button` elements) inside a `fieldset disabled` as disabled. This blocks both keyboard and mouse
interactions on them.

However, if your form also includes custom button-like elements such as `<a cButton>`, they only get
`pointer-events: none`. They stay focusable and operable with the keyboard. For these controls, you must add
`tabindex="-1"` to prevent focus and `aria-disabled="true"` to signal their state to assistive technologies.

## API reference
### Form Module

```typescript
import { FormModule } from '@coreui/angular';

@NgModule({
    imports: [FormModule,]
})
export class AppModule { }
```

### cFormText
_directive_

```jsx
import { FormTextDirective } from '@coreui/angular'
```

# Angular Range Component

> Custom Angular Range inputs give consistent cross-browser styling and built-in customization.

## Overview
Create custom range controls with `<input cFormControl type="range">`. The track (the background) and thumb (the
value) are both styled to look the same across browsers. Only Firefox supports "filling" its track
from the left or right of the thumb to visually indicate progress, so we do not currently support it.

## Disabled
Add the `disabled` boolean attribute on an input to give it a grayed-out appearance and remove pointer events.

## Min and max
Range inputs have implicit values for `min="0"` and `max="100"`. Set new values with the `min` and `max` attributes.

## Steps
By default, range inputs "snap" to integer values. To change this, specify a step value. The example below doubles the number of steps with `step="0.5"`.

## API reference
### Form Module

```typescript
import { FormModule } from '@coreui/angular';

@NgModule({
    imports: [FormModule,]
})
export class AppModule { }
```

### cFormControl
_directive_

Works with `input` HTML tag of `type="range"`.

{/* todo: */}
{/* ```jsx
import { FormControlDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `plaintext` | `boolean` | `false` | Render the component styled as plain text. Removes the default form field styling and preserve the correct margin and padding. Recommend to use alongside `readonly` |
| `sizing` | `'' \| 'sm' \| 'lg'` | `undefined` | Size the component small or large. |
| `type` | `Omit<InputType, 'checkbox' \| 'radio'>` | `'text'` | Specifies the type of input element. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid, which also sets `aria-invalid="true"` (not on button-like, `color` and `hidden` inputs, where `aria-invalid` is left to the page), `undefined` none. Do not bind `aria-invalid` on the same element as well. | */}

#### Inputs

| name | description | type | default |
| ---- | ----------- | ---- | ------- |
| `max` | Specifies the maximum value for the component. | `number` | _100_ |
| `min` | Specifies the minimum value for the component. | `number` | _0_ |
| `step` | Specifies the interval between legal numbers in the component. | `number` |_1_|
| `type` | Specifies the HTML type of the input element. | `range` |__required__|
| `value` | The value attribute of the input. | `number` | _min + (max - min) / 2_ |
| `disabled` | Toggle the disabled state for the component. | `boolean` | _false_ |

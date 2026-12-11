# Angular Form Control Components

> Angular input and textarea components. Upgrade textual form controls with custom styles, sizing, focus states, and more.

## Example

### Sizing
Set heights using the `sizing` property like `sizing="lg"` and `sizing="sm"`.

### Disabled
Add the `disabled` boolean attribute on an input to give it a grayed-out appearance and remove pointer events.

### Readonly
Add the `readonly` boolean attribute on an input to prevent changes to its value. Read-only inputs appear lighter, like disabled inputs, but keep the standard cursor.

### Readonly plain text
To style `input readonly` elements as plain text, use the `plaintext` boolean property. It removes the default form field styling and preserves the correct margin and padding.

### File input

### Color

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

Works with `input` and `textarea` HTML tags.

```jsx
import { FormControlDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `plaintext` | `boolean` | `false` | Render the component styled as plain text. Removes the default form field styling and preserve the correct margin and padding. Recommend to use alongside `readonly` |
| `sizing` | `'' \| 'sm' \| 'lg'` | `undefined` | Size the component small or large. |
| `type` | `Omit<InputType, 'checkbox' \| 'radio'>` | `'text'` | Specifies the type of input element. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid, which also sets `aria-invalid="true"` (not on button-like, `color` and `hidden` inputs, where `aria-invalid` is left to the page), `undefined` none. Do not bind `aria-invalid` on the same element as well. |

### cLabel
_directive_

```jsx
import { FormLabelDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cLabel` | `'' \| 'col'` | `''` | For horizontal forms set labels to 'col' and make them vertically centered with their associated form controls. |
| `sizing` | `'' \| 'sm' \| 'lg'` | `undefined` | Size the label small or large. |

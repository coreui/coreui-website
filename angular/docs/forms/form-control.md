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
| `plaintext` | `boolean` | `false` | Styled as plain text: no form field styling, margin and padding kept. Recommended with `readonly`. |
| `sizing` | `'' \| 'sm' \| 'lg'` | `undefined` | Size of the component. |
| `type` | `Omit<InputType, 'checkbox' \| 'radio'>` | `'text'` | Input type. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid (also sets `aria-invalid="true"`), `undefined` none. On button-like, `color` and `hidden` inputs `aria-invalid` is left to the page. Do not bind `aria-invalid` on the same element as well. |

### cLabel
_directive_

```jsx
import { FormLabelDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cLabel` | `'' \| 'col'` | `''` | 'col' for horizontal forms: centers the label vertically with its form control. |
| `sizing` | `'' \| 'sm' \| 'lg'` | `undefined` | Size of the label. |

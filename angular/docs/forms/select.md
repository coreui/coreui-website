# Angular Select Component

> Angular Select directive. Customize the native select with CSS that changes the element's initial appearance.

## Examples

### Sizing
Choose small or large custom selects to match our similarly sized text inputs.

### Select Multiple
The `multiple` attribute is also supported:

### HTML Size
As is the HTML `size` property:

### Disabled
Add the `disabled` boolean attribute on a `select` to give it a grayed-out appearance and remove pointer events.

## API reference
### Form Module

```typescript
import { FormModule } from '@coreui/angular';

@NgModule({
    imports: [FormModule,]
})
export class AppModule { }
```

### cSelect
_directive_

```jsx
import { FormSelectDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `sizing` | `'' \| 'sm' \| 'lg'` | `undefined` | Size the component small or large. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid, which also sets `aria-invalid="true"`, `undefined` none. Do not bind `aria-invalid` on the same element as well. |

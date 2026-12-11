# Angular Checkbox, Radio & Switch Component

> Angular checkbox, radio, and switch components create consistent cross-browser and cross-device checkboxes and radios.

## Approach
`c-form-check` replaces browser default checkboxes and radios. Checkboxes select one or several options in a list.
Radios select one option from many.

## Checkbox

### Indeterminate
Set the `indeterminate` property to use the `:indeterminate` pseudo-class on a checkbox.

### Disabled checkbox
Add the `disabled` attribute. The associated `cFormCheckLabel` then gets a lighter color to indicate the input's state.

## Radio button

### Radios in forms

### Disabled radio button
Add the `disabled` attribute. The associated `cFormCheckLabel` then gets a lighter color to indicate the input's state.

## Switch
A switch has the markup of a custom checkbox but uses the `switch` boolean property to render a toggle switch.
Switches also support the `disabled` attribute.

### Switch size

### Switches in forms

## Layout
### Default (stacked)

### Inline
Group checkboxes or radios on the same horizontal row by adding the `inline` boolean property to any `c-form-check`.

### Without labels
Still provide an accessible name for assistive technologies, for instance with `aria-label`.

## Toggle buttons
Create button-like checkboxes and radio buttons: add `class="btn-check"` to the input and `cButton` to its
`cFormCheckLabel` label.
You can also group these toggle buttons in a button group.
### Checkbox toggle buttons

### Radio toggle buttons

### Outlined styles
Button variants, such as the outlined styles, are supported.

## API reference

### Form Module

```typescript
import { FormModule } from '@coreui/angular';

@NgModule({
    imports: [FormModule,]
})
export class AppModule { }
```

### c-form-check
_component_

```jsx
import { FormCheckComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `inline` | `boolean` | `false` | Group checkboxes or radios on the same horizontal row. |
| `reverse` | `boolean` | `false` | Put checkboxes or radios on the opposite side. |
| `sizing` | `'' \| 'lg' \| 'xl'` | `undefined` | Size the component large or extra large. Works only with `[switch]="true"` |
| `switch` | `boolean` | `false` | Render a toggle switch on for checkbox. |

### cFormCheckInput
_directive_

```jsx
import { FormCheckInputDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `indeterminate` | `boolean` | `false` | Set component indeterminate state. |
| `type` | `'checkbox' \| 'radio'` | `'checkbox'` | Specifies the type of component. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid, which also sets `aria-invalid="true"`, `undefined` none. Do not bind `aria-invalid` on the same element as well. |

### cFormCheckLabel
_directive_

```jsx
import { FormCheckLabelDirective } from '@coreui/angular'
```

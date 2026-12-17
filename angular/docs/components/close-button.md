# Angular Close Button Component

> A generic Angular close button directive for dismissing content like modals and alerts.

## Examples

### Basic
Use `cButtonClose` to let users dismiss or close a component. Default styling is limited but highly customizable. Modify the Sass variables to replace the default background-image.

### Disabled
Disabled close buttons change their `opacity`. They also get `pointer-events: none` and `user-select: none` to prevent hover and active states from triggering.

### White variant
Set the `white` boolean property for a white `cButtonClose`.

### Sizing
Choose the default, `lg` or `sm` size.

## Accessibility

The button is named `Close`. Set `aria-label` to name it in the language of the page, as an attribute or a binding (`[aria-label]`, `[attr.aria-label]`). A binding to `null` or an empty string removes the default. A `title` or text inside the button does not replace it: repeat that text in `aria-label`.

## API reference

### ButtonModule

```typescript
import { ButtonModule } from '@coreui/angular';

@NgModule({
    imports: [ButtonModule,]
})
export class AppModule { }
```

### cButtonClose
_directive_

```jsx
import { ButtonCloseDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` | Active state of the component. |
| `color` | `string` | `'primary'` | Themed color of the component. |
| `dark` | `boolean` | `false` | Dark color scheme. On `cTheme`, overrides `colorScheme`. |
| `disabled` | `boolean` | `false` | Disables the component. |
| `shape` | `string` | - | Shape of the component. |
| `size` | `'' \| 'sm' \| 'lg'` | `''` | Size of the component. |
| `tabindex` | `number` | `undefined` | Tab order of the element. |
| `type` | `ButtonType` | `'button'` | Type of the button. Always set it on a `<button>` element. Browsers may use different default types. |
| `variant` | `'ghost' \| 'outline'` | - | Button variant. |
| `white` | `boolean` | `false` | White instead of the default color. |

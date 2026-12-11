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
| `active` | `boolean` | `false` | Toggle the active state for the component |
| `color` | `string` | `'primary'` | Sets the color context of the component to one of CoreUI’s themed colors |
| `dark` | `boolean` | `false` | Applies the dark color scheme. On `cTheme` it takes precedence over `colorScheme`. |
| `disabled` | `boolean` | `false` | Toggle the disabled state for the component. |
| `shape` | `string` | - | Select the shape of the component. |
| `size` | `'' \| 'sm' \| 'lg'` | `''` | Size the component small or large. |
| `tabindex` | `number` | `undefined` | The tabindex attribute specifies the tab order of an element (when the "tab" button is used for navigating). |
| `type` | `ButtonType` | `'button'` | Specifies the type of button. Always specify the type attribute for the `<button>` element. Different browsers may use different default types for the `<button>` element. |
| `variant` | `'ghost' \| 'outline'` | - | Set the button variant to an outlined button or a ghost button. |
| `white` | `boolean` | `false` | Change the default color to white. |

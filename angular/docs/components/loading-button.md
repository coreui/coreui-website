# Angular Loading Button Component

> Angular Loading Button shows its loading state with a built-in indicator, bridging the gap between action and feedback.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Examples

Cancellable on click by default.

### Border (default spinner)

### Grow

### Disabled on loading

Non-cancellable on click.

## API reference

### LoadingButton Module

```typescript
import { LoadingButtonModule } from '@coreui/angular-pro';

@NgModule({
  imports: [LoadingButtonModule,]
})
export class AppModule { }
```

### cLoadingButton
_component_

```jsx
import { LoadingButtonComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` | Active state of the component. |
| `color` | `string` | `'primary'` | Themed color of the component. |
| `disabled` | `boolean` | `false` | Disables the component. |
| `disabledOnLoading` | `boolean` | `false` | Disables the button while loading. |
| `loading` | `boolean` | `false` | Loading state. `true` starts the animation. |
| `shape` | `string` | - | Shape of the component. |
| `size` | `'' \| 'sm' \| 'lg'` | `''` | Size of the component. |
| `spinnerType` | `'border' \| 'grow'` | `'border'` | Spinner type. |
| `tabindex` | `number` | `undefined` | Tab order of the element. |
| `type` | `ButtonType` | `'button'` | Type of the button. Always set it on a `<button>` element. Browsers may use different default types. |
| `variant` | `'ghost' \| 'outline'` | - | Button variant. |

### Events

| Name | Description |
| --- | --- |
| `loadingChange` | Emits `loading` at start and on each change. |

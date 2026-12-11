# Angular Button Group Component

> Angular Button Group component groups a series of buttons and powers them with TypeScript.

## Basic example

Wrap a series of `<button cButton>` elements in the `<c-button-group>` component.

##### Ensure the correct `role` and provide a label

Provide a proper `role` attribute so assistive technologies (e.g. screen readers) can communicate that a series of buttons is grouped. Use `role="group"` for button groups and `role="toolbar"` for toolbars.

Also give groups and toolbars an understandable label. Otherwise, most assistive technologies will not announce them, despite the specific role attribute. These examples use `aria-label`, but options such as `aria-labelledby` also work.

## Mixed styles

## Outlined styles

## Checkbox and radio button groups

Combine button-like checkbox and radio toggle buttons into a seamless-looking button group.

## Button toolbar

Join sets of button groups into button toolbars for more complicated components. Use utility classes as needed to space out groups, buttons, and more.

You can combine input groups with button groups in your toolbars. As in the example above, you’ll likely need some utilities to space items correctly.

## Sizing

Set the size property on the `<c-button-group>` component to size the entire group, instead of each button individually.

## Nesting

To combine dropdown menus with a series of buttons, put a `<c-dropdown>` with `variant="btn-group"` in the group.

## Vertical variation

Create a set of buttons that appear vertically stacked rather than horizontally. **Split button dropdowns are not supported here.**

## API

### ButtonGroup Module

```typescript
import { ButtonGroupModule } from '@coreui/angular';

@NgModule({
  imports: [ButtonGroupModule,]
})
export class AppModule {}
```

### c-button-group
_component_

```jsx
import { ButtonGroupComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `role` | `string` | `'group'` | Default role attr for ButtonGroup |
| `size` | `'' \| 'sm' \| 'lg'` | - | Size the component small or large. |
| `vertical` | `boolean` | `false` | Create a set of buttons that appear vertically stacked rather than horizontally. Split button dropdowns are not supported here. |

### c-button-toolbar
_component_

```jsx
import { ButtonToolbarComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `role` | `string` | `'toolbar'` | Default role attr for ButtonToolbar |

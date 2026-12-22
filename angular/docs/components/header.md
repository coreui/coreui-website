# Angular Header Component

> Angular Header component is a responsive navigation header with support for branding, links, dropdowns, and more.

## Supported content

Headers come with built-in support for these sub-components:

- `c-header-brand` for your company, product, or project name
- `c-header-nav` for a full-height and lightweight navigation (including support for dropdowns)
- `cHeaderToggler` for use with navigation toggling. Its default name is "Toggle navigation". Set your own `aria-label`
  to translate it or to name what it toggles, for example "Toggle sidebar navigation". An `aria-label` bound to `null`
  or `undefined` leaves the toggler without a name.
- `cHeaderText` for adding vertically centered strings of text
- `cHeaderDivider` to separate subheaders
- Flex and spacing utilities for any form controls and actions

## Examples
The example below shows all the sub-components in a responsive light-themed header. It collapses automatically at the `lg` (large) breakpoint.

## API reference

### Header Module

```typescript
import { HeaderModule } from '@coreui/angular';

@NgModule({
imports: [HeaderModule,]
})
export class AppModule { }
```

### c-header
_component_

```jsx
import { HeaderComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `container` | `Container` | - | Optional container wrapping the children. |
| `position` | `Positions` | - | Non-static position of the header. |
| `role` | `string` | `'banner'` | Role of the header. |

### c-header-brand
_component_

```jsx
import { HeaderBrandComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `role` | `string` | `'button'` | Role of the brand. |

### c-header-nav
_component_

```jsx
import { HeaderNavComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `role` | `string` | `'navigation'` | Role of the nav. |

### c-header-text
_component_

```jsx
import { HeaderTextComponent } from '@coreui/angular'
```

### cHeaderToggler
_directive_

```jsx
import { HeaderTogglerDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | - | Accessible name of the toggler, written when set. Unsetting it keeps the last name. |
| `type` | `string` | `'button'` | Type of the button. |

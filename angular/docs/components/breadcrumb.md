# Angular Breadcrumb Component

> Angular Breadcrumb component shows the current location within a navigational hierarchy and adds separators automatically.

## Example

The breadcrumb navigation links back to each previous page the user navigated through. It shows the current location in a website or an application. Separators are added automatically.

## Dividers

Dividers are automatically added in CSS through [`::before`](https://developer.mozilla.org/en-US/docs/Web/CSS/::before) and [`content`](https://developer.mozilla.org/en-US/docs/Web/CSS/content). Change them with the local CSS custom property `--cui-breadcrumb-divider` or the `$breadcrumb-divider` Sass variable. Use `$breadcrumb-divider-flipped` for its RTL counterpart, if needed. By default, the Sass variable applies, as a fallback to the custom property. This gives a global divider you can override at any time without recompiling CSS.

When modifying via Sass, the [quote](https://sass-lang.com/documentation/modules/string#quote) function is required to generate the quotes around a string. For example, with `>` as the divider:

```scss
$breadcrumb-divider: quote(">");
```

You can also use an **embedded SVG icon**. Apply it via our CSS custom property or the Sass variable.

```scss
$breadcrumb-divider: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Cpath d='M2.5 0L1 1.5 3.5 4 1 6.5 2.5 8l4-4-4-4z' fill='currentColor'/%3E%3C/svg%3E");
```

To remove the divider, set `--cui-breadcrumb-divider: '';` (empty strings in CSS custom properties count as a value), or set the Sass variable to `$breadcrumb-divider: none;`.

```scss
$breadcrumb-divider: none;
```

## Accessibility

Breadcrumbs provide navigation. `c-breadcrumb` sets `role="navigation"` and `aria-label="breadcrumb"`. Set your own `aria-label` on `c-breadcrumb` to translate it. `c-breadcrumb-router` keeps "breadcrumb". An `aria-label` bound to `null` or `undefined` leaves the breadcrumb without a name. Set `[active]="true"` on the last item to add `aria-current="page"`. `c-breadcrumb-router` does this for you.

For more information, see the [WAI-ARIA Authoring Practices for the breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/).

## API

### Breadcrumb Module

```typescript
import { BreadcrumbModule } from '@coreui/angular';

@NgModule({
  imports: [BreadcrumbModule,]
})
export class AppModule {}
```

### c-breadcrumb
_component_

```jsx
import { BreadcrumbComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | - | Accessible name of the breadcrumb, written when set. Unsetting it keeps the last name. |
| `role` | `string` | `'navigation'` | Role of the breadcrumb. |

### c-breadcrumb-item
_component_

```jsx
import { BreadcrumbItemComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `undefined` | Active state of the component. |
| `attribs` | `INavAttributes` | - | Extra HTML attributes of the link, or of the `<span>` of an active item. |
| `attributes` | `INavAttributes` | `undefined` |  |
| `linkProps` | `INavLinkProps` | - | Some `NavigationExtras` props for the inner `[routerLink]` directive. |
| `url` | `string \| any[]` | - | Value of the inner `[routerLink]` directive. |

### c-breadcrumb-router
_component_

```jsx
import { BreadcrumbRouterComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `IBreadcrumbItem[]` | - | Items that override the default `BreadcrumbRouter` behavior. |

### BreadcrumbRouter Service

You can override `BreadcrumbRouterService` in a `providers` section.

```typescript
...
providers: [
  { provide: BreadcrumbRouterService, useClass: yourBreadcrumbRouterService }
]
```

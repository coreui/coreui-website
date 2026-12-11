# Angular Nav Component

> Documentation and examples for CoreUI Angular navigation components.

Navigation in CoreUI for Angular shares general markup and styles, from the base `.nav` class to the active and
disabled states. Swap modifier classes to switch between styles.

## Examples

The base `c-nav` component is built with flexbox. It is a foundation for all types of navigation components. It
includes style overrides for lists, link padding for larger hit areas, and basic disabled styling.

### Base nav

Classes are used throughout, so your markup can be flexible. Use `c-nav-item` as above, or roll your own with a
`c-nav` element. Because `.nav` uses `display: flex`, `cNavLink` behaves like `c-nav-item` would, without the extra
markup.

Style `c-nav` with modifiers and utilities. Mix and match them, or build your own.

### Horizontal alignment

Change the horizontal alignment of your nav with flexbox utilities. Navs are left-aligned by default.
Centered with `.justify-content-center`:

Right-aligned with `.justify-content-end`:

### Vertical
The `.flex-column` utility stacks your navigation by changing the flex item direction. To stack it on some viewports
only, use the responsive versions (e.g., `.flex-sm-column`).

### Tabs
Add `variant="tabs"` to the basic nav above for a tabbed interface.

### Pills
Take that same HTML, but use `variant="pills"` instead:

### Underline

<c-badge color="danger" size="sm">PRO</c-badge>

Take that same HTML, but use `variant="underline"`:

### Enclosed

_Added in 5.7.25._

Use `variant="enclosed"` to give your navigation items a subtle border and rounded styling.

### Enclosed pills

_Added in 5.7.25._

Use `variant="enclosed-pills"` for a pill-style appearance of each nav item. It adds the `.nav-enclosed` styling on
top of the pill-shaped item borders.

### Link items

_Added in 5.7.25._

Set `href` on `c-nav-item` and it renders the `cNavLink` anchor for you, forwarding `active`, `disabled` and
`tabindex`. Without `href` the item projects its content as is, so a router link keeps its own markup.

### Fill and justify
Extend your `c-nav` contents to the full available width with one of two modifier classes. To proportionately fill
all available space with your `c-nav-item`, use `layout="fill"`. All horizontal space is occupied, but not every nav
item has the same width.

For equal-width elements, use `layout="justified"`. Nav links occupy all horizontal space, and unlike `fill`, every
nav item has the same width.

### Working with flex utilities
For responsive nav variations, use a series of [flexbox utilities](https://coreui.io/bootstrap/docs/utilities/flex/). They are
more verbose but offer greater customization across responsive breakpoints. Below, the nav is stacked on the lowest
breakpoint. From the small breakpoint up, it switches to a horizontal layout that fills the available width.

### Using dropdowns
Add dropdown menus with a little extra HTML.

### Tabs with dropdowns

### Pills with dropdowns

## Regarding accessibility
`c-nav` carries `role="navigation"` by default, so a nav used as a navigation bar is announced as such without extra
markup. Change it with the `role` input where the nav is not a navigation landmark. When a page has several navigation
landmarks, label them (`aria-label`) so they can be told apart.

Don't give navigation bars `role="tablist"`, `role="tab"` or `role="tabpanel"` attributes, even if they are styled as
tabs with the `.nav-tabs` class. These roles are only for dynamic tabbed interfaces, as described in the WAI-ARIA
Authoring Practices. For those, use the [Tabs](https://coreui.io/angular/docs/components/tabs/) component. It handles the selected state by adding
`aria-selected="true"` on the active tab, so tabs don't need the `aria-current` attribute.

## API reference

### Nav Module

```typescript
import { NavModule } from '@coreui/angular';

@NgModule({
    imports: [NavModule,]
})
export class AppModule { }
```

### c-nav
_component_

```jsx
import { NavComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `'fill' \| 'justified'` | `undefined` | Specify a layout type for component. |
| `role` | `string` | `'navigation'` | Default role for nav. |
| `variant` | `'enclosed' \| 'enclosed-pills' \| 'pills' \| 'tabs' \| 'underline' \| 'underline-border'` | `undefined` | Set the nav variant to tabs or pills. |

### c-nav-group
_component_

```jsx
import { NavGroupComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `compact` | `boolean` | `false` | Make nav group items more compact by cutting all `padding` in half. |
| `toggler` | `string` | - | Set group toggler label. |
| `togglerTemplate` | `TemplateRef<object>` | - | Template for the group toggler content, receives the visible state as `$implicit`. |
| `visible` | `boolean` | - | Show nav group items. Sets the initial state, and follows every later change. |

### Events

| Name | Description |
| --- | --- |
| `visibleChange` | Event emitted on visibility change. |

### c-nav-group-items
_component_

```jsx
import { NavGroupItemsComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `compact` | `boolean` | `false` | Make nav group items more compact by cutting all `padding` in half. |

### c-nav-item
_component_

```jsx
import { NavItemComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `undefined` | Toggle the active state for the nav link rendered for `href`. |
| `disabled` | `boolean` | `false` | Set disabled attr for the nav link rendered for `href`. |
| `href` | `string` | - | The href attribute of the nav link. Set it to render the nav link, otherwise the item projects its content as is. |
| `tabindex` | `number` | `undefined` | The tabindex attribute of the nav link rendered for `href`. |

### c-nav-title
_component_

```jsx
import { NavTitleComponent } from '@coreui/angular'
```

### cNavLink
_directive_

```jsx
import { NavLinkDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `undefined` | Toggle the active state for the component |
| `cNavLink` | `boolean` | `true` | Sets .nav-link class to the host |
| `disabled` | `boolean` | `false` | Set disabled attr for the host element |
| `tabindex` | `number` | `undefined` | The tabindex attribute specifies the tab order of an element (when the "tab" button is used for navigating). |

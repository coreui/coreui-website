# Angular Sidebar Component

> Angular Sidebar is a customizable, responsive component for vertical navigation, with built-in support for branding, navigation, and more.

## How it works

- `c-sidebar` renders the `.sidebar` container.
- The sidebar is hidden by default. Show it with the `visible` input: `<c-sidebar visible>`.
- Below the mobile breakpoint (`--cui-mobile-breakpoint`, `lg` by default) the sidebar works as a drawer. It starts
  closed and closes when the window narrows. Do not set `[visible]` from the window width. The sidebar handles it.
- As a drawer the sidebar is a dialog over the page. Focus moves into it, Tab stays inside, and Escape closes it.
  Closing returns focus to the `cSidebarToggle` or `cSidebarToggler` that opened it, or to the element focused before.
  Your own opener can pass itself as `trigger` to `SidebarService.toggle()`.
- While the drawer is open, the rest of the page is `inert`, as under a [modal](https://coreui.io/angular/docs/components/modal/#accessibility). The
  page toggler is `inert` too, so put a [close button](#close-button) in the drawer.
- To move focus to another element of the page when the drawer closes, do it in `(visibleChange)` when it reports
  `false` after the drawer was open. When you close the drawer with `[visible]`, `visibleChange` does not fire: move focus
  after the next render.
- The drawer is named "Sidebar". Set `aria-label` on `c-sidebar` to name or translate it, as an attribute or an input
  binding (`[aria-label]`). An attribute binding (`[attr.aria-label]`) does not reach it and is removed from
  `c-sidebar`. The name applies only to the drawer. <span class="badge badge-sm bg-info">~5.7.47</span>
- `visibleChange` reports changes the sidebar makes itself: toggler, backdrop click, breakpoint. It does not report your
  own `[visible]` changes back. On first render it fires only when the sidebar closes itself below the mobile
  breakpoint.
- Use `narrow` to switch the sidebar to the narrow variant.
- Use `unfoldable` to switch the sidebar to the narrow-unfoldable variant.
- `c-sidebar-nav` renders `.sidebar-nav` and supports nested groups through `c-nav-group`.
- `c-sidebar-nav` sets `role="navigation"` for you. Override it with the `role` input when the nav is not the page's
  main navigation.

## Supported content

Sidebar has built-in support for these sub-components:

- `c-sidebar-header` for an optional header.
- `c-sidebar-brand` for your company, product, or project name.
- `c-sidebar-nav` for a full-height and lightweight navigation, including nested groups.
- `c-sidebar-footer` for an optional footer.
- `cSidebarToggler` for toggling the sidebar state. Its default name is "Toggle sidebar". Text or a `title` inside
  does not replace it. Set your own `aria-label` to translate it or to name a fold toggle, for example
  "Toggle sidebar fold".

## Examples

The example below is a more complete sidebar, shown on desktop devices because it sets `visible`. It combines several
optional features: narrow visibility helpers, tree navigation, nested groups, a custom group indicator, badges, and a
footer toggler.

### Narrow sidebar

Add the `narrow` input to make the sidebar narrow.

Use `.d-sidebar-narrow` to show content only in the narrow state and `.d-sidebar-narrow-none` to hide content in the
narrow state.

### Unfoldable sidebar

Add the `unfoldable` input to make the sidebar narrow and expand it on hover.

Use `.d-sidebar-narrow-unfoldable` and `.d-sidebar-narrow-unfoldable-none` to control content visibility for unfoldable
sidebars.

### Narrow visibility helpers

Use the sidebar visibility helpers to swap content between regular, narrow, and narrow-unfoldable variants:

- `.d-sidebar-narrow` shows content only in the narrow state.
- `.d-sidebar-narrow-none` hides content in the narrow state.
- `.d-sidebar-narrow-unfoldable` shows content only when the sidebar uses the unfoldable variant.
- `.d-sidebar-narrow-unfoldable-none` hides content when the sidebar uses the unfoldable variant.

### Close button

While the drawer is open, the page toggler is `inert` with the rest of the page. Screen reader users reach only the
drawer, so give it a close button. Hide the button from the mobile breakpoint up: `d-lg-none` for the default `lg`, or
the class matching your `--cui-mobile-breakpoint`, such as `d-md-none` for `md`. On a dark sidebar, add `dark` to the
button.

```html
<c-sidebar id="sidebar1" visible>
  <c-sidebar-header>
    <c-sidebar-brand>…</c-sidebar-brand>
    <button aria-label="Close sidebar navigation" cButtonClose cSidebarToggle="sidebar1" class="d-lg-none"></button>
  </c-sidebar-header>
  …
</c-sidebar>
```

## Navigation

`c-sidebar-nav` renders the `.sidebar-nav` container. It builds the navigation from the `navItems` array. It also
projects its content, so you can declare the navigation in the template instead, or use both at once.

### Basic navigation

Building blocks to declare inside `c-sidebar-nav`:

- `c-nav-title` for a section heading.
- `c-nav-item` for a navigation entry. Set `href` and it renders the link itself.
- `cNavLink` for a link written by hand, for example a `routerLink`.

### Navigation groups

_Added in 5.7.25._

`c-nav-group` is an expandable section. `toggler` is the clickable label, and the projected content becomes the group
items. Set `visible` for a group that starts expanded. Set `compact` to halve the padding of that one group.

Groups behave as an accordion within their level: opening one collapses its siblings. `c-sidebar-nav` is the top
level, and every `c-nav-group` opens a level for its own children. A collapsed group keeps the state of its subgroups.
Reopening it brings them back as they were. A link that becomes `active` expands the whole branch above it. This makes
`routerLinkActive` reveal the current route on load. `dropdownMode="none"` turns that off.

Outside `c-sidebar-nav` a group falls back to its own state, so siblings no longer collapse each other. Provide
`NavGroupService` on the container to get the accordion back:

```typescript
@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  imports: [NavComponent, NavGroupComponent, NavItemComponent],
  providers: [NavGroupService]
})
export class MenuComponent {}
```

### Compact navigation

_Added in 5.7.28._

Set `compact` on `c-sidebar-nav` to halve the vertical padding of every link in the navigation. Set it on a single
`c-nav-group` to compact only that section.

### Tree navigation

_Added in 5.7.28._

Set `variant="tree"` on `c-sidebar-nav` to draw nested groups as a tree. Each level gets a guide line, and its items
line up under the group they belong to.

### Group indicator

`c-nav-group` renders the default indicator through the `.nav-group-toggle` styles, so a plain toggler needs no extra
markup.

### Custom group indicator

_Added in 5.7.25._

To replace the default indicator, pass a template to `togglerTemplate`. It receives the visible state, so the icon can
follow the group. Put the icon in a `.nav-group-toggle-indicator` element.

### Data-driven navigation

Instead of declaring the navigation, hand `c-sidebar-nav` an `INavData` array through `navItems`. It renders the
titles, links, badges and groups for you. Both ways can be combined: projected content is rendered after the items
built from the array.

Each link the router marks active gets `aria-current="page"`, like its `active` class: with the default
`routerLinkActiveOptions` also the links of parent routes. Set `linkProps.ariaCurrentWhenActive` to use another value.

A group matches the active route when the route falls under the group's `url` (a root `url` only on the root route).
It also matches when a link inside it is active the way its `routerLinkActive` marks it. Disabled and external links
do not count. `dropdownMode` decides how much the router drives these groups:

- `path` (default) opens a matching group. Each navigation closes every group that does not match, including one
  opened by a click.
- `close` does the same. A click that opens a group also closes its open siblings, except those that match the
  active route.
- `none` leaves the group alone. It neither opens under a matching route nor closes on navigation. Only the user's
  clicks move it.

## Dark sidebar

Change the appearance of sidebars with `colorScheme="dark"`.

## Placement

By default, the sidebar is placed on the left side of the viewport. Change it with the `placement` input:

- `placement="start"` places the sidebar on the left side of the viewport.
- `placement="end"` places the sidebar on the right side of the viewport.

## Customizing

### CSS variables

Angular sidebars use local CSS variables on `.sidebar` and `.sidebar-backdrop` for real-time customization. Their
values are set via Sass.

```scss
--cui-sidebar-zindex: #{$zindex-sidebar};
--cui-sidebar-width: #{$sidebar-width};
--cui-sidebar-bg: #{$sidebar-bg};
--cui-sidebar-padding-x: #{$sidebar-padding-x};
--cui-sidebar-padding-y: #{$sidebar-padding-y};
--cui-sidebar-color: #{$sidebar-color};
--cui-sidebar-brand-color: #{$sidebar-brand-color};
--cui-sidebar-brand-bg: #{$sidebar-brand-bg};
--cui-sidebar-toggler-height: #{$sidebar-toggler-height};
```

The narrow variants add their own:

```scss
--cui-sidebar-narrow-width: #{$sidebar-narrow-width};
--cui-sidebar-padding-x: #{$sidebar-narrow-padding-x};
```

The navigation carries its own set:

```scss
--cui-sidebar-nav-padding-x: #{$sidebar-nav-padding-x};
--cui-sidebar-nav-padding-y: #{$sidebar-nav-padding-y};
--cui-sidebar-nav-gap: #{$sidebar-nav-gap};

--cui-sidebar-nav-title-padding-x: #{$sidebar-nav-title-padding-x};
--cui-sidebar-nav-title-padding-y: #{$sidebar-nav-title-padding-y};
--cui-sidebar-nav-title-margin-top: #{$sidebar-nav-title-margin-top};
--cui-sidebar-nav-title-color: #{$sidebar-nav-title-color};

--cui-sidebar-nav-link-padding-x: #{$sidebar-nav-link-padding-x};
--cui-sidebar-nav-link-padding-y: #{$sidebar-nav-link-padding-y};
--cui-sidebar-nav-link-color: #{$sidebar-nav-link-color};
--cui-sidebar-nav-link-bg: #{$sidebar-nav-link-bg};
--cui-sidebar-nav-link-border-color: #{$sidebar-nav-link-border-color};
--cui-sidebar-nav-link-border-radius: #{$sidebar-nav-link-border-radius};
--cui-sidebar-nav-link-border-width: #{$sidebar-nav-link-border-width};

--cui-sidebar-nav-link-active-color: #{$sidebar-nav-link-active-color};
--cui-sidebar-nav-link-active-bg: #{$sidebar-nav-link-active-bg};
--cui-sidebar-nav-link-disabled-color: #{$sidebar-nav-link-disabled-color};
--cui-sidebar-nav-link-hover-color: #{$sidebar-nav-link-hover-color};
--cui-sidebar-nav-link-hover-bg: #{$sidebar-nav-link-hover-bg};

--cui-sidebar-nav-link-icon-margin: #{$sidebar-nav-link-icon-margin};
--cui-sidebar-nav-link-icon-color: #{$sidebar-nav-link-icon-color};
--cui-sidebar-nav-link-icon-width: #{$sidebar-nav-link-icon-width};
--cui-sidebar-nav-link-icon-height: #{$sidebar-nav-link-icon-height};
--cui-sidebar-nav-link-icon-font-size: #{$sidebar-nav-link-icon-font-size};
--cui-sidebar-nav-link-active-icon-color: #{$sidebar-nav-link-active-icon-color};
--cui-sidebar-nav-link-disabled-icon-color: #{$sidebar-nav-link-disabled-icon-color};
--cui-sidebar-nav-link-hover-icon-color: #{$sidebar-nav-link-hover-icon-color};

--cui-sidebar-nav-link-icon-bullet-size: #{$sidebar-nav-link-icon-bullet-size};
--cui-sidebar-nav-link-icon-bullet-bg: #{$sidebar-nav-link-icon-bullet-bg};
--cui-sidebar-nav-link-icon-bullet-border-width: #{$sidebar-nav-link-icon-bullet-border-width};
--cui-sidebar-nav-link-icon-bullet-border-radius: #{$sidebar-nav-link-icon-bullet-border-radius};
--cui-sidebar-nav-link-icon-bullet-border-color: #{$sidebar-nav-link-icon-bullet-border-color};
--cui-sidebar-nav-link-active-icon-bullet-bg: #{$sidebar-nav-link-active-icon-bullet-bg};
--cui-sidebar-nav-link-active-icon-bullet-border-color: #{$sidebar-nav-link-active-icon-bullet-border-color};
--cui-sidebar-nav-link-disabled-icon-bullet-bg: #{$sidebar-nav-link-disabled-icon-bullet-bg};
--cui-sidebar-nav-link-disabled-icon-bullet-border-color: #{$sidebar-nav-link-disabled-icon-bullet-border-color};
--cui-sidebar-nav-link-hover-icon-bullet-bg: #{$sidebar-nav-link-hover-icon-bullet-bg};
--cui-sidebar-nav-link-hover-icon-bullet-border-color: #{$sidebar-nav-link-hover-icon-bullet-border-color};

--cui-sidebar-nav-group-bg: #{$sidebar-nav-group-bg};
--cui-sidebar-nav-group-border-width: #{$sidebar-nav-group-border-width};
--cui-sidebar-nav-group-border-radius: #{$sidebar-nav-group-border-radius};
--cui-sidebar-nav-group-border-color: #{$sidebar-nav-group-border-color};
--cui-sidebar-nav-group-items-padding-y: #{$sidebar-nav-group-items-padding-y};
--cui-sidebar-nav-group-items-padding-x: #{$sidebar-nav-group-items-padding-x};
--cui-sidebar-nav-group-indicator-color: #{$sidebar-nav-group-indicator-color};
--cui-sidebar-nav-group-indicator-icon: #{escape-svg($sidebar-nav-group-indicator-icon)};
--cui-sidebar-nav-group-indicator-hover-color: #{$sidebar-nav-group-indicator-hover-color};
--cui-sidebar-nav-group-indicator-hover-icon: #{escape-svg($sidebar-nav-group-indicator-hover-icon)};
--cui-sidebar-nav-group-toggle-show-color: #{$sidebar-nav-group-toggle-show-color};
```

And the tree variant adds:

```scss
--cui-sidebar-nav-tree-group-border-color: #{$sidebar-nav-tree-group-border-color};
--cui-sidebar-nav-link-icon-bullet-bg: #{$sidebar-nav-tree-link-icon-bullet-bg};
--cui-sidebar-nav-link-hover-icon-bullet-bg: #{$sidebar-nav-tree-link-hover-icon-bullet-bg};
--cui-sidebar-nav-link-active-icon-bullet-bg: #{$sidebar-nav-tree-link-active-icon-bullet-bg};
```

#### How to use CSS variables

```ts
const vars = {
  '--my-css-var': 10,
  '--my-another-css-var': "red"
}
```

```html
<div [ngStyle]="vars"></div>
```

### Sass variables

```scss
$sidebar-width:                            16rem !default;
$sidebar-widths: (
  sm: 12rem,
  lg: 20rem,
  xl: 24rem
) !default;
$sidebar-padding-y:                        $spacer !default;
$sidebar-padding-x:                        $spacer !default;
$sidebar-color:                            var(--cui-body-color) !default;
$sidebar-bg:                               var(--cui-body-bg) !default;
$sidebar-transition:                       margin-left .15s, margin-right .15s, box-shadow .075s, transform .15s, width .15s, z-index 0s ease .15s !default;
$sidebar-brand-color:                      var(--cui-body-color) !default;
$sidebar-brand-bg:                         rgba($black, .2) !default;
$sidebar-backdrop-bg:                      $black !default;
$sidebar-backdrop-opacity:                 .5 !default;
$sidebar-overlaid-box-shadow:              var(--cui-box-shadow) !default;

$sidebar-narrow-width:                     4rem !default;
$sidebar-narrow-padding-x:                 .5rem !default;
$sidebar-narrow-unfoldable-box-shadow:     var(--cui-box-shadow) !default;
```

## API reference

### Sidebar Module

```typescript
import { SidebarModule } from '@coreui/angular';

@NgModule({
    imports: [SidebarModule,]
})
export class AppModule { }
```

### c-sidebar
_component_

```jsx
import { SidebarComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string \| null` | `'Sidebar'` | Accessible name of the drawer below the mobile breakpoint. |
| `colorScheme` | `'dark' \| 'light'` | - | Text colored for a light or dark background. |
| `id` | `string` | - | HTML id attribute. |
| `narrow` | `boolean` | `false` | Narrows the sidebar. |
| `overlaid` | `boolean` | `false` | Overlaid variant. |
| `placement` | `'start' \| 'end'` | - | Placement of the component. No default. |
| `position` | `'fixed' \| 'sticky'` | `'fixed'` | Non-static position of the sidebar. |
| `size` | `'sm' \| 'lg' \| 'xl'` | - | Size of the component. |
| `unfoldable` | `boolean` | `false` | Expands the narrowed sidebar on hover. |
| `visible` | `boolean` | `false` | Sidebar visibility. |

### Events

| Name | Description |
| --- | --- |
| `visibleChange` | Emits when the sidebar changes its own visibility (toggler, backdrop click, breakpoint, setters, `SidebarService`). Not on `[visible]` changes by the page or on the start value. |

### c-sidebar-brand
_component_

```jsx
import { SidebarBrandComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `brandFull` | `any` | - | Image for the wide sidebar. |
| `brandNarrow` | `any` | - | Image for the narrow sidebar. |
| `routerLink` | `string \| any[] \| UrlTree \| null` | - | Router link of the brand. |

You can pass content or `brandFull` and `brandNarrow`. Prop shape:

```js
{
  src: '/assets/images/brand/coreui-pro-angular-white.svg',
  width: 190,
  height: 35,
  alt: 'CoreUI Logo'
}
```

### c-sidebar-header
_component_ wrapper

```jsx
import { SidebarHeaderComponent } from '@coreui/angular'
```

### c-sidebar-footer
_component_ wrapper

```jsx
import { SidebarFooterComponent } from '@coreui/angular'
```

### cSidebarToggle
_directive_

```jsx
import { SidebarToggleDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cSidebarToggle` | `string` | `undefined` | Id of the sidebar to toggle. |
| `toggle` | `'visible' \| 'unfoldable'` | `'visible'` | Sidebar property to toggle. |

### cSidebarToggler
_directive_

```jsx
import { SidebarTogglerDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cSidebarToggler` | `string` | `undefined` | Id of the sidebar to toggle. |
| `role` | `string` | `'button'` | Role of the toggler. |
| `toggle` | `'visible' \| 'unfoldable'` | `'visible'` | Sidebar property to toggle. |

Composes `cSidebarToggle`, so the button carries the target sidebar id itself:

```html
<c-sidebar id="sidebar1" visible>
  <c-sidebar-footer>
    <button cSidebarToggler="sidebar1" toggle="unfoldable" aria-label="Toggle sidebar fold"></button>
  </c-sidebar-footer>
</c-sidebar>
```

### c-sidebar-nav
_component_ **subject to change**

```jsx
import { SidebarNavComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `compact` | `boolean` | `undefined` | Renders the nav in compact mode. |
| `dropdownMode` | `'path' \| 'none' \| 'close'` | `'path'` | When an inactive `c-sidebar-nav-group` closes: - `path`: on an active route change only. - `close`: on an active route change and when a click opens another group at its level. The click leaves a group matching the active route open. - `none`: never. The group ignores the route: a matching route opens it neither on init nor on later navigation. A route matches a group when it falls under the group `url` (a root `url` only on the root route) or a link in the group is active by its own `routerLinkActiveOptions`. Disabled and external links do not count. |
| `groupItems` | `boolean` | `undefined` | Renders as a nested group's item list, not the top-level nav. |
| `navItems` | `INavData[]` | `[]` | Nav items configuration. |
| `role` | `string` | `'navigation'` | Role of the nav. A nested group's item list (`groupItems`) has none. |
| `variant` | `'tree'` | `undefined` | Nav variant. |

The building blocks of a declared navigation — `c-nav-group`, `c-nav-group-items`, `c-nav-item`, `c-nav-title` and
`cNavLink` — are documented on the [Nav](../nav/) page.

### INavData
_interface_

```typescript
interface INavAttributes {
  [propName: string]: any;
}

interface INavWrapper {
  attributes: INavAttributes;
  element: string;
}

interface INavBadge {
  text: string;
  color: string;
  size?: string;
  class?: string;
}

interface INavLabel {
  class?: string;
  variant: string;
}

interface INavLinkProps {
  queryParams?: {[k: string]: any};
  fragment?: string;
  queryParamsHandling?: 'merge' | 'preserve' | '';
  preserveFragment?: boolean;
  skipLocationChange?: boolean;
  replaceUrl?: boolean;
  state?: {[k: string]: any};
  routerLinkActiveOptions?: {exact: boolean};
  routerLinkActive?: string | string[];
  ariaCurrentWhenActive?: 'page' | 'step' | 'location' | 'date' | 'time' | true | false;
}

interface INavData {
  name?: string;
  url?: string | any[];
  href?: string;
  icon?: string;
  iconComponent?: any;
  badge?: INavBadge;
  title?: boolean;
  children?: INavData[];
  variant?: string;
  attributes?: INavAttributes;
  divider?: boolean;
  class?: string;
  label?: INavLabel;
  wrapper?: INavWrapper;
  linkProps?: INavLinkProps;
}
```

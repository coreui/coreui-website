# Angular Navbar Component

> Angular Navbar is a responsive navigation header with support for branding, links, dropdowns, and more.

## Supported content

`c-navbar` has built-in support for these sub-components:

- `cNavbarBrand` for your company, product, or project name.
- `c-navbar-nav` for a full-height and lightweight navigation (including support for dropdowns).
- `cNavbarToggler` for use with `cCollapse` and other navigation toggling behaviors.
  Its default name is "Toggle navigation". Set your own `aria-label` to translate it.
  An `aria-label` bound to `null` or `undefined` leaves the toggler without a name.
- Flex and spacing utilities for any form controls and actions.
- `c-navbar-text` for adding vertically centered strings of text.
- `cCollapse` for grouping and hiding navbar contents by a parent breakpoint.

## Examples

### Basic usage

The example shows all the sub-components in a responsive light-themed navbar that collapses at the `lg` (large) breakpoint.

### Brand

You can apply `cNavbarBrand` to most elements. An anchor works best, as some elements might require utility classes or custom styles.

`cNavbarBrand` on an image will likely always require custom styles or utilities to size it properly.

### Nav

`c-navbar` navigation is based on `c-navbar-nav`. It grows to occupy as much horizontal space as possible to keep your navbar contents securely aligned.

You can avoid the list-based approach entirely.

You can also use dropdowns in your navbar. The `c-dropdown` component requires `variant="nav-item"`.

### Forms

Place various form controls and components within a navbar:

Immediate children of `c-navbar` use flex layout with `justify-content: space-between` by default. Adjust it with flex utilities as needed.

Input groups work, too. If your navbar is entirely or mostly a form, use the `cForm` element as the `cContainer` to save some HTML.

Navbar forms support various buttons, too. Use vertical alignment utilities to align elements of different sizes.

### Text

Add bits of text to a navbar with `c-navbar-text`. It adjusts vertical alignment and horizontal spacing for strings of text.

Mix and match with other components and utilities as needed.

## Color schemes

Theme the navbar with theming classes and `background-color` utilities. Set `colorScheme="light"` for light background colors, or `colorScheme="dark"` for dark ones. Then customize with `.bg-*` utilities.

## Containers

Optionally, wrap a `c-navbar` in a `c-container` to center it on a page. An inner container is still needed. Or add a container inside the `c-navbar` to center only the contents of a fixed or static top navbar.

Use any responsive container to change the width of the navbar content.

## Placement

Set the `placement` property to place navbars in non-static positions: fixed to the top, fixed to the bottom, or stickied to the top. A sticky navbar scrolls with the page until it reaches the top, then stays there. Fixed navbars use `position: fixed`. They're pulled from the normal flow of the DOM and may require custom CSS (e.g., `padding-top` on the `body`) to prevent overlap with other elements.

## Scrolling

Add the `scroll` prop to a `c-navbar-nav` to enable vertical scrolling within the toggleable contents of a collapsed navbar.
By default, scrolling starts at `75vh` (75% of the viewport height). Override it with the local CSS custom property `--cui-scroll-height` or custom styles.
At larger viewports, when the navbar is expanded, content appears as in a default navbar.

Note the potential `overflow` drawback. Setting `overflow-y: auto` (required to scroll the content here) makes `overflow-x` the equivalent of `auto`, which crops some horizontal content.

The example uses `scroll` with style="--cui-scroll-height: 80px;" and extra margin utilities for spacing.

## Responsive behavior

Use `cNavbarToggler`, `cCollapse`, and the `expand="sm|md|lg|xl|xxl"` property to set when navbar content collapses behind a button. Combine them with other utilities to choose when to show or hide particular elements.

For navbars that never collapse, add the boolean `expand` property to the `c-navbar`. For navbars that always collapse, leave it out.

### Toggler

Navbar togglers are left-aligned by default. After a sibling element like a `cNavbarBrand`, they align to the far right. Reversing your markup reverses the placement of the toggler.

With no `cNavbarBrand` shown at the smallest breakpoint:

With a brand name shown on the left and toggler on the right:

With a toggler on the left and brand name on the right:

### External content

Use the collapse plugin to trigger a container element for content that structurally sits outside of the `c-navbar`.

For users of assistive technologies, move the focus programmatically to the opened container. Give the toggler the `aria-controls` attribute, pointing to the `id` of the content container.

### Offcanvas

Turn your expanding and collapsing navbar into an [offcanvas](https://coreui.io/angular/docs/components/offcanvas/) drawer. Extend the offcanvas default styles and use the `expand="*"` prop to create a custom navigation sidebar.

For an offcanvas navbar that is always collapsed across all breakpoints, omit the `expand="*"` prop, as in the example below.

For an offcanvas navbar that expands into a normal navbar at a specific breakpoint like `xl`, use `expand="xl"`.

## Customizing

### CSS variables
Angular navbar uses local CSS variables on `.navbar` for real-time customization. Their values are set via Sass, so Sass customization still works, too.

```scss
--cui-navbar-padding-x: #{if($navbar-padding-x == null, 0, $navbar-padding-x)};
--cui-navbar-padding-y: #{$navbar-padding-y};
--cui-navbar-color: #{$navbar-light-color};
--cui-navbar-hover-color: #{$navbar-light-hover-color};
--cui-navbar-disabled-color: #{$navbar-light-disabled-color};
--cui-navbar-active-color: #{$navbar-light-active-color};
--cui-navbar-brand-padding-y: #{$navbar-brand-padding-y};
--cui-navbar-brand-margin-end: #{$navbar-brand-margin-end};
--cui-navbar-brand-font-size: #{$navbar-brand-font-size};
--cui-navbar-brand-color: #{$navbar-light-brand-color};
--cui-navbar-brand-hover-color: #{$navbar-light-brand-hover-color};
--cui-navbar-nav-link-padding-x: #{$navbar-nav-link-padding-x};
--cui-navbar-toggler-padding-y: #{$navbar-toggler-padding-y};
--cui-navbar-toggler-padding-x: #{$navbar-toggler-padding-x};
--cui-navbar-toggler-font-size: #{$navbar-toggler-font-size};
--cui-navbar-toggler-icon-bg: #{escape-svg($navbar-light-toggler-icon-bg)};
--cui-navbar-toggler-border-color: #{$navbar-light-toggler-border-color};
--cui-navbar-toggler-border-radius: #{$navbar-toggler-border-radius};
--cui-navbar-toggler-focus-width: #{$navbar-toggler-focus-width};
--cui-navbar-toggler-transition: #{$navbar-toggler-transition};
```

Additional CSS variables are present on `.navbar-nav`:

```css
--cui-nav-link-padding-x: 0;
--cui-nav-link-padding-y: #{$nav-link-padding-y};
--cui-nav-link-color: var(--cui-navbar-color);
--cui-nav-link-hover-color: var(--cui-navbar-hover-color);
--cui-nav-link-disabled-color: var(--cui-navbar-disabled-color);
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
$navbar-padding-y:                  $spacer * .5;
$navbar-padding-x:                  null;

$navbar-nav-link-padding-x:         .5rem;

$navbar-brand-font-size:            $font-size-lg;
// Compute the navbar-brand padding-y so the navbar-brand will have the same height as navbar-text and nav-link
$nav-link-height:                   $font-size-base * $line-height-base + $nav-link-padding-y * 2;
$navbar-brand-height:               $navbar-brand-font-size * $line-height-base;
$navbar-brand-padding-y:            ($nav-link-height - $navbar-brand-height) * .5;
$navbar-brand-margin-end:           1rem;

$navbar-toggler-padding-y:          .25rem;
$navbar-toggler-padding-x:          .75rem;
$navbar-toggler-font-size:          $font-size-lg;
$navbar-toggler-border-radius:      $btn-border-radius;
$navbar-toggler-focus-width:        $btn-focus-width;
$navbar-toggler-transition:         box-shadow .15s ease-in-out;

$navbar-dark-color:                 $medium-emphasis-inverse;
$navbar-dark-hover-color:           $high-emphasis-inverse;
$navbar-dark-active-color:          $high-emphasis-inverse;
$navbar-dark-disabled-color:        $disabled-inverse;
$navbar-dark-toggler-icon-bg:       url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'><path stroke=' #{$navbar-dark-color}' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/></svg>");
$navbar-dark-toggler-border-color:  rgba($white, .1);

$navbar-light-color:                $medium-emphasis;
$navbar-light-hover-color:          $high-emphasis;
$navbar-light-active-color:         $high-emphasis;
$navbar-light-disabled-color:       $disabled;
$navbar-light-toggler-icon-bg:      url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'><path stroke=' #{$navbar-light-color}' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/></svg>");
$navbar-light-toggler-border-color: rgba($black, .1);

$navbar-light-brand-color:                $navbar-light-active-color;
$navbar-light-brand-hover-color:          $navbar-light-active-color;
$navbar-dark-brand-color:                 $navbar-dark-active-color;
$navbar-dark-brand-hover-color:           $navbar-dark-active-color;
```

## API reference

### Navbar Module

```typescript
import { NavbarModule } from '@coreui/angular';

@NgModule({
    imports: [NavbarModule,]
})
export class AppModule { }
```

### c-navbar
_component_

```jsx
import { NavbarComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Themed color of the component. |
| `colorScheme` | `'dark' \| 'light'` | - | Sets `data-coreui-theme` on the host. |
| `container` | `boolean \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| 'fluid'` | - | Optional container wrapping the children. |
| `expand` | `boolean \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | - | Responsive breakpoint that decides when the content collapses. |
| `placement` | `'fixed-top' \| 'fixed-bottom' \| 'sticky-top'` | - | Non-static position of the component. |
| `role` | `string` | `'navigation'` | HTML element role. |

{/*    | `container` | Defines optional container wrapping children elements. | `boolean` \| `sm` \| `md` \| `lg` \| `xl` \| `xxl` \| `fluid` | |*/}

### c-navbar-nav
_component_

```jsx
import { NavbarNavComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `scroll` | `boolean` | `false` | Vertical scrolling of the toggleable content in a collapsed navbar. |

### c-navbar-text
_component_

```jsx
import { NavbarTextComponent } from '@coreui/angular'
```

### cNavbarToggler
_directive_

```jsx
import { NavbarTogglerDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | - | Accessible name of the toggler, written when set. Unsetting it keeps the last name. |
| `cNavbarToggler` | `CollapseDirective` | `undefined` | Navbar collapse element (via a # template variable). |
| `type` | `string` | `'button'` | Type of the button. |

### cNavbarBrand
_directive_

```jsx
import { NavbarBrandDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `role` | `string` | `'button'` | Role of the brand. |

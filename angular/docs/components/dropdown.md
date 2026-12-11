# Angular Dropdown Component

> Angular Dropdown component toggles contextual overlays for lists, links, and other HTML elements.

## Overview
Dropdowns are toggleable, contextual overlays for displaying lists of links and more.

Dropdowns are built on a third-party library, [Popper.js](https://popper.js.org/), which provides dynamic positioning
and viewport detection. Set `[popper]="false"` to turn it off.
Responsive alignment turns it off too.

## Accessibility

The [<abbr title="Web Accessibility Initiative">WAI</abbr> <abbr title="Accessible Rich Internet Applications">ARIA</abbr>](https://www.w3.org/TR/wai-aria/) standard defines an actual [`role="menu"` widget](https://www.w3.org/TR/wai-aria/#menu). It is specific to application-like menus that trigger actions or functions. <abbr title="Accessible Rich Internet Applications">ARIA</abbr> menus can only contain menu items, checkbox menu items, radio button menu items, radio button groups, and sub-menus.

CoreUI for Angular's dropdowns, on the other hand, are generic and fit many situations and markup structures. For instance, a dropdown can contain inputs and form controls, such as search fields or login forms. So CoreUI for Angular neither expects nor adds the `role` and `aria-` attributes required for true <abbr title="Accessible Rich Internet Applications">ARIA</abbr> menus. Add these attributes yourself.

However, CoreUI for Angular supports most standard keyboard menu interactions:

- <kbd>Enter</kbd>, <kbd>Space</kbd> or a click on the toggle opens and closes the menu. <kbd>ArrowDown</kbd> opens it and moves focus to the first item, <kbd>ArrowUp</kbd> to the last one.
- <kbd>ArrowDown</kbd> and <kbd>ArrowUp</kbd> move between `cDropdownItem` elements and wrap at the ends. <kbd>Home</kbd> and <kbd>End</kbd> jump to the first and last item. <kbd>Tab</kbd> moves through the menu natively.
- <kbd>Esc</kbd> closes the menu and returns focus to the toggle, leaving an enclosing modal or offcanvas open. <kbd>Tab</kbd> leaving the menu closes it. With `autoClose` set to `false` neither does.
- Choosing an item, `cDropdownClose` or any other close after the menu was used returns focus to the toggle too, without scrolling the page. Focus that has already moved elsewhere, such as to a field next to the dropdown or to the next element on <kbd>Tab</kbd>, stays there. After a touch in the menu, a toggle that is a text field does not get focus back, so the on-screen keyboard stays closed.
- Keys a control in the menu already handled with `preventDefault()`, such as <kbd>Esc</kbd> closing its own list or the arrow keys of a rating, are left to it. Keys other than <kbd>Esc</kbd> pressed in a select, a textarea, a contenteditable or a non-button input in the menu are left to that control too.

An `a` element used as the toggle gets `role="button"`. Give it an `href` so it is focusable and reachable with <kbd>Tab</kbd>. Keep its content non-interactive: a button exposes its children as plain text.

The toggle sets `aria-expanded` to the open state, except on a `div` or `span` without a `role`, where the attribute is not allowed. Use a `button` or an `a` as the toggle. Give a text field used as the toggle `role="combobox"`. When the toggle wraps a field, put the state on a control inside it: the field as a combobox, or a button next to it.

## Examples
Wrap the dropdown toggle and the dropdown menu inside `c-dropdown`, or a different element that declares `position: relative;`. Dropdowns can be triggered from `a` or `button` elements.

### Single button
With `button` elements:

And with `a` elements:

This works with any button variant, too:

### Split button

Create split button dropdowns with nearly the same markup as single button dropdowns. Add the boolean prop `split`
for proper spacing around the dropdown caret.

`split` adds a class that reduces the horizontal `padding` on either side of the caret by 25%. It also removes the
`margin-left` attached for normal button dropdowns. These changes keep the caret centered in the split button and give
a better-sized hit area next to the main button.

### Sizing

Button dropdowns work with buttons of all sizes, including default and split dropdown buttons.

### Dark dropdowns
Set `dark` for darker dropdowns that match a dark navbar or custom style. The dropdown items need no changes.

In a navbar:

## Directions

> RTL  In RTL, directions are mirrored: `dropstart` appears on the right side. The default placement and a menu aligned to the end are mirrored too. A `placement` set on `c-dropdown` is used as given, ahead of `direction` and the alignment.

### Centered

Add `direction="center"` to `c-dropdown` for menus centered below the toggle.

### Dropup

Add `direction="dropup"` to `c-dropdown` for menus above the toggle.

### Dropup Centered

Add `direction="dropup-center"` to `c-dropdown` for menus centered above the toggle.

### Dropright

Add `direction="dropend"` to `c-dropdown` for menus at the right of the toggle.

### Dropleft

Add `direction="dropstart"` to `c-dropdown` for menus at the left of the toggle.

## Menu items

Before v4, dropdown menu contents had to be links. Now they can be `button` elements as well as `a`.

Create non-interactive dropdown items with `cDropdownItemPlain`.

### Active
Set the boolean property `active` to style an item as active.

### Disabled
Add the `disabled` boolean property to items in the dropdown to style them as disabled.

## Menu alignment

By default, a dropdown menu is positioned 100% from the top and along the left side of its parent. `alignment="start"` sets this explicitly. Add `alignment="end"` to right-align the menu. In a right-to-left context, both are mirrored: the menu starts at the right side, and `alignment="end"` aligns it to the left.

> Heads up! Dropdowns are positioned thanks to Popper.js.

### Responsive alignment

Responsive alignment disables dynamic positioning: the classes place the menu themselves. Set `variant="btn-group"` so that the dropdown wraps only the toggle. With the default variant, the dropdown is a full-width block. The menu then aligns to the edge of the container instead of the button.

To align the menu **right** at a given breakpoint or larger, bind `[alignment]="{ lg: 'end' }"`. Replace `lg` with any of `xs`, `sm`, `md`, `lg`, `xl`, `xxl`.

To align the menu **left** at a given breakpoint or larger, bind `[alignment]="{ xs: 'end', lg: 'start' }"`. Each map entry adds its own class. This one is right aligned by default and left aligned from `lg` up.

## Menu content

### Headers

Add a header to label sections of actions in any dropdown menu.

The example shows the menu content in a div without `cDropdownMenu`.

### Dividers

Separate groups of related menu items with a divider.

The example shows the menu content in a div without `cDropdownMenu`.

### Text

Place any freeform text within a dropdown menu. You'll likely need additional sizing styles to constrain the menu width.

### Forms

Put a form within a dropdown menu, or make it into a dropdown menu. A click on an `input`, `select` or `textarea` in the menu leaves it open. So does a click anywhere in a form in the menu or used as the menu. `cDropdownClose` closes it from there, and so does a `cDropdownItem` unless its `autoClose` is `false`.

## API reference

### Dropdown Module

```typescript
import { DropdownModule } from '@coreui/angular';

@NgModule({
    imports: [DropdownModule,]
})
export class AppModule { }
```

### c-dropdown
_component_

```jsx
import { DropdownComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `alignment` | `DropdownAlignment` | - | Set alignment of dropdown menu. A `placement` set on the dropdown takes precedence for the menu position. |
| `autoClose` | `boolean \| 'inside' \| 'outside'` | `true` | Configure the auto close behavior: - `true` closes the dropdown on a click inside or outside the menu, - `false` only on the toggle button or an explicit hide/toggle call and not on the `Esc` key, - `inside` only on a click inside the menu, - `outside` only on a click outside it. A click on an `input`, `select` or `textarea` in the menu, or anywhere in a form in the menu or used as the menu, leaves it open; `cDropdownClose` closes it from there, and so does a `cDropdownItem` unless its `autoClose` is `false` or the click is on a field that takes typing or a choice inside the item. |
| `dark` | `boolean` | `false` | Applies the dark color scheme. On `cTheme` it takes precedence over `colorScheme`. |
| `direction` | `'center' \| 'dropup' \| 'dropup-center' \| 'dropend' \| 'dropstart'` | - | Sets a specified  direction and location of the dropdown menu. A `placement` set on the dropdown takes precedence for the menu position. |
| `placement` | `Placement` | `undefined` | Placement of the menu positioned by Popper, used as given. Without it the placement follows `direction` and the alignment of the menu (its own, else this one), mirrored in a right-to-left context: `bottom-start`, or `bottom-end` right to left. |
| `popper` | `boolean` | `true` | If you want to disable dynamic positioning set this property to `false`. |
| `popperOptions` | `Partial<Options>` | `{}` | Optional Popper.js options object; a `placement` set here is ignored, the menu placement comes from `placement`, `direction` and `alignment`. See https://popper.js.org/docs/v2/constructors/#options |
| `variant` | `'btn-group' \| 'dropdown' \| 'input-group' \| 'nav-item'` | `'dropdown'` | Set the dropdown variant to a btn-group, dropdown, input-group, and nav-item. |
| `visible` | `boolean` | `false` | Toggle the visibility of dropdown menu component. |

### Events

| Name | Description |
| --- | --- |
| `visibleChange` | Event emitted on `visible` change. |

### cDropdownClose
_directive_

```jsx
import { DropdownCloseDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Disables a dropdown-close directive. |
| `dropdownComponent` | `DropdownComponent` | - | The dropdown component instance this cDropdownClose belongs to. |
| `tabIndex` | `string \| number \| null` | `null` | Tab index of the dropdown-close element. |

### cDropdownDivider
_directive_

```jsx
import { DropdownDividerDirective } from '@coreui/angular'
```

### cDropdownHeader
_directive_

```jsx
import { DropdownHeaderDirective } from '@coreui/angular'
```

### cDropdownItem
_directive_

```jsx
import { DropdownItemDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `undefined` | Set active state to a dropdown-item. |
| `autoClose` | `boolean` | `true` | Configure dropdown-item close dropdown behavior. The item does not close the dropdown on a click on a field inside it that takes typing or a choice (input other than a button, select, textarea, contenteditable). |
| `disabled` | `boolean` | `false` | Disables a dropdown-item. |
| `role` | `string` | `undefined` | Role for dropdown-item. |
| `tabIndex` | `string \| number \| null` | `'0'` | Tab index of the dropdown-item. |

### cDropdownItemPlain
_directive_

```jsx
import { DropdownItemPlainDirective } from '@coreui/angular'
```

### cDropdownMenu
_directive_

```jsx
import { DropdownMenuDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `alignment` | `DropdownAlignment` | - | Set alignment of dropdown menu. |
| `dark` | `boolean` | `false` | Applies the dark color scheme. On `cTheme` it takes precedence over `colorScheme`. |
| `visible` | `boolean` | `false` | Toggle the visibility of dropdown menu component. |

### cDropdownToggle
_directive_

```jsx
import { DropdownToggleDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `caret` | `boolean` | `true` | Enables pseudo-element caret on toggler. |
| `disabled` | `boolean` | `false` | Disables the toggler. |
| `dropdownComponent` | `DropdownComponent` | `undefined` | Reference to dropdown component. |
| `split` | `boolean` | `false` | Create split button dropdowns with virtually the same markup as single button dropdowns, but with the addition of `.dropdown-toggle-split` class for proper spacing around the dropdown caret. |

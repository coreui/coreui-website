# Bootstrap 6 Dropdown

> Bootstrap dropdown component allows you to toggle contextual overlays for displaying lists, links, and more html elements.

## Overview

> **Built on Menu — and heading for retirement.** Since v6 the Dropdown plugin is a compatibility layer over the new [Menu](https://coreui.io/bootstrap/docs/components/menu/) component — same engine, keyboard handling and dismissal, with the v5 markup, classes and `*.coreui.dropdown` events preserved. Existing dropdown markup keeps working unchanged throughout v6, but **Dropdown may be removed in v7** — we recommend using Menu for new work and migrating when convenient.

Dropdowns are toggleable, contextual overlays for displaying lists of links and more. They're made interactive with the included CoreUI dropdown JavaScript plugin. They're toggled by clicking, not by hovering.

Dropdowns are built on a third party library, [Floating UI](https://floating-ui.com/), which provides dynamic positioning and viewport detection. Be sure to include [floating-ui.core.umd.min.js](https://cdn.jsdelivr.net/npm/@floating-ui/core@1.8.0/dist/floating-ui.core.umd.min.js) and [floating-ui.dom.umd.min.js](https://cdn.jsdelivr.net/npm/@floating-ui/dom@1.8.0/dist/floating-ui.dom.umd.min.js) (in this order) before CoreUI's JavaScript or use `coreui.bundle.min.js` / `coreui.bundle.js` which contains Floating UI. Floating UI isn't used to position dropdowns in navbars though as dynamic positioning isn't required.

## Accessibility

The [<abbr title="Web Accessibility Initiative">WAI</abbr> <abbr title="Accessible Rich Internet Applications">ARIA</abbr>](https://www.w3.org/TR/wai-aria/) [`role="menu"` widget](https://www.w3.org/TR/wai-aria/#menu) is for menus of commands. It can only contain menu items, checkbox and radio menu items, groups and submenus, and screen readers move through it item by item.

A `.dropdown-menu` is just as often a list of links, a block of text or a form, so the plugin takes its role as your declaration. When the dropdown menu is a menu of commands, give it `role="menu"`, with its items as `<button type="button">`, and give the toggle `aria-haspopup="menu"` and `aria-expanded="false"`, which announce the menu before the plugin starts on the first click or key press.

```html
<div class="dropdown">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownA11yToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Document
  </button>
  <ul class="dropdown-menu" id="dropdownA11yMenu" role="menu" aria-labelledby="dropdownA11yToggle">
    <li><h6 class="dropdown-header">Edit</h6></li>
    <li><button class="dropdown-item" type="button">Copy</button></li>
    <li><button class="dropdown-item" type="button">Paste</button></li>
    <li><hr class="dropdown-divider"></li>
    <li><button class="dropdown-item" type="button">Delete</button></li>
  </ul>
</div>
```

Leave lists of links, text and forms without these roles. A list of links is navigation, not a menu of commands, and a `role="menu"` panel may hold only menu items, so form fields in it make the markup invalid and the arrow keys skip them. Inside a `role="menu"` panel, headers and `.dropdown-item-text` are decoration for screen readers, which move from item to item; put anything a user needs into the item names.

From `role="menu"` the plugin writes the rest, as [Menu](https://coreui.io/bootstrap/docs/components/menu/#accessibility) does: `id`, `aria-haspopup="menu"` and `aria-controls` on the toggle, `tabindex="-1"` and a name from the toggle on the dropdown menu, and, each time it opens and on `update()`, `role="menuitem"` and `tabindex="-1"` on the items, `aria-disabled="true"` on a `.disabled` item and `role="none"` on headers and every `<li>`. The dropdown menu is then one stop in the <kbd>Tab</kbd> order. The plugin reads `role="menu"` once, when it starts. Without it the plugin writes only `aria-expanded` on the toggle.

### Keyboard navigation

Dropdown shares the keyboard handling of [Menu](https://coreui.io/bootstrap/docs/components/menu/#keyboard-support).

| Key | Action |
| --- | --- |
| `↓` / `↑` | Open the menu from the toggle, and navigate to the next/previous item, stopping at the ends of the list unless `loopFocus` is set |
| `Enter` / `Space` | On a button toggle, open the menu; with `role="menu"` the focus moves to the first item. On an item, activate it. `Space` opens a `role="menu"` menu from a link toggle (`<a role="button">`) and activates a link item in a `role="menu"` panel; on a link toggle or item without the role it does not activate it, use `Enter` |
| `Esc` | Close the menu and return focus to the toggle |
| `Home` / `End` | Jump to the first/last item |
| `Tab` / `Shift`+`Tab` | With `role="menu"`, close the menu whatever `autoClose` says: `Tab` moves on to the element after the toggle, `Shift`+`Tab` to the toggle. Without it, move to the next or previous element: leaving the menu closes it when `autoClose` is `true` or `'outside'`, and `Shift`+`Tab` back onto the toggle keeps it open. With `container`, `Tab` from the toggle enters the menu and `Tab` from its last element moves on after the toggle |

Arrow keys, `Home` and `End` pressed in a field, an editable region or a widget with its own keys inside the menu (a slider, a list box, a radio group, a toolbar) stay with that control. The arrow keys, `Home` and `End` pass over an item that cannot take the focus, such as a `.dropdown-item` link without `href` in a panel without `role="menu"`.

## Examples

Bind the dropdown's toggle and the dropdown menu inside `.dropdown`, or different element that declares `position: relative;`. Dropdowns can be triggered from `<a>` or `<button>` elements to better fit your possible requirements.

### Single button

Each single `.btn` can be changed into a dropdown toggle with small changes. Here's how you can put them to work with either `<button>` elements:

```html
<div class="dropdown">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownButtonToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropdown button
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownButtonToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
  </ul>
</div>
```

And with `<a>` elements:

```html
<div class="dropdown">
  <a class="btn-solid theme-secondary dropdown-toggle" href="#" role="button" id="dropdownLinkToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropdown link
  </a>

  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownLinkToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
  </ul>
</div>
```

The best part is you can do this with any button variant, too:

```html
<!-- Example single danger button -->
<div class="btn-group">
  <button type="button" class="btn-solid theme-danger dropdown-toggle" id="dropdownDangerSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Action
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownDangerSnippetToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
    <li><hr class="dropdown-divider"></li>
    <li><button class="dropdown-item" type="button">Separated action</button></li>
  </ul>
</div>
```

### Split button

Similarly, create split button dropdowns with virtually the same markup as single button dropdowns, but with the addition of `.dropdown-toggle-split` for proper spacing around the dropdown caret.

We use this extra class to reduce the horizontal `padding` on either side of the caret by 25% and remove the `margin-left` that's attached for normal button dropdowns. Those additional changes hold the caret centered in the split button and implement a more properly sized hit area next to the main button.

```html
<!-- Example split danger button -->
<div class="btn-group">
  <button type="button" class="btn-solid theme-danger">Action</button>
  <button type="button" class="btn-solid theme-danger dropdown-toggle dropdown-toggle-split" id="dropdownSplitSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    <span class="visually-hidden">More actions</span>
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownSplitSnippetToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
    <li><hr class="dropdown-divider"></li>
    <li><button class="dropdown-item" type="button">Separated action</button></li>
  </ul>
</div>
```

## Sizing

Button dropdowns work with buttons of all sizes, including default and split dropdown buttons.

```html
<!-- Large button groups (default and split) -->
<div class="btn-group">
  <button class="btn-solid theme-secondary btn-lg dropdown-toggle" type="button" id="dropdownLargeSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Large button
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownLargeSnippetToggle">
    ...
  </ul>
</div>
<div class="btn-group">
  <button class="btn-solid theme-secondary btn-lg" type="button">
    Large split button
  </button>
  <button type="button" class="btn-solid theme-secondary btn-lg dropdown-toggle dropdown-toggle-split" id="dropdownLargeSplitSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    <span class="visually-hidden">More actions</span>
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownLargeSplitSnippetToggle">
    ...
  </ul>
</div>
```

```html
<div class="btn-group">
  <button class="btn-solid theme-secondary btn-sm dropdown-toggle" type="button" id="dropdownSmallSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Small button
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownSmallSnippetToggle">
    ...
  </ul>
</div>
<div class="btn-group">
  <button class="btn-solid theme-secondary btn-sm" type="button">
    Small split button
  </button>
  <button type="button" class="btn-solid theme-secondary btn-sm dropdown-toggle dropdown-toggle-split" id="dropdownSmallSplitSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    <span class="visually-hidden">More actions</span>
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownSmallSplitSnippetToggle">
    ...
  </ul>
</div>
```

## Dark dropdowns

Opt into darker dropdowns to match a dark navbar or custom style by adding `.dropdown-menu-dark` onto an existing `.dropdown-menu`. No changes are required to the dropdown items.

```html
<div class="dropdown">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" data-coreui-toggle="dropdown" aria-expanded="false">
    Dropdown button
  </button>
  <ul class="dropdown-menu dropdown-menu-dark">
    <li><a class="dropdown-item active" href="#" aria-current="true">Action</a></li>
    <li><a class="dropdown-item" href="#">Another action</a></li>
    <li><a class="dropdown-item" href="#">Something else here</a></li>
    <li><hr class="dropdown-divider"></li>
    <li><a class="dropdown-item" href="#">Separated link</a></li>
  </ul>
</div>
```

And putting it to use in a navbar:

```html
<nav class="navbar navbar-expand-lg bg-3" data-coreui-theme="dark">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-coreui-toggle="collapse" data-coreui-target="#navbarNavDarkDropdown" aria-controls="navbarNavDarkDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavDarkDropdown">
      <ul class="navbar-nav">
        <li class="nav-item dropdown">
          <button class="btn-solid theme-inverse dropdown-toggle" data-coreui-toggle="dropdown" aria-expanded="false">
            Dropdown
          </button>
          <ul class="dropdown-menu dropdown-menu-dark">
            <li><a class="dropdown-item" href="#">Action</a></li>
            <li><a class="dropdown-item" href="#">Another action</a></li>
            <li><a class="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</nav>
```

## Directions

> #### RTL
> 
> Directions are mirrored when using CoreUI in RTL, meaning `.dropstart` will appear on the right side.

### Centered

Make the dropdown menu centered below the toggle with `.dropdown-center` on the parent element.

```html
<div class="dropdown-center">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownCenteredToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Centered dropdown
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownCenteredToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Action two</button></li>
    <li><button class="dropdown-item" type="button">Action three</button></li>
  </ul>
</div>
```

### Dropup

Trigger dropdown menus above elements by adding `.dropup` to the parent element.

```html
<!-- Default dropup button -->
<div class="btn-group dropup">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownDropupSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropup
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownDropupSnippetToggle">
    <!-- Dropdown menu items -->
  </ul>
</div>

<!-- Split dropup button -->
<div class="btn-group dropup">
  <button type="button" class="btn-solid theme-secondary">
    Split dropup
  </button>
  <button type="button" class="btn-solid theme-secondary dropdown-toggle dropdown-toggle-split" id="dropdownDropupSplitSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    <span class="visually-hidden">More actions</span>
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownDropupSplitSnippetToggle">
    <!-- Dropdown menu items -->
  </ul>
</div>
```

### Dropup centered

Make the dropup menu centered above the toggle with `.dropup-center` on the parent element.

```html
<div class="dropup-center dropup">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownDropupCenteredToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Centered dropup
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownDropupCenteredToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Action two</button></li>
    <li><button class="dropdown-item" type="button">Action three</button></li>
  </ul>
</div>
```

### Dropend

Trigger dropdown menus at the right of the elements by adding `.dropend` to the parent element.

```html
<!-- Default dropend button -->
<div class="btn-group dropend">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownDropendSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropend
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownDropendSnippetToggle">
    <!-- Dropdown menu items -->
  </ul>
</div>

<!-- Split dropend button -->
<div class="btn-group dropend">
  <button type="button" class="btn-solid theme-secondary">
    Split dropend
  </button>
  <button type="button" class="btn-solid theme-secondary dropdown-toggle dropdown-toggle-split" id="dropdownDropendSplitSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    <span class="visually-hidden">More actions</span>
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownDropendSplitSnippetToggle">
    <!-- Dropdown menu items -->
  </ul>
</div>
```

### Dropstart

Trigger dropdown menus at the left of the elements by adding `.dropstart` to the parent element.

```html
<!-- Default dropstart button -->
<div class="btn-group dropstart">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownDropstartSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropstart
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownDropstartSnippetToggle">
    <!-- Dropdown menu items -->
  </ul>
</div>

<!-- Split dropstart button -->
<div class="btn-group dropstart">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle dropdown-toggle-split" id="dropdownDropstartSplitSnippetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    <span class="visually-hidden">More actions</span>
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownDropstartSplitSnippetToggle">
    <!-- Dropdown menu items -->
  </ul>
  <button type="button" class="btn-solid theme-secondary">
    Split dropstart
  </button>
</div>
```

### Placement option

_Added in 6.0.0._

The direction classes above pick one of six fixed positions. `data-coreui-placement` on the toggle takes the same values the [Menu](https://coreui.io/bootstrap/docs/components/menu/#placement) takes — physical (`top`, `bottom`, `left`, `right`), logical (`start`, `end`, which mirror in RTL) and every `-start`/`-end` alignment — and it wins over the wrapper classes when both are present. Breakpoint prefixes make it responsive: `bottom-start md:top-end` reads as bottom-start below `md` and top-end from `md` up.

```html
<div class="dropdown">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownTopEndToggle" data-coreui-toggle="dropdown" data-coreui-placement="top-end" aria-haspopup="menu" aria-expanded="false">
    Top end
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownTopEndToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
  </ul>
</div>
<div class="dropdown">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownBottomStartMdEndToggle" data-coreui-toggle="dropdown" data-coreui-placement="bottom-start md:end-start" aria-haspopup="menu" aria-expanded="false">
    Bottom start, end from md
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownBottomStartMdEndToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
  </ul>
</div>
```

Inside a `.navbar`, or with `display: 'static'`, the plugin writes the resolved placement onto the menu and the stylesheet positions it from that, so the option works there too — every placement except the centered ones.

## Menu items

You can use `<a>` or `<button>` elements as dropdown items.

```html
<div class="dropdown">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownItemsToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropdown
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownItemsToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
  </ul>
</div>
```

You can also create non-interactive dropdown items with `.dropdown-item-text`. Feel free to style further with custom CSS or text utilities.

```html
<ul class="dropdown-menu">
  <li><span class="dropdown-item-text">Dropdown item text</span></li>
  <li><button class="dropdown-item" type="button">Action</button></li>
  <li><button class="dropdown-item" type="button">Another action</button></li>
  <li><button class="dropdown-item" type="button">Something else here</button></li>
</ul>
```

### Active

Add `.active` to items in the dropdown to **style them as active**. To convey the active state to assistive technologies, use the `aria-current` attribute — using the `page` value for the current page, or `true` for the current item in a set.

```html
<ul class="dropdown-menu">
  <li><a class="dropdown-item" href="#">Regular link</a></li>
  <li><a class="dropdown-item active" href="#" aria-current="true">Active link</a></li>
  <li><a class="dropdown-item" href="#">Another link</a></li>
</ul>
```

### Disabled

Add `.disabled` to items in the dropdown to **style them as disabled**.

```html
<ul class="dropdown-menu">
  <li><a class="dropdown-item" href="#">Regular link</a></li>
  <li><a class="dropdown-item disabled" aria-disabled="true">Disabled link</a></li>
  <li><a class="dropdown-item" href="#">Another link</a></li>
</ul>
```

## Menu alignment

By default, a dropdown menu is automatically positioned 100% from the top and along the left side of its parent. Add `.dropdown-menu-end` to a `.dropdown-menu` to right align the dropdown menu.

> **Heads up!** Dropdowns are positioned thanks to Floating UI except when they are contained in a navbar.

```html
<div class="btn-group">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownMenuEndToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Right-aligned menu example
  </button>
  <ul class="dropdown-menu dropdown-menu-end" role="menu" aria-labelledby="dropdownMenuEndToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
  </ul>
</div>
```

### Responsive alignment

Alignment that changes with the viewport is a responsive [placement](#placement-option): `data-coreui-placement="bottom-start lg:bottom-end"` aligns the menu left and switches to right from `lg` up. It works with dynamic positioning and, because the plugin writes the resolved placement onto the menu, with `data-coreui-display="static"` and inside a navbar too.

```html
<div class="btn-group">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownStartLgEndToggle" data-coreui-toggle="dropdown" data-coreui-display="static" data-coreui-placement="bottom-start lg:bottom-end" aria-haspopup="menu" aria-expanded="false">
    Left-aligned but right aligned when large screen
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownStartLgEndToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
  </ul>
</div>
```

```html
<div class="btn-group">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownEndLgStartToggle" data-coreui-toggle="dropdown" data-coreui-display="static" data-coreui-placement="bottom-end lg:bottom-start" aria-haspopup="menu" aria-expanded="false">
    Right-aligned but left aligned when large screen
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownEndLgStartToggle">
    <li><button class="dropdown-item" type="button">Action</button></li>
    <li><button class="dropdown-item" type="button">Another action</button></li>
    <li><button class="dropdown-item" type="button">Something else here</button></li>
  </ul>
</div>
```

The v5 classes `.dropdown-menu{-sm|-md|-lg|-xl|-2xl}{-start|-end}` ship in [`coreui-legacy.css`](https://coreui.io/bootstrap/docs/getting-started/install/#v5-compatibility-css) for markup that still uses them.

### Alignment options

Taking most of the options shown above, here's a small kitchen sink demo of various dropdown alignment options in one place.

```html
<div class="btn-group">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownAlignDefaultToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropdown
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAlignDefaultToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownAlignEndToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Right-aligned menu
  </button>
  <ul class="dropdown-menu dropdown-menu-end" role="menu" aria-labelledby="dropdownAlignEndToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownAlignStartLgEndToggle" data-coreui-toggle="dropdown" data-coreui-display="static" data-coreui-placement="bottom-start lg:bottom-end" aria-haspopup="menu" aria-expanded="false">
    Left-aligned, right-aligned lg
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAlignStartLgEndToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownAlignEndLgStartToggle" data-coreui-toggle="dropdown" data-coreui-display="static" data-coreui-placement="bottom-end lg:bottom-start" aria-haspopup="menu" aria-expanded="false">
    Right-aligned, left-aligned lg
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAlignEndLgStartToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group dropstart">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownAlignDropstartToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropstart
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAlignDropstartToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group dropend">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownAlignDropendToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropend
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAlignDropendToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group dropup">
  <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownAlignDropupToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false">
    Dropup
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAlignDropupToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>
```

## Menu content

### Headers

Add a header to label sections of actions in any dropdown menu.

```html
<ul class="dropdown-menu">
  <li><h6 class="dropdown-header">Dropdown header</h6></li>
  <li><button class="dropdown-item" type="button">Action</button></li>
  <li><button class="dropdown-item" type="button">Another action</button></li>
</ul>
```

### Dividers

Separate groups of related menu items with a divider.

```html
<ul class="dropdown-menu">
  <li><button class="dropdown-item" type="button">Action</button></li>
  <li><button class="dropdown-item" type="button">Another action</button></li>
  <li><button class="dropdown-item" type="button">Something else here</button></li>
  <li><hr class="dropdown-divider"></li>
  <li><button class="dropdown-item" type="button">Separated action</button></li>
</ul>
```

### Text

Place any freeform text within a dropdown menu with text and use [spacing utilities](https://coreui.io/bootstrap/docs/utilities/margin/). Note that you'll likely need additional sizing styles to constrain the menu width.

```html
<div class="dropdown-menu p-5 fg-2" style="max-width: 200px;">
  <p>
    Some example text that's free-flowing within the dropdown menu.
  </p>
  <p class="mb-0">
    And this is more example text.
  </p>
</div>
```

### Forms

Put a form within a dropdown menu, or make it into a dropdown menu, and use [margin or padding utilities](https://coreui.io/bootstrap/docs/utilities/margin/) to give it the negative space you require.

```html
<div class="dropdown-menu">
  <form class="px-5 py-4">
    <div class="mb-4">
      <label for="exampleDropdownFormEmail1" class="form-label">Email address</label>
      <input type="email" class="form-control" id="exampleDropdownFormEmail1" placeholder="email@example.com">
    </div>
    <div class="mb-4">
      <label for="exampleDropdownFormPassword1" class="form-label">Password</label>
      <input type="password" class="form-control" id="exampleDropdownFormPassword1" placeholder="Password">
    </div>
    <div class="mb-4">
      <div class="form-field">
        <input type="checkbox" class="check" id="dropdownCheck">
        <label for="dropdownCheck">
          Remember me
        </label>
      </div>
    </div>
    <button type="submit" class="btn-solid theme-primary">Sign in</button>
  </form>
  <div class="dropdown-divider"></div>
  <a class="dropdown-item" href="#">New around here? Sign up</a>
  <a class="dropdown-item" href="#">Forgot password?</a>
</div>
```

```html
<div class="dropdown">
  <button type="button" class="btn-solid theme-primary dropdown-toggle" data-coreui-toggle="dropdown" aria-expanded="false" data-coreui-auto-close="outside">
    Dropdown form
  </button>
  <form class="dropdown-menu p-5">
    <div class="mb-4">
      <label for="exampleDropdownFormEmail2" class="form-label">Email address</label>
      <input type="email" class="form-control" id="exampleDropdownFormEmail2" placeholder="email@example.com">
    </div>
    <div class="mb-4">
      <label for="exampleDropdownFormPassword2" class="form-label">Password</label>
      <input type="password" class="form-control" id="exampleDropdownFormPassword2" placeholder="Password">
    </div>
    <div class="mb-4">
      <div class="form-field">
        <input type="checkbox" class="check" id="dropdownCheck2">
        <label for="dropdownCheck2">
          Remember me
        </label>
      </div>
    </div>
    <button type="submit" class="btn-solid theme-primary">Sign in</button>
  </form>
</div>
```

## Dropdown options

Use `data-coreui-offset` or `data-coreui-reference` to change the location of the dropdown.

```html
<div class="d-flex">
  <div class="dropdown me-1">
    <button type="button" class="btn-solid theme-secondary dropdown-toggle" id="dropdownOffsetToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false" data-coreui-offset="10,20">
      Offset
    </button>
    <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownOffsetToggle">
      <li><button class="dropdown-item" type="button">Action</button></li>
      <li><button class="dropdown-item" type="button">Another action</button></li>
      <li><button class="dropdown-item" type="button">Something else here</button></li>
    </ul>
  </div>
  <div class="btn-group">
    <button type="button" class="btn-solid theme-secondary">Reference</button>
    <button type="button" class="btn-solid theme-secondary dropdown-toggle dropdown-toggle-split" id="dropdownReferenceToggle" data-coreui-toggle="dropdown" aria-haspopup="menu" aria-expanded="false" data-coreui-reference="parent">
      <span class="visually-hidden">More actions</span>
    </button>
    <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownReferenceToggle">
      <li><button class="dropdown-item" type="button">Action</button></li>
      <li><button class="dropdown-item" type="button">Another action</button></li>
      <li><button class="dropdown-item" type="button">Something else here</button></li>
      <li><hr class="dropdown-divider"></li>
      <li><button class="dropdown-item" type="button">Separated action</button></li>
    </ul>
  </div>
</div>
```

### Auto close behavior

By default, the dropdown menu is closed when clicking inside or outside the dropdown menu. You can use the `autoClose` option to change this behavior of the dropdown. A press that starts inside the dropdown menu or on its toggle and ends outside, as when you select text in a field of the menu, is not a click outside. In a `role="menu"` dropdown menu <kbd>Tab</kbd> closes it whatever the setting. A click inside the menu on a form field, a `<label>`, an element with the `checkbox`, `combobox`, `radio`, `slider`, `spinbutton`, `switch` or `textbox` role, or anything in a `<form>` other than a menu item leaves the menu open. A click on a menu item, or on an option of a grid, list box or tree in the menu, closes it as usual.

Opening a dropdown closes the other open menus, pickers and combobox panels on the page, but not the ones it sits in. A dropdown opened from inside another panel, such as a submenu or a modal, stays open while you work in it and closes together with that panel; when the focus was in it, the focus goes to the toggle of the panel that closed. A click outside closes every open panel it lands outside of, and <kbd>Esc</kbd> closes the dropdown that holds the focus together with the panels opened from it, never the dialog around it. With the focus on no element, <kbd>Esc</kbd> closes the topmost open dropdown. A dropdown inside a date or time picker panel is not supported.

```html
<div class="btn-group">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownAutoCloseTrueToggle" data-coreui-toggle="dropdown" data-coreui-auto-close="true" aria-haspopup="menu" aria-expanded="false">
    Default dropdown
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAutoCloseTrueToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownAutoCloseInsideToggle" data-coreui-toggle="dropdown" data-coreui-auto-close="inside" aria-haspopup="menu" aria-expanded="false">
    Clickable inside
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAutoCloseInsideToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownAutoCloseOutsideToggle" data-coreui-toggle="dropdown" data-coreui-auto-close="outside" aria-haspopup="menu" aria-expanded="false">
    Clickable outside
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAutoCloseOutsideToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>

<div class="btn-group">
  <button class="btn-solid theme-secondary dropdown-toggle" type="button" id="dropdownAutoCloseFalseToggle" data-coreui-toggle="dropdown" data-coreui-auto-close="false" aria-haspopup="menu" aria-expanded="false">
    Manual close
  </button>
  <ul class="dropdown-menu" role="menu" aria-labelledby="dropdownAutoCloseFalseToggle">
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
    <li><button class="dropdown-item" type="button">Menu item</button></li>
  </ul>
</div>
```

## Usage

Via data attributes or JavaScript, the dropdown plugin toggles hidden content (dropdown menus) by toggling the `.show` class on the parent `.dropdown-menu`. The `data-coreui-toggle="dropdown"` attribute is relied on for closing dropdown menus at an application level, so it's a good idea to always use it.

> On touch-enabled devices, opening a dropdown adds empty `mouseover` handlers to the immediate children of the `` element. This admittedly ugly hack is necessary to work around a [quirk in iOS' event delegation](https://www.quirksmode.org/blog/archives/2014/02/mouse_event_bub.html), which would otherwise prevent a tap anywhere outside of the dropdown from triggering the code that closes the dropdown. Once the dropdown is closed, these additional empty `mouseover` handlers are removed.

### Via data attributes

Add `data-coreui-toggle="dropdown"` to a link or button to toggle a dropdown.

```html
<div class="dropdown">
  <button type="button" data-coreui-toggle="dropdown" aria-expanded="false">
    Dropdown trigger
  </button>
  <ul class="dropdown-menu">
    ...
  </ul>
</div>
```

### Via JavaScript

Call the dropdowns via JavaScript:

```js
const dropdownElementList = document.querySelectorAll('.dropdown-toggle')
const dropdownList = [...dropdownElementList].map(dropdownToggleEl => new coreui.Dropdown(dropdownToggleEl))
```

> ##### `data-coreui-toggle="dropdown"` still required
> 
> Regardless of whether you call your dropdown via JavaScript or instead use the data-api, `data-coreui-toggle="dropdown"` is always required to be present on the dropdown's trigger element.

### Options

Options can be passed using data attributes or JavaScript. To do this, append an option name to `data-coreui-`, such as `data-coreui-animation="{value}"`. Remember to convert the case of the option name from "_camelCase_" to "_kebab-case_" when using data attributes. For instance, you should write `data-coreui-custom-class="beautifier"` rather than `data-coreui-customClass="beautifier"`.

Starting with CoreUI 4.2.6, all components support an **experimental** reserved data attribute named `data-coreui-config`, which can contain simple component configurations as a JSON string. If an element has attributes `data-coreui-config='{"delay":50, "title":689}'` and `data-coreui-title="Custom Title"`, then the final value for `title` will be `Custom Title`, as the standard data attributes will take precedence over values specified in `data-coreui-config`. Moreover, existing data attributes can also hold JSON values like `data-coreui-delay='{"show":50, "hide":250}'`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `autoClose` | boolean, string | `true` | Configure the auto close behavior of the dropdown: <ul class="my-3"><li>`true` - the dropdown will be closed by clicking outside or inside the dropdown menu.</li><li>`false` - the dropdown will be closed by clicking the toggle button and manually calling `hide` or `toggle` method. <kbd>Esc</kbd> still closes it.</li><li>`'inside'` - the dropdown will be closed (only) by clicking inside the dropdown menu.</li>  <li>`'outside'` - the dropdown will be closed (only) by clicking outside the dropdown menu.</li></ul> Note: the dropdown can always be closed with the <kbd>ESC</kbd> key, and one with `role="menu"` with <kbd>Tab</kbd>. |
| `boundary` | string, element | `'clippingParents'` | Overflow constraint boundary of the dropdown menu. By default it's `clippingParents` and can accept an HTMLElement reference (via JavaScript only). For more information refer to Floating UI's [detectOverflow docs](https://floating-ui.com/docs/detectOverflow/#boundary). |
| `container` | string, element, boolean | `false` | Appends the dropdown menu to a specific element when shown. Use `'body'` or `true` to append to the document body, which helps escape containers with `overflow: hidden`. The menu is moved back to its original position when hidden. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `display` | string | `'dynamic'` | By default, we use Floating UI for dynamic positioning. Disable this with `static`. |
| `floatingConfig` | null, object, function | `null` | To change CoreUI's default Floating UI config, see Floating UI's [computePosition docs](https://floating-ui.com/docs/computePosition/#options). When a function is used to create the configuration, it's called with an object that contains the default configuration. It helps you use and merge the default with your own configuration. The function must return a configuration object for Floating UI. |
| `loopFocus` | boolean | `false` | Move the focus from the last item to the first on <kbd>↓</kbd>, and from the first to the last on <kbd>↑</kbd>. By default the arrow keys stop at the ends of the list. |
| `menu` | null, element | `null` | The `.dropdown-menu` to open (JavaScript only). By default the plugin takes the `.dropdown-menu` next to the toggle, or the one inside the toggle's wrapper. |
| `offset` | array, string, function | `[0, 2]` |  Offset of the dropdown relative to its target. You can pass a string in data attributes with comma separated values like: `data-coreui-offset="10,20"`. When a function is used to determine the offset, it is called with an object containing the placement, the reference, and floating rects as its first argument. The triggering element DOM node is passed as the second argument. The function must return an array with two numbers: skidding (along the edge) and distance (away from it). For more information refer to Floating UI's [offset docs](https://floating-ui.com/docs/offset/#options). |
| `placement` | null, string | `null` | Where the menu opens, in the [Menu](https://coreui.io/bootstrap/docs/components/menu/#placement) syntax: physical (`'top'`, `'bottom'`, `'left'`, `'right'`) or logical (`'start'`, `'end'`) placements with `-start`/`-end` alignment, and breakpoint prefixes such as `'bottom-start md:top-end'`. `null` derives the placement from the direction classes (`.dropup`, `.dropend`, `.dropstart`, `.dropdown-menu-end`). |
| `reference` | string, element, object | `'toggle'` | Reference element of the dropdown menu. Accepts the values of `'toggle'`, `'parent'`, an HTMLElement reference or an object providing `getBoundingClientRect`. For more information refer to Floating UI's [virtual elements docs](https://floating-ui.com/docs/virtual-elements/). |
| `strategy` | string | `'absolute'` | Positioning strategy for the dropdown menu. Use `'absolute'` for default positioning, or `'fixed'` to escape containers with `overflow: hidden`. For more information refer to Floating UI's [strategy docs](https://floating-ui.com/docs/computePosition#strategy). |

#### Using function with `floatingConfig`

```js
const dropdown = new coreui.Dropdown(element, {
  floatingConfig(defaultConfig) {
    // const newConfig = {...}
    // use defaultConfig if needed...
    // return newConfig
  }
})
```

### Methods

| Method | Description |
| --- | --- |
| `dispose` | Destroys an element's dropdown. (Removes stored data on the DOM element) |
| `getInstance` | Static method which allows you to get the dropdown instance associated to a DOM element, you can use it like this: `coreui.Dropdown.getInstance(element)` |
| `getOrCreateInstance` | Static method which returns a dropdown instance associated to a DOM element or create a new one in case it wasn't initialized. You can use it like this: `coreui.Dropdown.getOrCreateInstance(element)`. |
| `hide` | Hides the dropdown menu of a given navbar or tabbed navigation. |
| `show` | Shows the dropdown menu of a given navbar or tabbed navigation. |
| `toggle` | Toggles the dropdown menu of a given navbar or tabbed navigation. |
| `update` | Updates the position of an element's dropdown and, with `role="menu"`, gives items added to the open menu their roles. |

### Events

All dropdown events are fired at the `.dropdown-menu`'s parent element and have a `relatedTarget` property, whose value is the toggling anchor element.
`hide.coreui.dropdown` and `hidden.coreui.dropdown` events have a `clickEvent` property (only when the original Event type is `click`) that contains an Event Object for the click event.

| Event type | Description |
| --- | --- |
| `hidden.coreui.dropdown` | Fired when the dropdown has finished being hidden from the user and CSS transitions have completed. |
| `hide.coreui.dropdown` | Fires immediately when the `hide` instance method has been called. |
| `show.coreui.dropdown` | Fires immediately when the `show` instance method is called. |
| `shown.coreui.dropdown` | Fired when the dropdown has been made visible to the user and CSS transitions have completed. |

```js
const myDropdown = document.getElementById('myDropdown')
myDropdown.addEventListener('show.coreui.dropdown', event => {
  // do something...
})
```

## Customizing

### CSS variables

Dropdowns use local CSS variables on `.dropdown-menu` for enhanced real-time customization.

```scss
$dropdown-tokens: defaults(
  (
    --cui-dropdown-zindex: var(--cui-z-dropdown),
    --cui-dropdown-min-width: 10rem,
    --cui-dropdown-padding-x: 0,
    --cui-dropdown-padding-y: .5rem,
    --cui-dropdown-spacer: .125rem,
    --cui-dropdown-font-size: var(--cui-body-font-size),
    --cui-dropdown-color: var(--cui-fg-body),
    --cui-dropdown-bg: var(--cui-bg-body),
    --cui-dropdown-border-color: #{$dropdown-border-color},
    --cui-dropdown-border-radius: var(--cui-radius-7),
    --cui-dropdown-border-width: var(--cui-border-width),
    --cui-dropdown-divider-bg: #{$dropdown-border-color},
    --cui-dropdown-divider-margin-y: var(--cui-spacer-3),
    --cui-dropdown-box-shadow: var(--cui-box-shadow),
    --cui-dropdown-link-color: var(--cui-fg-body),
    --cui-dropdown-link-hover-color: var(--cui-fg-body),
    --cui-dropdown-link-hover-bg: var(--cui-bg-1),
    --cui-dropdown-link-active-color: var(--cui-primary-contrast),
    --cui-dropdown-link-active-bg: var(--cui-primary-base),
    --cui-dropdown-link-disabled-color: var(--cui-fg-3),
    --cui-dropdown-item-padding-x: var(--cui-spacer),
    --cui-dropdown-item-border-radius: 0,
    --cui-dropdown-item-padding-y: var(--cui-spacer-1),
    --cui-dropdown-header-color: var(--cui-fg-3),
    --cui-dropdown-header-padding-x: var(--cui-spacer),
    --cui-dropdown-header-padding-y: .5rem,
  ),
  $dropdown-tokens
);
```

The caret that indicates a dropdown's interactivity sizes itself from one token on `.dropdown-toggle`; the gap before it and its vertical alignment are computed from that width, so retuning it moves all three.

```scss
$caret-tokens: defaults(
  (
    --cui-caret-width: .3em,
    --cui-caret-spacing: calc(var(--cui-caret-width) * .85),
    --cui-caret-vertical-align: calc(var(--cui-caret-width) * .85),
  ),
  $caret-tokens
);
```

Customization through CSS variables can be seen on the `.dropdown-menu-dark` class where we override specific values without adding duplicate CSS selectors.

```scss
$dropdown-dark-tokens: defaults(
  (
    --cui-dropdown-color: var(--cui-gray-300),
    --cui-dropdown-bg: var(--cui-gray-800),
    --cui-dropdown-border-color: #{$dropdown-border-color},
    --cui-dropdown-link-color: var(--cui-gray-300),
    --cui-dropdown-link-hover-color: var(--cui-white),
    --cui-dropdown-divider-bg: #{$dropdown-border-color},
    --cui-dropdown-link-hover-bg: color-mix(in oklch, var(--cui-white) 15%, transparent),
    --cui-dropdown-link-active-color: var(--cui-primary-contrast),
    --cui-dropdown-link-active-bg: var(--cui-primary-base),
    --cui-dropdown-link-disabled-color: var(--cui-gray-500),
    --cui-dropdown-header-color: var(--cui-gray-500),
  ),
  $dropdown-dark-tokens
);
```

### Sass variables

_Deprecated in 6.0.0._

Sass variables set these defaults at build time and are removed in v7. The CSS variables above reach the same values without recompiling, and can be set on a single element.

Variables for all dropdowns:

```scss
$dropdown-border-color:             var(--cui-border-color-translucent) !default;
```

### Sass mixins

Mixins are used to generate the CSS-based carets and can be found in `scss/mixins/_caret.scss`.

```scss
@mixin caret-down($width: var(--cui-caret-width, .3em)) {
  border-block-start: $width solid;
  border-block-end: 0;
  border-inline-start: $width solid transparent;
  border-inline-end: $width solid transparent;
}

@mixin caret-up($width: var(--cui-caret-width, .3em)) {
  border-block-start: 0;
  border-block-end: $width solid;
  border-inline-start: $width solid transparent;
  border-inline-end: $width solid transparent;
}

@mixin caret-end($width: var(--cui-caret-width, .3em)) {
  border-block-start: $width solid transparent;
  border-block-end: $width solid transparent;
  border-inline-start: $width solid;
  border-inline-end: 0;
}

@mixin caret-start($width: var(--cui-caret-width, .3em)) {
  border-block-start: $width solid transparent;
  border-block-end: $width solid transparent;
  border-inline-end: $width solid;
}

@mixin caret(
  $direction: down,
  $width: var(--cui-caret-width, .3em),
  $spacing: var(--cui-caret-spacing, calc(var(--cui-caret-width, .3em) * .85)),
  $vertical-align: var(--cui-caret-vertical-align, calc(var(--cui-caret-width, .3em) * .85))
) {
  @if $enable-caret {
    &::after {
      display: inline-block;
      margin-inline-start: $spacing;
      vertical-align: $vertical-align;
      content: "";
      @if $direction == down {
        @include caret-down($width);
      } @else if $direction == up {
        @include caret-up($width);
      } @else if $direction == end {
        @include caret-end($width);
      }
    }

    @if $direction == start {
      &::after {
        display: none;
      }

      &::before {
        display: inline-block;
        margin-inline-end: $spacing;
        vertical-align: $vertical-align;
        content: "";
        @include caret-start($width);
      }
    }

    &:empty::after {
      margin-inline-start: 0;
    }
  }
}
```

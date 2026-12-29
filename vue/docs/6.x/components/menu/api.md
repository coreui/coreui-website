# Vue Menu Component API

> Explore the API reference for the Vue Menu component and discover how to effectively utilize its props for customization.

## CMenu

```jsx
import { CMenu } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaBackLabel` | `string` | `'Back to {label}'` | The accessible name of the back item a submenu shows when it opens in place of its parent. `{label}` is the name of the level it returns to. |
| `autoClose` | `boolean \| 'inside' \| 'outside'` | `true` | Configures the auto close behavior: - `true` — closes on a click inside or outside the menu, - `'inside'` — closes on a click inside the menu only, - `'outside'` — closes on a click outside the menu only, - `false` — closes only on the toggle or the Escape key. |
| `backLabel` | `string` | `'{label}'` | The text of the back item a submenu shows when it opens in place of its parent. `{label}` is the name of the level it returns to. |
| `container` | `HTMLElement \| (() => HTMLElement) \| string` | `'body'` | The element the panel is rendered into instead of `document.body`. You can pass an HTML element or function that returns a single element. Implies `portal`. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `dark` | `boolean` | - | Renders the panel in the dark theme. |
| `display` | `string` | `'dynamic'` | How the panel is positioned. `'dynamic'` places it with Floating UI, flipping and shifting it to stay in view; `'static'` leaves its position to the stylesheet and marks the panel with `data-coreui-display="static"`. |
| `loopFocus` | `boolean` | `false` | Moves the focus from the last item to the first on ArrowDown, and from the first to the last on ArrowUp. By default the arrow keys stop at the ends of the list. |
| `offset` | `[number, number]` | `() => [0, 2]` | The distance of the panel from its toggle, as `[skidding, distance]`. |
| `placement` | `string` | `'bottom-start'` | Where the panel opens. Logical placements (`'start'`, `'end'`) resolve to the writing direction, and `-start`/`-end` are already logical. Breakpoint prefixes make it responsive — `'bottom-start md:top-end'` reads as bottom-start below `md` and top-end from `md` up. |
| `portal` | `boolean` | `false` | Renders the panel through a Teleport. |
| `show` | `boolean` | `undefined` | Control the open state. When set, the menu renders what `show` says and dismiss gestures only emit `update:show` — nothing closes until the parent flips the prop. Supports the `v-model:show` binding. |
| `visible` | `boolean` | `undefined` | Controls the visibility of the menu. |

### Events

| Name | Description |
| --- | --- |
| `hidden` | Callback fired once the menu has closed and its panel has faded out. A close that a reopening interrupts fires none. |
| `hide` | Callback fired when the menu closes: after a gesture, an outside click, Escape or a change of `show`. A close that `v-model:show` refuses fires nothing; read the request from `update:show`. |
| `show` | Callback fired when the menu opens: after a gesture, a change of `show`, or once on mount when it starts open. An opening that `v-model:show` refuses fires nothing; read the request from `update:show`. |
| `shown` | Callback fired once the menu has opened and its panel has faded in. An opening that a close interrupts fires none. |
| `update:show` | Emit the requested open state to support the `v-model:show` binding — a dismiss gesture (Escape, outside click, item click) or any internal toggle. |

## CMenuContent

```jsx
import { CMenuContent } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `maxHeight` | `number\|string` | `undefined` | The height at which a scrollable panel starts scrolling. Takes a length; `none` drops every height limit, also the room between the toggle and the edge of the viewport. |
| `role` | `string` | - | Declares the panel's role. `'menu'` makes it a menu of commands: the items get `role="menuitem"`, headers and wrappers `role="none"`, submenus the menu roles, the panel is named by its toggle, and the toggle gets `aria-haspopup="menu"`. The panel is one Tab stop: the keyboard opens it on the first item and Tab closes it. Leave it unset for a list of links, text or a form. |
| `scrollable` | `boolean` | - | Renders the panel with its own scrollbar once it grows past `maxHeight`. |
| `translucent` | `boolean` | - | Give the menu a translucent, blurred surface. |

## CMenuDivider

```jsx
import { CMenuDivider } from '@coreui/vue'
```

## CMenuHeader

```jsx
import { CMenuHeader } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'h6'` | Component used for the root node. Either a string to use a HTML element or a component. |

## CMenuItem

```jsx
import { CMenuItem } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | - | Toggle the active state for the component. |
| `as` | `string` | - | Component used for the root node. Either a string to use a HTML element or a component. |
| `disabled` | `boolean` | - | Toggle the disabled state for the component. |
| `href` | `string` | - | The href attribute specifies the URL of the page the link goes to. |
| `selected` | `boolean` | - | Marks the item as the current selection. |

### Events

| Name | Description |
| --- | --- |
| `click` | Event called when the user clicks on the component. |

## CMenuText

```jsx
import { CMenuText } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'div'` | Component used for the root node. Either a string to use a HTML element or a component. |

## CMenuToggle

```jsx
import { CMenuToggle } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'button'` | Component used for the root node. Either a string to use a HTML element or a component. |
| `color` | `Color` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `custom` | `boolean` | - | Wire the menu to a toggle of your own instead of rendering a button. The single slot element receives the toggle behavior and keeps its own markup and classes. |
| `disabled` | `boolean` | - | Toggle the disabled state for the component. |
| `shape` | `Shape` | - |  |
| `size` | `string` | - | Size the component small or large. |
| `split` | `boolean` | - | Renders the toggle as the second half of a split button, so only it opens the menu. |
| `theme` | `Color` | - | Sets the color context of the component to one of CoreUI’s themed colors. Pair it with `variant` for the shape — a button is a shape plus a colour. |
| `variant` | `string` | - | Set the shape of the button — how much ink it uses. Defaults to `solid` when `theme` is set. |

## CSubmenu

```jsx
import { CSubmenu } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `show` | `boolean` | `undefined` | The open state of the nested menu. Bind it with `v-model:show` to hand control to the parent — hover, click and the keyboard then only emit `update:show` and nothing moves until the parent flips the value. Passed one-way it seeds the starting state and the submenu keeps managing itself. |
| `toggler` | `string` | `undefined` | The trigger the nested menu opens from, rendered as the submenu's own `.menu-item`. The `toggler` slot takes precedence over the prop. |

### Events

| Name | Description |
| --- | --- |
| `update:show` | Emit the requested open state to support the `v-model:show` binding — from hover, click or the keyboard, and a close because a sibling submenu opened or the menu around it closed. |

### Slots

| Name | Description |
| --- | --- |
| `back` | The content of the back item the submenu shows when it opens in place of its parent. It names the item, so it replaces both the default text and the default accessible name. |

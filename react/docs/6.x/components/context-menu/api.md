# React Context Menu Component API

> Explore the API reference for the React Context Menu component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CContextMenu

```jsx
import { CContextMenu } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaBackLabel` | `string` | `Back to {label}` | The accessible name of the back item a submenu shows when it opens in place of its parent. `{label}` is the name of the level it returns to. |
| `ariaMenuLabel` | `string` | `Context menu` | The accessible name of the menu panel. A context menu has no button to take its name from. |
| `autoClose` | `boolean \| "inside" \| "outside"` | `true` | Configures the auto close behavior: - `true` — closes on a click inside or outside the menu, - `'inside'` — closes on a click inside the menu only, - `'outside'` — closes on a click outside the menu only, - `false` — closes only on the Escape key. |
| `backLabel` | `string` | `{label}` | The text of the back item a submenu shows when it opens in place of its parent. `{label}` is the name of the level it returns to. |
| `className` | `string` | - | A string of all className you want applied to the trigger area. |
| `container` | `Element \| DocumentFragment \| (() => Element \| DocumentFragment \| null) \| null` | - | The element the panel is rendered into instead of `document.body`. Implies `portal`. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `dark` | `boolean` | - | Renders the panel in the dark theme. |
| `disabled` | `boolean` | - | Keeps the menu closed and lets the browser's own menu through. |
| `loopFocus` | `boolean` | `false` | Moves the focus from the last item to the first on ArrowDown, and from the first to the last on ArrowUp. By default the arrow keys stop at the ends of the list. |
| `offset` | `[number, number]` | `[0, 2]` | The distance of the panel from the pointer, as `[skidding, distance]`. |
| `onContextMenu` | `MouseEventHandler<HTMLDivElement>` | - | Callback fired on a right-click in the trigger area, also while `disabled` is set; a right-click inside the open menu does not reach it. Calling `event.preventDefault()` keeps both this menu and the browser menu closed for that click; the ContextMenu key and Shift+F10 open the menu without calling it. |
| `onHidden` | `(() => void)` | - | Callback fired once the menu has closed and its panel has faded out. A close that a reopening interrupts fires none. |
| `onHide` | `(() => void)` | - | Callback fired when the menu closes. It cannot cancel the close. |
| `onShow` | `(() => void)` | - | Callback fired when a context menu gesture opens the menu. A gesture in the area outside the open menu closes it first, so `onHide` comes before, and `onHidden` too when the panel has no transition. It cannot cancel the open. |
| `onShown` | `(() => void)` | - | Callback fired once the menu has opened and its panel has faded in. An opening that a close interrupts fires none. |
| `placement` | `'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end' \| string` | `bottom-start` | Where the panel opens relative to the pointer. It flips when that side of the viewport is short, and a logical `start` or `end` side resolves to the side the writing direction puts it on. |
| `portal` | `boolean` | `false` | Renders the panel through a portal. |

The menu itself is a [`<CMenuContent>`](https://coreui.io/react/docs/components/menu/api/#cmenucontent) with the same items, headers, dividers and submenus as a [Menu](https://coreui.io/react/docs/components/menu/api/).

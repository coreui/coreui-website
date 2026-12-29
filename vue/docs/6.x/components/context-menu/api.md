# Vue Context Menu Component API

> Explore the API reference for the Vue Context Menu component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CContextMenu

```jsx
import { CContextMenu } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaBackLabel` | `string` | `'Back to {label}'` | The accessible name of the back item a submenu shows when it opens in place of its parent. `{label}` is the name of the level it returns to. |
| `ariaMenuLabel` | `string` | `'Context menu'` | The accessible name of the menu panel. A context menu has no button to take its name from. |
| `autoClose` | `boolean \| 'inside' \| 'outside'` | `true` | Configures the auto close behavior: - `true` — closes on a click inside or outside the menu, - `'inside'` — closes on a click inside the menu only, - `'outside'` — closes on a click outside the menu only, - `false` — closes only on the Escape key. |
| `backLabel` | `string` | `'{label}'` | The text of the back item a submenu shows when it opens in place of its parent. `{label}` is the name of the level it returns to. |
| `container` | `HTMLElement \| (() => HTMLElement) \| string` | `'body'` | The element the panel is rendered into instead of `document.body`. You can pass an HTML element or function that returns a single element. Implies `portal`. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `dark` | `boolean` | - | Renders the panel in the dark theme. |
| `disabled` | `boolean` | - | Keeps the menu closed and lets the browser's own menu through. |
| `loopFocus` | `boolean` | `false` | Moves the focus from the last item to the first on ArrowDown, and from the first to the last on ArrowUp. By default the arrow keys stop at the ends of the list. |
| `offset` | `[number, number]` | `() => [0, 2]` | The distance of the panel from the pointer, as `[skidding, distance]`. |
| `placement` | `string` | `'bottom-start'` | Where the panel opens relative to the pointer. It flips when that side of the viewport is short, and a logical `start` or `end` side resolves to the side the writing direction puts it on. |
| `portal` | `boolean` | - | Renders the panel through a Teleport. |

### Events

| Name | Description |
| --- | --- |
| `hidden` | Callback fired once the menu has closed and its panel has faded out. A close that a reopening interrupts fires none. |
| `hide` | Callback fired when the menu closes. It cannot cancel the close. |
| `show` | Callback fired when a context menu gesture opens the menu. A gesture in the area outside the open menu closes it first, so `hide` comes before, and `hidden` too when the panel has no transition. It cannot cancel the open. |
| `shown` | Callback fired once the menu has opened and its panel has faded in. An opening that a close interrupts fires none. |

The menu itself is a [`<CMenuContent>`](https://coreui.io/vue/docs/components/menu/api/#cmenucontent) with the same items, headers, dividers and submenus as a [Menu](https://coreui.io/vue/docs/components/menu/api/).

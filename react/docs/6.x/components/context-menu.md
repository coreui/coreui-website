# React Context Menu Component

> React Context Menu opens a menu at the pointer on right-click or the keyboard's Menu key - built on the Menu component with the same items, submenus, keyboard navigation and dismissal.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Overview

_Added in 6.0.0._

Context menus replace the browser's native menu on an element with a [Menu](https://coreui.io/react/docs/components/menu/). `<CContextMenu>` renders the trigger area; put the content in it and a `<CMenuContent>` next to it. A right-click (or <kbd>Shift</kbd>+<kbd>F10</kbd> / the <kbd>Menu</kbd> key when the focus is in the area) opens the menu at the pointer, and every menu feature - items, icons, dividers, headers, submenus and the keyboard navigation - works unchanged.

```html
import React from 'react'
import { CContextMenu, CMenuContent, CMenuDivider, CMenuItem } from '@coreui/react-pro'

export const ContextMenuExample = () => {
  return (
    <CContextMenu
      aria-label="Document"
      ariaMenuLabel="Edit"
      className="border rounded-3 p-6 text-center fg-2"
      role="region"
      tabIndex={0}
    >
      Right-click anywhere in this area
      <CMenuContent>
        <CMenuItem>Copy</CMenuItem>
        <CMenuItem>Cut</CMenuItem>
        <CMenuItem>Paste</CMenuItem>
        <CMenuDivider />
        <CMenuItem className="theme-danger">Delete</CMenuItem>
      </CMenuContent>
    </CContextMenu>
  )
}
```

Context menus are built on a third party library, [Floating UI](https://floating-ui.com/), which keeps the menu inside the viewport: it flips above the pointer near the bottom edge and shifts sideways near the right one.

## Examples

### Submenus

Submenus work as in [Menu](https://coreui.io/react/docs/components/menu/#submenus): a `<CSubmenu>` takes the trigger label in `toggler` and the items as its children. On a narrow viewport they open in place of their parent, see [Stacked submenus](https://coreui.io/react/docs/components/menu/#stacked-submenus); the back item of the first level takes the name of the menu (`ariaMenuLabel`, `'Context menu'` by default), and `backLabel` and `ariaBackLabel` set its texts.

```html
import React from 'react'
import { CContextMenu, CMenuContent, CMenuDivider, CMenuItem, CSubmenu } from '@coreui/react-pro'

export const ContextMenuSubmenusExample = () => {
  return (
    <CContextMenu
      aria-label="Folder"
      ariaMenuLabel="Folder actions"
      className="border rounded-3 p-6 text-center fg-2"
      role="region"
      tabIndex={0}
    >
      Right-click to see the submenus
      <CMenuContent>
        <CSubmenu toggler="New">
          <CMenuItem>Folder</CMenuItem>
          <CMenuItem>Text document</CMenuItem>
          <CMenuItem>Spreadsheet</CMenuItem>
        </CSubmenu>
        <CSubmenu toggler="Sort by">
          <CMenuItem>Name</CMenuItem>
          <CMenuItem>Date modified</CMenuItem>
          <CMenuItem>Size</CMenuItem>
        </CSubmenu>
        <CMenuDivider />
        <CMenuItem>Refresh</CMenuItem>
      </CMenuContent>
    </CContextMenu>
  )
}
```

### One menu for many rows

A context menu belongs to the `<CContextMenu>` area and opens for right-clicks anywhere inside it. Wrap the container - a table, a list, a file grid - rather than every row, and keep track of the row the menu is for. The example below remembers the last row that took the focus or a right-click, in its `onFocus` and `onContextMenu` handlers; the right-click then bubbles to the area, which opens the menu. The rows carry `tabIndex={0}`, so keyboard users move to a row with <kbd>Tab</kbd> and open the menu for it with <kbd>Shift</kbd>+<kbd>F10</kbd> or the <kbd>Menu</kbd> key; with the focus on the area itself, the keys open it for the last row. The area carries `tabIndex={-1}`: it is not a <kbd>Tab</kbd> stop of its own, but it can take the focus back when the menu closes and no row had the focus when it opened. One menu, one component, no matter how many rows.

```html
import React, { useState } from 'react'
import {
  CContextMenu,
  CMenuContent,
  CMenuDivider,
  CMenuHeader,
  CMenuItem,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react-pro'

const files = [
  { name: 'Quarterly report.pdf', modified: '2 hours ago', size: '1.2 MB' },
  { name: 'Logo.svg', modified: 'Yesterday', size: '24 KB' },
  { name: 'Notes.txt', modified: '3 days ago', size: '2 KB' },
]

export const ContextMenuTableExample = () => {
  const [selected, setSelected] = useState<string>()

  return (
    <CContextMenu aria-label="Files" role="region" tabIndex={-1}>
      <CTable hover>
        <CTableHead onContextMenu={(event) => event.preventDefault()}>
          <CTableRow>
            <CTableHeaderCell scope="col">Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Modified</CTableHeaderCell>
            <CTableHeaderCell scope="col">Size</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {files.map((file) => (
            <CTableRow
              key={file.name}
              tabIndex={0}
              onContextMenu={() => setSelected(file.name)}
              onFocus={() => setSelected(file.name)}
            >
              <CTableDataCell>{file.name}</CTableDataCell>
              <CTableDataCell>{file.modified}</CTableDataCell>
              <CTableDataCell>{file.size}</CTableDataCell>
            </CTableRow>
          ))}
        </CTableBody>
      </CTable>
      <CMenuContent aria-labelledby="contextMenuTableHeader">
        <CMenuHeader id="contextMenuTableHeader">{selected ?? 'File'}</CMenuHeader>
        <CMenuItem>Open</CMenuItem>
        <CMenuItem>Rename</CMenuItem>
        <CMenuItem>Download</CMenuItem>
        <CMenuDivider />
        <CMenuItem className="theme-danger">Delete</CMenuItem>
      </CMenuContent>
    </CContextMenu>
  )
}
```

A handler that calls `preventDefault()` keeps the menu closed and the browser's own menu away too - the right-click on the header row above opens nothing, and closes the menu if it was open. A right-click on another row while the menu is open closes it and opens it again for that row: `onHide` runs before the row's handler and `onShow` after it. `onHidden` does not run, because the new opening interrupts the fade-out; without a transition, as with reduced motion, it runs right after `onHide`.

### Container

The menu is positioned with `position: fixed` at the pointer, so it escapes ancestors with `overflow: hidden` on its own. A `transform`, `filter` or `contain` on an ancestor turns that ancestor into the containing block for fixed elements and the menu drifts; render it through a portal with `portal` (or `container`) in that case.

```html
import React from 'react'
import { CContextMenu, CMenuContent, CMenuItem } from '@coreui/react-pro'

export const ContextMenuContainerExample = () => {
  return (
    <CContextMenu
      aria-label="Transformed container"
      className="border rounded-3 p-6 text-center fg-2 overflow-hidden"
      portal
      role="region"
      style={{ transform: 'translateZ(0)' }}
      tabIndex={0}
    >
      Right-click inside a transformed, clipping container
      <CMenuContent>
        <CMenuItem>Still in the viewport</CMenuItem>
        <CMenuItem>Another action</CMenuItem>
      </CMenuContent>
    </CContextMenu>
  )
}
```

## Accessibility

`<CContextMenu>` renders the menu semantics itself, so the `<CMenuContent>` inside it needs no `role`: the panel gets `role="menu"` and `tabIndex={-1}` (a `role` you pass on it is ignored), each `<CMenuItem>` `role="menuitem"` and `tabIndex={-1}`, each `<CMenuHeader>` and `<CSubmenu>` wrapper `role="none"`, and each submenu panel `role="menu"` with `aria-labelledby` pointing at its trigger, which carries `role="menuitem"`, `aria-haspopup="menu"` and `aria-expanded`. A submenu panel open in place of its parent gets `role="none"` and no label instead, so its items are items of the panel menu, and becomes a `role="menu"` again when it closes. Items are out of the Tab order, so a field inside the panel cannot be reached; keep forms out of a context menu.

`ariaMenuLabel` names the panel, `'Context menu'` by default, and the component renders it as `aria-label`. Set it to what the menu acts on, or give `<CMenuContent>` an `aria-labelledby`, as the [table example](#one-menu-for-many-rows) does with its header. Headers inside the panel are decoration for screen readers, which move from item to item, so anything a user needs goes into the item names or the panel's name.

The component renders nothing on the trigger area beyond what you pass. Give it a role and a name (`role="region"` and `aria-label` in the examples above), give a non-interactive area `tabIndex={0}` so keyboard users can reach it, or `tabIndex={-1}` when the elements inside it take the focus, as the rows of the [table example](#one-menu-for-many-rows) do, and describe the gesture somewhere nearby - nothing in the markup announces that an element has a context menu.

Three gestures open the menu: a right-click (or a long-press on touch devices that dispatch `contextmenu`), and, with the focus in the area, <kbd>Shift</kbd>+<kbd>F10</kbd> or the <kbd>Menu</kbd> key, which open the menu at the centre of the visible part of the element that has the focus, or of the area when that element is out of view. <kbd>Shift</kbd>+<kbd>F10</kbd> is the Windows convention the [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) adopt for opening a context menu from the keyboard; the component handles the keys itself, so they work on macOS too, where no system shortcut exists and browsers never turn them into a `contextmenu` event. On Apple keyboards the function keys default to their media actions, so the shortcut is <kbd>Fn</kbd>+<kbd>Shift</kbd>+<kbd>F10</kbd> unless the system is set to use them as standard function keys.

Opening from the keyboard moves focus to the first item; a right-click moves it to the panel, and the arrow keys go on from there. While focus is in the menu, <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> do nothing, as in a native context menu. <kbd>Esc</kbd> closes the menu, also while focus is still on the area, and when the menu closes with the focus in it or on no element, the focus goes back to the element in the area that had it when the menu opened, such as a row, a field or a button in the open shadow root of a web component, and to the area itself when the focus was outside it. When that element can no longer take it, the focus goes to the web component in the area that contains it, if that component takes the focus, and otherwise to the area. Opening it closes the other open menus, pickers and combobox panels, as [opening a menu](https://coreui.io/react/docs/components/menu/#auto-close-behavior) does.

### Keyboard support
| Key | Action |
| --- | --- |
| <kbd>Shift</kbd>+<kbd>F10</kbd>, <kbd>Menu</kbd> | Open the context menu at the centre of the visible part of the focused element, with focus on the first item (<kbd>Fn</kbd>+<kbd>Shift</kbd>+<kbd>F10</kbd> on Apple keyboards) |
| `↓` / `↑` | Navigate to next/previous menu item, stopping at the ends of the list unless `loopFocus` is set |
| `→` | Enter submenu (or `←` in RTL) |
| `←` | Exit submenu and return to parent (or `→` in RTL) |
| `Enter` / `Space` | Activate focused item or open submenu |
| `Esc` | In a submenu, close only that submenu and return focus to its trigger; elsewhere, close the menu and return focus as described above. With focus on the area, close the menu |
| `Home` / `End` | Jump to first/last menu item |
| `Tab` / `Shift`+`Tab` | Nothing while focus is in the menu |

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CContextMenu /&gt;](./api/#ccontextmenu)
- [&lt;CMenuContent /&gt;](https://coreui.io/react/docs/components/menu/api/#cmenucontent)
- [&lt;CMenuItem /&gt;](https://coreui.io/react/docs/components/menu/api/#cmenuitem)
- [&lt;CSubmenu /&gt;](https://coreui.io/react/docs/components/menu/api/#csubmenu)

# React Accordion Component API

> Explore the API reference for the React Accordion component and discover how to effectively utilize its props for customization.

## CAccordion

```jsx
import { CAccordion } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activeItemKey` | `CAccordionItemKey` | - | Sets the initially open items when the component mounts. |
| `alwaysOpen` | `boolean` | - | Make accordion items stay open when another item is opened |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `defaultValue` | `CAccordionItemKey[]` | - | The keys of the items open when the component mounts. After initialization, the component manages the open items internally. Use it for uncontrolled usage. |
| `flush` | `boolean` | - | Removes the default background-color, some borders, and some rounded corners to render accordions edge-to-edge with their parent container. |
| `gap` | `boolean` | - | Spaces the items apart and gives each one a full border radius, so the accordion reads as a stack of cards. |
| `multiple` | `boolean` | - | Lets more than one item be open at the same time. Without it the items share a `name`, and the browser keeps a single one open. |
| `onChange` | `((value: CAccordionItemKey[]) => void)` | - | Callback fired when the user opens or closes an item, with the keys that would then be open. - In controlled mode (`value` provided), you must update `value` yourself based on the keys received; leaving it unchanged keeps the items as they are. - In uncontrolled mode, this callback is called after the internal state updates. |
| `size` | `"sm"` | - | Tighten padding, radius and font size for a more compact accordion. |
| `theme` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'inverse' \| string` | - | Tint the open item with one of CoreUI’s themed colors. Closed items are untouched, so the theme marks what is currently expanded rather than recoloring the whole control. |
| `value` | `CAccordionItemKey[]` | - | The keys of the open items. When provided, the component operates in a controlled mode: update the value yourself from `onChange`. Without `multiple` only the last key is open, since the HTML Standard forbids leaving more than one open item in a `name` group. |

## CAccordionBody

```jsx
import { CAccordionBody } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CAccordionHeader

```jsx
import { CAccordionHeader } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |

## CAccordionItem

```jsx
import { CAccordionItem } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `id` | `string` | - | The id global attribute defines an identifier (ID) that must be unique in the whole document. |
| `itemKey` | `string \| number` | - | Item key. |
| `onHidden` | `(() => void)` | - | Callback fired when the item has finished closing. |
| `onHide` | `(() => void)` | - | Callback fired when the item starts closing, before its panel moves. |
| `onShow` | `(() => void)` | - | Callback fired when the item starts opening, before its panel moves. |
| `onShown` | `(() => void)` | - | Callback fired when the item has finished opening. |

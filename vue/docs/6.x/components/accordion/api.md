# Vue Accordion Component API

> Explore the API reference for the Vue Accordion component and discover how to effectively utilize its props for customization.

## CAccordion

```jsx
import { CAccordion } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activeItemKey` | `CAccordionItemKey` | `undefined` | The key of the open item, followed whenever you change it. |
| `alwaysOpen` | `boolean` | - | Make accordion items stay open when another item is opened |
| `flush` | `boolean` | - | Removes the default background-color, some borders, and some rounded corners to render accordions edge-to-edge with their parent container. |
| `gap` | `boolean` | - | Spaces the items apart and gives each one a full border radius, so the accordion reads as a stack of cards. |
| `modelValue` | `CAccordionItemKey[]` | `undefined` | The keys of the open items. Bind it with `v-model` to hand control to the parent; passed one-way it is followed whenever you change it, and the accordion keeps managing itself in between. Without `multiple` only the last key is open, since the HTML Standard forbids leaving more than one open item in a `name` group. |
| `multiple` | `boolean` | - | Lets more than one item be open at the same time. Without it the items share a `name`, and the browser keeps a single one open. |
| `size` | `string` | - | Tighten padding, radius and font size for a more compact accordion. |
| `theme` | `Color` | - | Tint the open item with one of CoreUI’s themed colors. Closed items are untouched, so the theme marks what is currently expanded rather than recoloring the whole control. |

### Events

| Name | Description |
| --- | --- |
| `change` | Callback fired when the user opens or closes an item, with the keys that would then be open. - When the accordion is bound with `v-model`, you must update it yourself based on the keys received; leaving it unchanged keeps the items as they are. - Otherwise this callback is called after the internal state updates. |
| `update:modelValue` | Emit the keys that would be open to support the `v-model` binding. |

## CAccordionBody

```jsx
import { CAccordionBody } from '@coreui/vue'
```

## CAccordionHeader

```jsx
import { CAccordionHeader } from '@coreui/vue'
```

## CAccordionItem

```jsx
import { CAccordionItem } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | - | The id global attribute defines an identifier (ID) that must be unique in the whole document. |
| `itemKey` | `[Number, String] as (NumberConstructor \| StringConstructor)[]` | `undefined` | The item key. |

### Events

| Name | Description |
| --- | --- |
| `hidden` | Callback fired when the item has finished closing. |
| `hide` | Callback fired when the item starts closing, before its panel moves. |
| `show` | Callback fired when the item starts opening, before its panel moves. |
| `shown` | Callback fired when the item has finished opening. |

# Vue Chip Component API

> Explore the API reference for the Vue Chip component and discover how to effectively utilize its props for customization.

## CChip

```jsx
import { CChip } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaRemoveLabel` | `string \| ((label: string) => string)` | `undefined` | Names the remove button with the chip's text: a string has `{label}` replaced by it, or gets it appended when there is no `{label}` (`Remove Vue`); a function receives the text and returns the whole name. The text is the chip's text content, else its `value`. Defaults to `undefined` so a chip can override the value inherited from a `CChipSet`; falls back to `'Remove'`. |
| `as` | `string` | `'span'` | Component used for the root node. Either a string to use a HTML element or a component. |
| `clickable` | `boolean` | - | Enables interactive hover styling and pointer cursor. |
| `color` | `Color` | - | Sets the color context of the component to one of CoreUI's themed colors. |
| `disabled` | `boolean` | `undefined` | Toggle the disabled state for the component. Defaults to `undefined` so a chip can override the value inherited from a `CChipSet` (including turning it off). Inside a disabled fieldset or `CFieldset` a chip input or chip filter still refuses its changes. |
| `filter` | `boolean` | `undefined` | Turns the component into a filter chip. A filter chip is selectable and shows a leading check icon while selected. Ignored inside a `CChipSet`, `CChipInput` or `CChipFilter`. |
| `removable` | `boolean` | `undefined` | Displays a remove button inside the component. Ignored on a selectable chip and on a chip rendered as `button` or `a`. Inside a `CChipSet` or `CChipInput` it can only turn the button of one chip off. |
| `removeIcon` | `string\|object` | `undefined` | Replaces the default remove icon with a custom icon node. |
| `selectable` | `boolean` | `undefined` | Enables selectable behavior and keyboard toggle support. Ignored inside a `CChipSet`, `CChipInput` or `CChipFilter`. |
| `selected` | `boolean` | `undefined` | The selected state of a selectable component. Bound with `v-model:selected` a click asks your page for the new state; passed one-way the chip toggles from there until you pass a new one. Inside a `CChipFilter` a chip with a `value` takes its state from the filter. Inside a `CChipSet` or `CChipInput` it is ignored. On a non-selectable chip it only renders the `active` class. |
| `selectedIcon` | `string\|object` | `undefined` | Replaces the default selected icon shown by a filter chip with a custom icon node. |
| `size` | `string` | - | Size the component small or large. |
| `theme` | `Color` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `value` | `string` | `undefined` | Sets the value associated with the component, used by `CChipSet`, `CChipInput` and `CChipFilter` to track it. |
| `variant` | `string` | - | Set the button variant to an outlined style. |

### Events

| Name | Description |
| --- | --- |
| `click` | Event called when the user clicks on the component. |
| `deselect` | Event called when the component becomes deselected. |
| `keydown` | Event called when the user presses a key. |
| `remove` | Event called when the component requests removal. |
| `select` | Event called when the component becomes selected. |
| `selected-change` | Event called when the selected state changes. |
| `update:selected` | Event emitted when a click or a key toggles the selected state of a standalone chip. Bound with `v-model:selected`, it asks your page for the new state. |

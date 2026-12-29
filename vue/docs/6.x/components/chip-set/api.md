# Vue Chip Set Component API

> Explore the API reference for the Vue Chip Set component and discover how to effectively utilize its props for customization.

## CChipSet

```jsx
import { CChipSet } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaAddedAnnouncement` | `string \| ((labels: string[]) => string)` | `'added'` | Sets the wording announced when chips are added: a word that follows their labels, joined with commas, or a function that receives the labels and returns the whole message. |
| `ariaRemovedAnnouncement` | `string \| ((labels: string[]) => string)` | `'removed'` | Sets the wording announced when chips are removed: a word that follows their labels, joined with commas, or a function that receives the labels and returns the whole message. |
| `ariaRemoveLabel` | `string \| ((label: string) => string)` | `undefined` | Names the remove button of every chip with the chip's text: a string has `{label}` replaced by it, or gets it appended when there is no `{label}` (`Remove Vue`); a function receives the text and returns the whole name. |
| `as` | `string` | `'div'` | Component used for the root node. Either a string to use a HTML element or a component. |
| `chips` | `(string \| CChipSetItem)[]` | `undefined` | Renders chips from data instead of the default slot. Each item is a string or an object with a `value`, an optional `label`, and any `CChip` props. The slot is used when this is omitted. Bound with `v-model:chips` a removal asks your page for the chips left; passed one-way the set drops the chip itself until you pass new chips. |
| `disabled` | `boolean` | - | Disables every chip rendered by the component. |
| `removable` | `boolean` | - | Displays a remove button on every chip rendered by the component. |
| `removeIcon` | `string\|object` | `undefined` | Replaces the default remove icon on every chip with a custom icon node. |
| `typeahead` | `boolean` | `true` | Moves focus to the chip whose label starts with the typed characters. |

### Events

| Name | Description |
| --- | --- |
| `remove` | Event occurs when a chip requests removal, with its value. |
| `update:chips` | Emit the chips without the removed one (for `v-model:chips`). |

# React Chip Set Component API

> Explore the API reference for the React Chip Set component to group chips, remove them, and move between them with the keyboard.

## CChipSet

```jsx
import { CChipSet } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaAddedAnnouncement` | `string \| ((labels: string[]) => string)` | `'added'` | Sets the wording announced when chips are added: a word that follows their labels, joined with commas, or a function that receives the labels and returns the whole message. |
| `ariaRemovedAnnouncement` | `string \| ((labels: string[]) => string)` | `'removed'` | Sets the wording announced when chips are removed: a word that follows their labels, joined with commas, or a function that receives the labels and returns the whole message. |
| `ariaRemoveLabel` | `string \| ((label: string) => string)` | - | Names the remove button of every chip with the chip's text: a string has `{label}` replaced by it, or gets it appended when there is no `{label}` (`Remove React`); a function receives the text and returns the whole name. |
| `as` | `(ElementType & "symbol") \| (ElementType & "object") \| (ElementType & "div") \| (ElementType & "slot") \| (ElementType & "style") \| ... 175 more ...` | `div` | Specifies the root element or custom component used by the React Chip Set component. |
| `chips` | `(string \| CChipSetItem)[]` | - | Renders chips from data instead of children. Each item is a string or an object with a `value`, an optional `label`, and any `CChip` props. Children are used when this is omitted. |
| `className` | `string` | - | Adds custom classes to the React Chip Set root element. |
| `defaultChips` | `(string \| CChipSetItem)[]` | - | Sets the initial uncontrolled chips. In this mode the React Chip Set component owns the list and removes chips itself; use `chips` (with `onRemove`) for a controlled list. |
| `disabled` | `boolean` | - | Disables every chip rendered by the React Chip Set component. |
| `onRemove` | `((value: string) => void)` | - | Callback fired when a chip requests removal. The chips are controlled by their rendered children, so remove the chip from your data in response. |
| `removable` | `boolean` | - | Displays a remove button on every chip rendered by the React Chip Set component, which then exposes them as a grid. |
| `removeIcon` | `ReactNode` | - | Replaces the default remove icon on every chip with a custom icon node. |
| `typeahead` | `boolean` | `true` | Moves focus to the chip whose label starts with the typed characters. |

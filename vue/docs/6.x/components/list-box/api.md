# Vue List Box Component API

> Explore the API reference for the Vue List Box component and discover how to effectively utilize its props for customization.

## CListBox

```jsx
import { CListBox } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `string \| null` | `undefined` | The highlighted value. Bound with `v-model:active` a move asks your page for the new value; passed one-way the list highlights it and moves from there until you pass a new one. |
| `activeDescendant` | `HTMLElement \| string` | - | The field that keeps the focus, as an element or a CSS selector. The list box then drops the roving `tabindex`, takes the list out of the Tab order, keeps the focus in the field when anything in the list box but an input, a select, a textarea or an editable element is pressed, moves it there on a press with the main mouse button while the focus is elsewhere, keeps `aria-activedescendant` and `aria-controls` on the field, and handles the keyboard there — an input and a list box become a combobox. |
| `ariaLabel` | `string` | - | A string that provides an accessible name for the list box. Screen readers announce it before the options. |
| `ariaLabelledby` | `string` | - | The id of the element that names the list box. Screen readers announce it before the options. |
| `ariaSearchLabel` | `string` | `'Search options'` | A string that provides an accessible name for the search field. |
| `counter` | `boolean` | - | Puts a `selectedLabel` counter at the end of the header, counting the selection among the options on screen — the same set the select-all button works on. The header is rendered for it when nothing else fills one. |
| `disabled` | `boolean` | - | Turns the whole list box off: nothing is selectable, the keyboard does nothing and `aria-disabled` is written on the list. |
| `emptyLabel` | `string` | `'No results found'` | The text of the row below the options, a live region with `role="status"` that stays on the page: it holds this text while none of the options is left to navigate and `loading` is not set, and is empty otherwise. In the panel of a picker the row has no role and the text is announced instead. An empty string leaves the row out. |
| `indicator` | `ListBoxIndicator` | `'none'` | Renders a checkbox in every option, so a multiple selection reads as a list of checkboxes. The select-all option shows the indeterminate state while only part of the list is selected. |
| `loading` | `boolean` | - | Covers the wait: it writes `aria-busy` on the options, shows a row with a spinner and `loadingLabel` below them, announces that text when the wait starts or the list shows up waiting, and holds the empty state back. The options stay usable. An entry request whose option is not listed yet waits until it is. |
| `loadingLabel` | `string` | `'Loading…'` | Text of the loading row, announced to screen readers when the list starts loading on the page or shows up loading. |
| `options` | `(ListBoxOption \| ListBoxGroup)[]` | - | The options to render, a group of options as `{ label, options, disabled }`. Every option renders as a `<CListBoxOption>` that takes its id, `disabled` and `hidden` from `options` and shows its `label`; the `options` slot replaces that content, called with `option` and with `index` counting the options in order through the groups, and the `options-groups` slot renders the label of a group from `option`. The data is the whole model: the navigation, the typeahead, the selection, the counter and the empty state work on every option of it, also on those the virtual scroller does not render. An empty array is an empty list. |
| `optionsId` | `string` | `undefined` | The id of the element carrying `role="listbox"`, so a field outside the list box can point its `aria-controls` at it. Generated when left out. |
| `optionsMaxHeight` | `number\|string` | `'auto'` | Caps the height of the options list and scrolls it past that, in pixels or as a CSS length. |
| `query` | `string \| null` | `undefined` | The filter the list runs on, when the field that drives it is yours. A non-matching option is hidden rather than removed, so the arrows skip it and the selection survives; `null` clears the filter. |
| `search` | `boolean \| 'external'` | `false` | Puts a search field above the options. It hides the options that do not match, so the arrows skip them, the empty state takes over and the select-all button takes only what is left on screen — the selection itself survives filtering. With `'external'` nothing is hidden here: every keystroke is reported through the `search` event and the answer arrives as new `options`. |
| `searchNormalize` | `boolean` | - | Compares both sides of the filter without their diacritics, so `zoe` matches `Zoë`. It normalizes to `NFD` and drops the combining diacritics, which leaves the labels themselves untouched — only the comparison changes. |
| `searchPlaceholder` | `string` | `'Search'` | Placeholder of the search field. |
| `sectionsSelectable` | `boolean` | - | Turns every section label into a tri-state button that takes or drops the section's visible options at once. Only in the `multiple` mode; the label joins the arrow order in front of the options it stands for. |
| `selected` | `string \| string[] \| null` | `undefined` | The selected values. Bound with `v-model:selected` a change asks your page for the new values; passed one-way the list selects from there until you pass new values. In the `single` mode only the first one is taken. A disabled value is taken too: disabled keeps the user out, not your code. |
| `selectedLabel` | `CountLabel` | `() => defaultSelectedLabel` | The header's count text. A function `(count, total) => string`, or a string in which `{count}` and `{total}` are replaced. |
| `selectionLimit` | `number \| null` | `undefined` | The number of options the selection stops at, in the `multiple` mode. Once it is reached every further selection is refused and reported through the `selectionLimit` event; deselecting always works and no option is disabled. |
| `selectionMode` | `ListBoxSelectionMode` | `'single'` | How many options can be selected at once. With `none` nothing is ever selected and activating an option fires `action` instead. |
| `total` | `number` | - | Sets `{total}` of `selectedLabel`. Leave it out to count the options in the list; with external search give the number of records. |
| `translucent` | `boolean` | - | Renders the list box on a translucent background. |
| `typeahead` | `boolean` | `true` | Move the highlight to the option matching what the user types. The buffer resets after 1000 ms. |
| `virtualScroller` | `boolean` | - | Renders the options through a virtual scroller, so a long list costs only the rows on screen. With `options`, the keyboard, the typeahead and the selection still work on every option: the scroller keeps the active option in the DOM, scrolls to it when it changes, and gives every rendered option `aria-posinset` and `aria-setsize` within the whole list; options the search hides are left out of the rows. With options in the default slot, the scroller only windows them: the list box then knows only the rendered ones, so navigation and selection reach the window alone. |
| `visibleItems` | `number` | `10` | The number of rows the virtual scroller keeps on screen. |

### Events

| Name | Description |
| --- | --- |
| `action` | Callback fired when the user activates an option with a click or `Enter` in every mode, or with `Space` in `single` and `multiple`, also when the option is already selected; before the selection it causes. A link fires it once, from its click. A `Shift` or `Ctrl` click in `multiple` does not fire it. |
| `activeChange` | Callback fired when the highlight moves, and with `null` when the highlighted option is hidden, disabled or no longer listed. |
| `search` | Callback fired when the search field changes. In the `'external'` search mode it is the only report the component makes — nothing is hidden here. |
| `selectedChange` | Callback fired when the selection changes. |
| `selectionLimit` | Callback fired when a selection is refused because the selection limit is reached. It fires once per interaction with the first refused value. |
| `update:active` | Emit the highlighted value to support the `v-model:active` binding. |
| `update:selected` | Emit the selected values to support the `v-model:selected` binding. |

## CListBoxHeader

```jsx
import { CListBoxHeader } from '@coreui/vue-pro'
```

## CListBoxOption

```jsx
import { CListBoxOption } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `description` | `string` | - | The second line of the option. Typeahead then matches the label alone, so typing skips the description. |
| `disabled` | `boolean` | - | Takes the option out of the keyboard order and out of every selection method. |
| `hidden` | `boolean` | - | Takes the option out of the navigation without touching the selection — this is how a filtered list keeps what the user already picked. |
| `href` | `string` | - | The href attribute specifies the URL of the page the option goes to. The option is rendered as a link, navigates on click and on Enter, and fires `action` on the way out. |
| `textValue` | `string` | - | The text typeahead matches. Defaults to the option's label. |
| `value` | `string` | - | The value the option carries. It is what the selection reports and what the methods take, so an option can be hidden or re-rendered without disturbing the selection. Defaults to the option's text. |

## CListBoxSection

```jsx
import { CListBoxSection } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | - | Disables every option in the section. |
| `label` | `string` | - | The name of the group, rendered above its options and announced with them. |

## CListBoxSelectAll

```jsx
import { CListBoxSelectAll } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `indeterminate` | `boolean` | `undefined` | Shows the button in the partial state. Read only together with `selected`, and ignored while `selected` is `true`. |
| `selected` | `boolean` | `undefined` | Whether everything the button stands for is selected. When set, the button renders that state and leaves the acting to the `toggle` event — the scope it works on is then yours to define. |

### Events

| Name | Description |
| --- | --- |
| `toggle` | Callback fired when the button is pressed. The value is the state the button asks for. |

## CListBoxSubtitle

```jsx
import { CListBoxSubtitle } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'div'` | Component used for the root node. Either a string to use a HTML element or a component. |

## CListBoxTitle

```jsx
import { CListBoxTitle } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'div'` | Component used for the root node. Either a string to use a HTML element or a component. |

# React Chip Set Component

> React Chip Set component groups static or removable chips into an accessible, keyboard-navigable container.

## Overview

The CoreUI **React Chip Set component** groups multiple [chips](https://coreui.io/react/docs/components/chip/) into a single container. Without options it presents static labels as a list. With `removable` it manages roving focus, keyboard navigation and the focus after a removal for everything that spans the group:

- Arrow-key navigation between chips, with `Home`/`End` jumping to the edges.
- Moving focus to a neighboring chip, or to the set once no enabled chip is left, when the focused chip is removed.
- A flexible, wrapping layout with a configurable gap.

The chip set forwards `removable`, `disabled`, `removeIcon`, and `ariaRemoveLabel` to every chip it manages, so you set them once on the set. A chip can turn removal off with `removable={false}`, but it cannot turn it on in a set without `removable`. Each `CChip` is identified by its `value` prop.

To let people choose from a list, use [`CChipFilter`](https://coreui.io/react/docs/forms/chip-filter/). To let them type values, use [`CChipInput`](https://coreui.io/react/docs/forms/chip-input/).

## Basic chip set

Pass a `chips` array to render the chips from data. Each item is a string or an object with a `value`, an optional `label`, and any `CChip` props (so per-chip overrides work).

```html
import React from 'react'
import { CChipSet } from '@coreui/react'

export const ChipSetExample = () => {
  return <CChipSet chips={['Apple', 'Banana', 'Cherry', 'Date']} />
}
```

You can also compose `CChip` children instead of passing `chips`:

```jsx
<CChipSet>
  <CChip value="apple">Apple</CChip>
  <CChip value="banana">Banana</CChip>
  <CChip value="cherry">Cherry</CChip>
  <CChip value="date">Date</CChip>
</CChipSet>
```

## Removable chips

Set `removable` to add a remove button to every chip and expose the set as a grid. When the focused chip is removed, focus moves to a neighboring chip. Once no enabled chip is left, focus moves to the set itself, which holds `tabIndex={-1}` until focus leaves it, and the set becomes a group.

```html
import React from 'react'
import { CChipSet } from '@coreui/react'

export const ChipSetRemovableExample = () => {
  return (
    <CChipSet
      aria-label="Applied filters"
      removable
      defaultChips={[
        { value: 'filter-one', label: 'Filter one' },
        { value: 'filter-two', label: 'Filter two' },
        { value: 'filter-three', label: 'Filter three', disabled: true },
      ]}
    />
  )
}
```

## Controlled and uncontrolled

The chip list works either way, and the prop you reach for is what picks the mode.

| | prop | who owns the list |
| --- | --- | --- |
| Uncontrolled | `defaultChips` | the set, from that starting point |
| Controlled | `chips` | your component |

`onRemove` fires in **both** modes with the value of the chip that was removed — so you can watch the list without taking it over.

### Uncontrolled

With `defaultChips` the set keeps the list and removes chips for you, as the removable example above does.

```jsx
<CChipSet removable defaultChips={['Apple', 'Banana', 'Cherry']} />
```

### Controlled

Pass `chips` and the set renders exactly what you pass — a remove button only fires `onRemove`. Drop the chip from your data there, or nothing disappears.

```jsx
const [chips, setChips] = useState(['Apple', 'Banana', 'Cherry'])

return (
  <CChipSet
    removable
    chips={chips}
    onRemove={(value) => setChips((prev) => prev.filter((chip) => chip !== value))}
  />
)
```

## Accessibility

- The chip set manages roving focus, so the arrow keys move focus between chips rather than relying on the browser's default tab order.
- Add a descriptive `aria-label` to the chip set when the group has a meaningful role (e.g., "Applied filters").
- A set of static chips is a `role="list"` of `role="listitem"` chips, with no role while empty.
- A `removable` set is a `role="grid"`: each chip is a `role="gridcell"` inside a `.chip-row` with `role="row"`, and it holds a real remove button named with `ariaRemoveLabel`. With no chip able to take focus the set is a `role="group"`. See the [Chip](https://coreui.io/react/docs/components/chip/) accessibility notes.
- Adding and removing chips is announced through [`announce()`](https://coreui.io/react/docs/accessibility/screen-readers/#announcing-messages) in the live region of the page, or of the modal dialog around the set, one message per update: the labels of the chips the set did not hold before, or else of the chips it no longer holds, joined with commas as in `Vue, Svelte added`, and nothing while the set is hidden; customize the wording with the `ariaAddedAnnouncement` and `ariaRemovedAnnouncement` props. A function in place of the word receives the labels and returns the whole message, so a page can put the word first, agree it with the number of chips or give a count for a long list, as in `(labels) => labels.length > 3 ? labels.length + ' chips added' : labels.join(', ') + ' added'`.

### Keyboard support

When a chip inside a chip set is focused:

| Key | Action |
| --- | --- |
| `Backspace` / `Delete` | Remove the focused chip |
| `ArrowLeft` | Move focus to the previous chip |
| `ArrowRight` | Move focus to the next chip |
| `ArrowUp` / `ArrowDown` | Move focus to the previous or next chip in a `removable` set |
| `Home` | Move focus to the first chip |
| `End` | Move focus to the last chip |
| a printable character | Move focus to the next chip whose label starts with what you typed; repeating a letter moves through the chips that start with it (`typeahead`) |

Disabled chips are skipped while navigating. In right-to-left layouts the arrow keys are mirrored — `ArrowLeft` moves to the next chip and `ArrowRight` to the previous one — while `Home` and `End` always jump to the first and last chip.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CChipSet /&gt;](./api/#cchipset)
- [&lt;CChip /&gt;](https://coreui.io/react/docs/components/chip/api/#cchip)

# Angular Table Directives

> Documentation and examples for opt-in styling of Angular tables.

## Examples

Here's how the most basic `cTable`-based table markup looks in CoreUI.

### Variants

Use contextual classes to color tables, table rows or individual cells.

### Striped rows

Set `striped` to add zebra-striping to any table row within the `tbody`.

### Striped columns

Set `stripedColumns` to add zebra-striping to any table column.

Set `color` to add color variants.

### Hoverable rows

Set `hover` to enable a hover state on table rows within a `tbody`.

Combine hoverable rows with the `striped` variant:

### Active tables

Add `cTableActive` to highlight a table row or cell.

### Bordered tables

Set `bordered` for borders on all sides of the table and cells.

Add [border color utilities](https://coreui.io/bootstrap/docs/utilities/borders/#border-color) to change colors:

### Borderless

Set `borderless` for a table without borders.

### Small tables

Set `small` to make any `cTable` more compact by cutting all cell `padding` in half.

### Vertical alignment

Table cells of `thead` are always aligned to the bottom. Table
cells in `tbody` inherit their alignment from `cTable` and are
aligned to the top by default. Use the align property to re-align
where needed.

### Nesting

Border styles, active styles, and table variants are not inherited by nested tables.

### Table head

As with tables and dark tables, set `cTableColor="light"` or `cTableColor="dark"` on `thead` to make it light or dark gray.

### Table foot

### Captions

A `caption` works like a heading for a table. It helps screen reader users find a table, understand what it's about, and decide whether to read it.

Put the caption at the top of the table with `caption="top"`.

### Responsive tables

#### Always responsive
Responsive tables can be scrolled horizontally.
Set `responsive` to make any table responsive across all viewports.

#### Breakpoint specific
Use `responsive="sm|md|lg|xl|xxl"` to make the table responsive up to a maximum breakpoint.

## API reference

### Table Module

```typescript
import { TableModule, UtilitiesModule } from '@coreui/angular';

@NgModule({
    imports: [
      TableModule,
      UtilitiesModule
    ]
})
export class AppModule { }
```

### cTable
_directive for `table` element_

```jsx
import { TableDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `'bottom' \| 'middle' \| 'top'` | - | Vertical alignment. |
| `borderColor` | `string` | - | Themed border color of the component. |
| `bordered` | `boolean` | `false` | Adds borders on all sides of the table and cells. |
| `borderless` | `boolean` | `false` | Removes borders on all sides of the table and cells. |
| `caption` | `'top'` | - | Puts the `<caption>` on top of the table. |
| `color` | `string` | - | Themed color of the component. |
| `hover` | `boolean` | `false` | Hover state on rows of the table body. |
| `responsive` | `boolean \| Omit<string, 'xs'>` | `undefined` | Responsive table: on all viewports (`true`) or up to a maximum breakpoint. |
| `small` | `boolean` | `false` | Compact table: cell `padding` cut in half. |
| `striped` | `boolean` | `false` | Zebra-striping on rows of the table body. |
| `stripedColumns` | `boolean` | `false` | Zebra-striping on columns. |

### cTableActive
_directive for `tr` or `td` elements_

```jsx
import { TableActiveDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cTableActive` | `boolean` | `false` | Highlights the row or cell. |

### cTableColor
_directive for `table`, `thead`, `th`, `tbody`, `tfoot`, `tr` or `td` elements_

```jsx
import { TableColorDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cTableColor` | `string` | `undefined` | Contextual color of the table, row or cell. |

### cAlign
_directive for `table`, `thead`, `th`, `tbody`, `tfoot`, `tr` or `td` elements_

```jsx
import { AlignDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cAlign` | `Alignment` | `undefined` | Vertical alignment of inline, inline-block, inline-table and table cell elements. |

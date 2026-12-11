# Angular Columns

> Modify Angular columns with options for alignment, ordering, and offsetting, thanks to the flexbox grid system.

## How they work

- **Columns build on the grid's flexbox architecture**. Flexbox lets you change individual columns and
[modify groups of columns at the row level](https://coreui.io/angular/docs/layout/grid#row-columns). You choose how
columns grow, shrink, or otherwise change.

- **When building grid layouts, all content goes in columns**. The CoreUI grid hierarchy goes from
[container](https://coreui.io/angular/docs/layout/containers) to row to column to your content. On rare occasions, you
may combine content and column, but this can have unintended consequences.

- **CoreUI for Angular includes predefined components for creating fast, responsive layouts**.
[Six breakpoints](https://coreui.io/angular/docs/layout/breakpoints) and a dozen columns at each grid tier give you
dozens of ready-made components for your layouts. You can disable them via Sass.

## Alignment
Use flexbox alignment utilities to vertically and horizontally align columns.

### Vertical alignment

### Horizontal alignment

### Column wrapping
If a row holds more than 12 columns, each group of extra columns wraps onto a new line as one unit.

### Column breaks
Breaking columns to a new line in flexbox requires a small hack: add an element with `width: 100%` wherever the
columns should wrap. Normally multiple `c-row`s do this, but not every implementation method can account for this.

You may also apply this break at specific breakpoints with our [responsive display utilities](https://coreui.io/bootstrap/docs/utilities/display/).

## Reordering

### Order props

Use `order="1"` (`first`, `1..5`, `last`) props to control the visual order of your content. They are responsive, so
you can set the order by breakpoint (e.g., `order="{xs: 1, md: 2}"`). They support 1 through 5 across all six grid
tiers.

The responsive props `order="first"` and `order="last"` change the order of an element by applying order: `-1` and
order: `6`, respectively. Their responsive variations look like `order={xs: "last", sm: "first"}`. You can mix these
values with the numbered `1..5` values.

## Offsetting columns
You can offset grid columns in two ways: with our col props `offset="0..12"` (responsive variations:
`offset={md: 2, lg: 3}`), or with our [margin utilities](https://coreui.io/bootstrap/docs/utilities/spacing/). Grid props are
sized to match columns. Margins are more useful for quick layouts with a variable offset width.

### Offset prop
Move columns to the right with `offset={ md: * }` props. They increase the left margin of a column by `*` columns.
For example, `offset={ md: 4 }` moves `.col-md-4` over four columns.

### Margin utilities
Margin utilities like `.me-auto` force sibling columns away from one another.

## Standalone columns
The `c-col` component also works outside a `c-row`, to give an element a specific width. When column components
aren't direct children of a row, their paddings are omitted.

Combine the classes with utilities to create responsive floated images. Wrap the content in a `.clearfix` wrapper to
clear the float if the text is shorter.

## API reference

### Grid Module

```typescript
import { GridModule } from '@coreui/angular';

@NgModule({
    imports: [GridModule,]
})
export class AppModule { }
```

### c-col cCol
_component_ _directive_

```jsx
import { ColComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cCol` | `number \| boolean \| 'auto'` | `false` | The number of columns/offset/order on extra small devices (<576px). |
| `lg` | `number \| boolean \| 'auto'` | `false` | The number of columns/offset/order on large devices (<1200px). |
| `md` | `number \| boolean \| 'auto'` | `false` | The number of columns/offset/order on medium devices (<992px). |
| `offset` | `ColOffsetType` | - | Offset grid columns. |
| `order` | `ColOrderType` | - | Controls the visual order of your columns. Includes support for `1` through `5` across all breakpoints. |
| `sm` | `number \| boolean \| 'auto'` | `false` | The number of columns/offset/order on small devices (<768px). |
| `xl` | `number \| boolean \| 'auto'` | `false` | The number of columns/offset/order on X-Large devices (<1400px). |
| `xs` | `number \| boolean \| 'auto'` | `false` | The number of columns on extra small devices (<576px). |
| `xxl` | `number \| boolean \| 'auto'` | `false` | The number of columns/offset/order on XX-Large devices (≥1400px). |

# Gutters

> Gutters are the gaps between your columns, used to responsively space and align content in the CoreUI for React.js grid system.

## How they work

- **Gutters use native CSS `gap` on the row.** Numbered column widths and offsets account for the horizontal gap. Columns do not add gutter padding, and rows do not use negative margins. Add padding to an inner wrapper when your content needs it, for example inside a column that clips its content with `.text-truncate`, so the focus outline of a link stays visible.

- **Gutters start at `1.5rem` (`24px`) wide.** This allows us to match our grid to the [padding and margin spacers](https://coreui.io/react/docs/utilities/margin/) scale.

- **Gutters can be responsively adjusted.** Use breakpoint-specific gutter props to modify horizontal gutters, vertical gutters, and all gutters.

## Horizontal gutters

`{breakpoint}={{ gutterX: * }}` props can be used to control the horizontal gutter widths. The row stays inside its parent, so larger gutters need neither extra container padding nor an `.overflow-hidden` wrapper:

```html
import { CCol, CRow } from '@coreui/react'

export const GuttersHorizontalExample = () => (
  <CRow xs={{ gutterX: 6 }}>
    <CCol>
      <div className="p-4">Custom column padding</div>
    </CCol>
    <CCol>
      <div className="p-4">Custom column padding</div>
    </CCol>
  </CRow>
)
```

## Vertical gutters

`{breakpoint}={{ gutterY: * }}` props can be used to control the gap between wrapped lines. Vertical gaps appear only between lines, without adding space before the first line or after the last:

```html
import { CCol, CRow } from '@coreui/react'

export const GuttersVerticalExample = () => (
  <CRow xs={{ gutterY: 6 }}>
    <CCol xs={{ span: 6 }}>
      <div className="p-4">Custom column padding</div>
    </CCol>
    <CCol xs={{ span: 6 }}>
      <div className="p-4">Custom column padding</div>
    </CCol>
    <CCol xs={{ span: 6 }}>
      <div className="p-4">Custom column padding</div>
    </CCol>
    <CCol xs={{ span: 6 }}>
      <div className="p-4">Custom column padding</div>
    </CCol>
  </CRow>
)
```

## Horizontal & vertical gutters

`{breakpoint}={{ gutter: * }}` props can be used to control the horizontal and vertical gutter widths together:

```html
import { CCol, CRow } from '@coreui/react'

export const GuttersHorizontalVerticalExample = () => (
  <CRow xs={{ gutter: 3 }}>
    <CCol xs={{ span: 6 }}>
      <div className="p-4">Custom column padding</div>
    </CCol>
    <CCol xs={{ span: 6 }}>
      <div className="p-4">Custom column padding</div>
    </CCol>
    <CCol xs={{ span: 6 }}>
      <div className="p-4">Custom column padding</div>
    </CCol>
    <CCol xs={{ span: 6 }}>
      <div className="p-4">Custom column padding</div>
    </CCol>
  </CRow>
)
```

## Row columns gutters

Gutter props can also be added to [row columns](../grid#row-columns). In the following example, we use responsive row columns and responsive gutter props.

```html
import { CCol, CRow } from '@coreui/react'

export const GuttersRowColumnsExample = () => (
  <CRow xs={{ cols: 2, gutter: 3 }} lg={{ cols: 5, gutter: 4 }}>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
    <CCol>
      <div className="p-4">Row column</div>
    </CCol>
  </CRow>
)
```

## No gutters

The gutters between columns in our predefined grid props can be removed with `{breakpoint}={{ gutter: 0 }}`. This removes the horizontal and vertical gaps, and column widths and offsets update to match.

**Need an edge-to-edge design?** Drop the parent `<CContainer>` or `<CContainer fluid>`.

In practice, here's how it looks. Note you can continue to use this with all other predefined grid props (including column widths, responsive tiers, reorders, and more).

```html
import { CCol, CRow } from '@coreui/react'

export const GuttersNoGuttersExample = () => (
  <CRow xs={{ gutter: 0 }}>
    <CCol sm={6} md={8}>
      .col-sm-6 .col-md-8
    </CCol>
    <CCol xs={6} md={4}>
      .col-6 .col-md-4
    </CCol>
  </CRow>
)
```

## Column widths and offsets

For a span of `s` columns in an `N`-column grid, the width is `(row width + horizontal gap) × s / N − horizontal gap`. An offset of `s` columns uses `(row width + horizontal gap) × s / N`. Mixed numbered spans that add up to `N` fit on one line without counting the items on it.

`<CCol>` without a span shares the space left after the gaps, while `xs="auto"` keeps its content width. Numbered column classes outside a `<CRow>` keep their percentage widths.

Use the `gutter`, `gutterX` and `gutterY` props to change the gaps of a `<CRow>`. The generic `.gap-*` utilities change `gap` without updating the gutter properties the widths read. In your own CSS, set `--cui-gutter-x` and `--cui-gutter-y` on the row. `--cui-gutter-x` is a registered length, so a font-relative value such as `1.5em` resolves on the row and every column subtracts the same gap.

## Change the gutters

Classes are built from the `$gutters` Sass map. By default it follows the `$spacers` keys, and each class reads the matching `--cui-spacer-*` property, so a runtime override of a spacer also changes its gutter class.

```scss
$grid-gutter-x: 1.5rem;
$gutters: null; // built from $spacers
```

To use fixed values instead, pass your own map.

```scss
$gutters: (
  0: 0,
  1: .25rem,
  2: .5rem,
  3: 1rem,
);
```

## API

### CContainer

```jsx
import { CContainer } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `2xl` | `boolean` | - | Set container 100% wide until 2X-large breakpoint. Renamed from `xxl`. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `fluid` | `boolean` | - | Set container 100% wide, spanning the entire width of the viewport. |
| `lg` | `boolean` | - | Set container 100% wide until large breakpoint. |
| `md` | `boolean` | - | Set container 100% wide until medium breakpoint. |
| `sm` | `boolean` | - | Set container 100% wide until small breakpoint. |
| `xl` | `boolean` | - | Set container 100% wide until X-large breakpoint. |

### CRow

```jsx
import { CRow } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `2xl` | `{{ cols: 'auto' \| number \| string } \| { gutter: number \| string } \| { gutterX: number \| string } \| { gutterY: number \| string }}` | - | The number of columns/offset/order on 2X-Large devices (≥1536px). Renamed from `xxl`. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `lg` | `{{ cols: 'auto' \| number \| string } \| { gutter: number \| string } \| { gutterX: number \| string } \| { gutterY: number \| string }}` | - | The number of columns/offset/order on large devices (<1280px). |
| `md` | `{{ cols: 'auto' \| number \| string } \| { gutter: number \| string } \| { gutterX: number \| string } \| { gutterY: number \| string }}` | - | The number of columns/offset/order on medium devices (<1024px). |
| `sm` | `{{ cols: 'auto' \| number \| string } \| { gutter: number \| string } \| { gutterX: number \| string } \| { gutterY: number \| string }}` | - | The number of columns/offset/order on small devices (<768px). |
| `xl` | `{{ cols: 'auto' \| number \| string } \| { gutter: number \| string } \| { gutterX: number \| string } \| { gutterY: number \| string }}` | - | The number of columns/offset/order on X-Large devices (<1536px). |
| `xs` | `{{ cols: 'auto' \| number \| string } \| { gutter: number \| string } \| { gutterX: number \| string } \| { gutterY: number \| string }}` | - | The number of columns/offset/order on extra small devices (<576px). |

### CCol

```jsx
import { CCol } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `2xl` | `{ 'auto' \| number \| string \| boolean \| { span: 'auto' \| number \| string \| boolean } \| { offset: number \| string } \| { order: 'first' \| 'last' \| number \| string }}` | - | The number of columns/offset/order on 2X-Large devices (≥1536px). Renamed from `xxl`. |
| `className` | `string` | - | A string of all className you want applied to the base component. |
| `lg` | `{ 'auto' \| number \| string \| boolean \| { span: 'auto' \| number \| string \| boolean } \| { offset: number \| string } \| { order: 'first' \| 'last' \| number \| string }}` | - | The number of columns/offset/order on large devices (<1280px). |
| `md` | `{ 'auto' \| number \| string \| boolean \| { span: 'auto' \| number \| string \| boolean } \| { offset: number \| string } \| { order: 'first' \| 'last' \| number \| string }}` | - | The number of columns/offset/order on medium devices (<1024px). |
| `sm` | `{ 'auto' \| number \| string \| boolean \| { span: 'auto' \| number \| string \| boolean } \| { offset: number \| string } \| { order: 'first' \| 'last' \| number \| string }}` | - | The number of columns/offset/order on small devices (<768px). |
| `xl` | `{ 'auto' \| number \| string \| boolean \| { span: 'auto' \| number \| string \| boolean } \| { offset: number \| string } \| { order: 'first' \| 'last' \| number \| string }}` | - | The number of columns/offset/order on X-Large devices (<1536px). |
| `xs` | `{ 'auto' \| number \| string \| boolean \| { span: 'auto' \| number \| string \| boolean } \| { offset: number \| string } \| { order: 'first' \| 'last' \| number \| string }}` | - | The number of columns/offset/order on extra small devices (<576px). |

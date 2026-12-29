# React Font variant numeric Utilities

> Give every digit the same width, so numbers line up in columns and counters do not shift as they change.

## Tabular numbers

Use `.font-tabular-nums` to give every digit the same width, so numbers line up vertically without switching to a monospace font. When the font has tabular figures, prices, phone numbers, opening hours, timers and figures stacked in a list or a table stay aligned, and a counter does not shift sideways as its value changes. It sets `font-variant-numeric: tabular-nums` and keeps the current font family.

```html
<p className="mb-0">11,111.11</p>
<p className="mb-0">99,999.99</p>
<p className="font-tabular-nums mb-0">11,111.11</p>
<p className="font-tabular-nums mb-0">99,999.99</p>
```

> The effect depends on the font. Most system UI fonts include tabular figures; with a font that has none, the browser keeps its default digits.

## Customizing

### Utilities API

Font variant numeric utilities are declared in our utilities API in `scss/_utilities.scss`. [Learn how to use the utilities API.](https://coreui.io/react/docs/utilities/api/#using-the-api)

```scss
"font-variant-numeric": (
  property: font-variant-numeric,
  class: font,
  values: (
    tabular-nums: tabular-nums,
  )
),
```

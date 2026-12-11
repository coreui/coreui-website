# Angular Breakpoints

> Breakpoints in CoreUI for Angular trigger changes to your responsive layout across device or viewport sizes.

## Core concepts

- **Breakpoints are the building blocks of responsive design.** Use them to control when your layout adapts to a particular viewport or device size.

- **Use media queries to architect your CSS by breakpoint.** Media queries are a CSS feature that applies styles conditionally, based on a set of browser and operating system parameters. We most commonly use `min-width` in our media queries.

- **Mobile-first, responsive design is the goal.** CoreUI CSS aims to apply the bare minimum of styles to make a layout work at the smallest breakpoint. It then layers on styles to adjust that design for larger devices. This optimizes your CSS, improves rendering time, and provides a great experience for your visitors.

## Available breakpoints

CoreUI for Angular includes six default breakpoints, sometimes called _grid tiers_, for building responsively. You can customize them if you use our source Sass files.

| Breakpoint | Class infix | Dimensions |
| --- | --- | --- |
| X-Small | None | &#x3C;576px |
| Small | `sm` | ≥576px |
| Medium | `md` | ≥768px |
| Large | `lg` | ≥992px |
| Extra large | `xl` | ≥1200px |
| Extra extra large | `xxl` | ≥1400px |

Each breakpoint was chosen to comfortably hold containers whose widths are multiples of 12. Breakpoints also represent a subset of common device sizes and viewport dimensions. They don't specifically target every use case or device. Instead, the ranges provide a consistent foundation to build on for nearly any device.

These breakpoints are customizable via Sass. You'll find them in a Sass map in our `_variables.scss` stylesheet.

```scss
$grid-breakpoints: (
  xs: 0,
  sm: 576px,
  md: 768px,
  lg: 992px,
  xl: 1200px,
  xxl: 1400px
);
```

For details and examples of modifying our Sass maps and variables, see [the Sass section of the Grid documentation](https://coreui.io/bootstrap/docs/layout/grid/#sass).

## Media queries

CoreUI for Angular is mobile first, so we use a handful of [media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries/Using_media_queries) to create sensible breakpoints for our layouts and interfaces. These breakpoints are mostly based on minimum viewport widths. They let us scale up elements as the viewport changes.

### Min-width

Our source Sass files mainly use these media query ranges, or breakpoints, for our layout, grid system, and components.

```scss
// Source mixins

// No media query necessary for xs breakpoint as it's effectively `@media (min-width: 0) { ... }`
@include media-breakpoint-up(sm) { ... }
@include media-breakpoint-up(md) { ... }
@include media-breakpoint-up(lg) { ... }
@include media-breakpoint-up(xl) { ... }
@include media-breakpoint-up(xxl) { ... }

// Usage

// Example: Hide starting at `min-width: 0`, and then show at the `sm` breakpoint
.custom-class {
  display: none;
}
@include media-breakpoint-up(sm) {
  .custom-class {
    display: block;
  }
}
```

In our compiled CSS, these Sass mixins use the values declared in our Sass variables. For example:

```scss
// X-Small devices (portrait phones, less than 576px)
// No media query for `xs` since this is the default in CoreUI

// Small devices (landscape phones, 576px and up)
@media (min-width: 576px) { ... }

// Medium devices (tablets, 768px and up)
@media (min-width: 768px) { ... }

// Large devices (desktops, 992px and up)
@media (min-width: 992px) { ... }

// X-Large devices (large desktops, 1200px and up)
@media (min-width: 1200px) { ... }

// XX-Large devices (larger desktops, 1400px and up)
@media (min-width: 1400px) { ... }
```

### Max-width

We occasionally use media queries that go in the other direction (the given screen size *or smaller*):

```scss
// No media query necessary for xs breakpoint as it's effectively `@media (max-width: 0) { ... }`
@include media-breakpoint-down(sm) { ... }
@include media-breakpoint-down(md) { ... }
@include media-breakpoint-down(lg) { ... }
@include media-breakpoint-down(xl) { ... }
@include media-breakpoint-down(xxl) { ... }

// Example: Style from medium breakpoint and down
@include media-breakpoint-down(md) {
.custom-class {
    display: block;
  }
}
```

These mixins subtract `.02px` from the declared breakpoints and use the results as our `max-width` values. For example:

```scss
// X-Small devices (portrait phones, less than 576px)
@media (max-width: 575.98px) { ... }

// Small devices (landscape phones, less than 768px)
@media (max-width: 767.98px) { ... }

// Medium devices (tablets, less than 992px)
@media (max-width: 991.98px) { ... }

// Large devices (desktops, less than 1200px)
@media (max-width: 1199.98px) { ... }

// X-Large devices (large desktops, less than 1400px)
@media (max-width: 1399.98px) { ... }

// XX-Large devices (larger desktops)
// No media query since the xxl breakpoint has no upper bound on its width
```

> Why subtract .02px? Older browsers don’t support range context queries. So we use values with higher precision to work around the limitations of min- and max- prefixes and viewports with fractional widths. Fractional widths can occur under certain conditions, for instance on high-DPI devices.

### Single breakpoint

Other media queries and mixins target a single segment of screen sizes, using the minimum and maximum breakpoint widths.

```scss
@include media-breakpoint-only(xs) { ... }
@include media-breakpoint-only(sm) { ... }
@include media-breakpoint-only(md) { ... }
@include media-breakpoint-only(lg) { ... }
@include media-breakpoint-only(xl) { ... }
@include media-breakpoint-only(xxl) { ... }
```

For example, `@include media-breakpoint-only(md) { ... }` results in:

```scss
@media (min-width: 768px) and (max-width: 991.98px) { ... }
```

### Between breakpoints

Similarly, media queries may span multiple breakpoint widths:

```scss
@include media-breakpoint-between(md, xl) { ... }
```

Which results in:

```scss
// Example
// Apply styles starting from medium devices and up to extra large devices
@media (min-width: 768px) and (max-width: 1199.98px) { ... }
```

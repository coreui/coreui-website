# Options

> Global options for CoreUI for Angular: built-in variables that toggle CSS preferences for style and behavior.

## Global options

Customize CoreUI for Angular with our built-in custom variables file. Toggle global CSS preferences with the `$enable-*` Sass variables. Override a variable's value and recompile your Sass.

Find and customize these variables in CoreUI's `@coreui/coreui/scss/_variables.scss` file.

| Variable                       | Values                             | Description                                                                            |
| ------------------------------ | ---------------------------------- | -------------------------------------------------------------------------------------- |
| `$spacer`                      | `1rem` (default), or any value > 0 | Default spacer value, used to generate our [spacer utilities](https://coreui.io/bootstrap/docs/utilities/spacing/). |
| `$enable-rounded`              | `true` (default) or `false`        | Enables predefined `border-radius` styles on various components. |
| `$enable-shadows`              | `true` or `false` (default)        | Enables predefined decorative `box-shadow` styles on various components. Does not affect `box-shadow`s used for focus states. |
| `$enable-gradients`            | `true` or `false` (default)        | Enables predefined gradients via `background-image` styles on various components. |
| `$enable-transitions`          | `true` (default) or `false`        | Enables predefined `transition`s on various components. |
| `$enable-reduced-motion`       | `true` (default) or `false`        | Enables the [`prefers-reduced-motion` media query](https://coreui.io/angular/docs/getting-started/accessibility/#reduced-motion), which suppresses certain animations/transitions based on the users' browser/operating system preferences. |
| `$enable-grid-classes`         | `true` (default) or `false`        | Enables the generation of CSS classes for the grid system (e.g. `.row`, `.col-md-1`, etc.). |
| `$enable-container-classes`    | `true` (default) or `false`        | Enables the generation of CSS classes for layout containers. (New in v4.2.0) |
| `$enable-caret`                | `true` (default) or `false`        | Enables pseudo-element caret on `.dropdown-toggle`. |
| `$enable-button-pointers`      | `true` (default) or `false`        | Adds a "hand" cursor to non-disabled button elements. |
| `$enable-rfs`                  | `true` (default) or `false`        | Globally enables [RFS](https://coreui.io/bootstrap/docs/getting-started/rfs/). |
| `$enable-validation-icons`     | `true` (default) or `false`        | Enables `background-image` icons within textual inputs and some custom forms for validation states. |
| `$enable-negative-margins`     | `true` or `false` (default)        | Enables the generation of [negative margin utilities](https://coreui.io/bootstrap/docs/utilities/spacing/#negative-margin). |
| `$enable-deprecation-messages` | `true` (default) or `false`        | Set to `false` to hide warnings for deprecated mixins and functions planned for removal in `v6`. |
| `$enable-important-utilities`  | `true` (default) or `false`        | Enables the `!important` suffix in utility classes. |
| `$enable-smooth-scroll`        | `true` (default) or `false`        | Applies `scroll-behavior: smooth` globally, except for users asking for reduced motion through the [`prefers-reduced-motion` media query](https://coreui.io/angular/docs/getting-started/accessibility/#reduced-motion). |
| `$enable-ltr`                  | `true` (default) or `false`        | Enables Left-to-Right. |
| `$enable-rtl`                  | `true` or `false` (default)        | Enables Right-to-Left. |
| `$enable-dark-mode`            | `true` (default) or `false`        | Enables the built-in dark mode styles of components. |
| `$enable-cssgrid`              | `true` or `false` (default)        | Enables the CSS Grid layout classes (`.grid`). |
| `$enable-container-queries`    | `true` or `false` (default)        | Enables the container query grid classes (`.cq-container`, `.cq-row`). |
| `$enable-elevations`           | `true` or `false` (default)        | Enables elevation shadows on components such as cards, headers and footers. CoreUI PRO only. |

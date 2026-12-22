# Sass

> Use CoreUI source Sass files, with their variables, maps, mixins, and functions, to customize your CoreUI for Angular project.

<br />

## File structure

Whenever possible, avoid modifying CoreUI core files. For Sass, create your own stylesheet that imports CoreUI for
Bootstrap, so you can modify and extend it. With a package manager like npm, your file structure looks like this:

```text
your-project/
├── ...
├── node_modules/
│   ├── @coreui/coreui
│   │   ├── scss
│   │   └── ...
│   └── @coreui/angular
│        └── ...
├── src
│   └── scss
│       ├── _custom.scss
│       ├── ...
│       ├── _variables.scss
│       └── styles.scss
└── ...
```

If you've downloaded our source files and don't use a package manager, create a similar structure manually. Keep
CoreUI source files separate from your own.

```
your-project/
├── scss
│   └── custom.scss
└── @coreui/coreui/
    ├── js
    └── scss
```

<br />

## Importing

In your `custom.scss`, import CoreUI source Sass files. Either include all of CoreUI, or pick the parts you need. We
encourage the latter, but be aware of some requirements and dependencies across our components.

> **Heads up!**
> 
> Since `@coreui/coreui` v5.3.0 and `@coreui/coreui-pro` v5.10.0, we support Sass modules.
> 
> Use the modern `@use` and `@forward` rules instead of `@import`. `@import` is deprecated and will be removed in Dart Sass 3.0.0. Using it results in a compilation warning. [Learn more about this transition](https://sass-lang.com/documentation/breaking-changes/import/).

```scss
// Custom.scss
// Option A: Include all of CoreUI

@use "@coreui/coreui/scss/coreui";

// Then add additional custom code here
```

```scss
// Custom.scss
// Option B: Include parts of CoreUI

// 1. Include
@use "@coreui/coreui/scss/root";

// 2. Optionally include any other parts as needed
@use "@coreui/coreui/scss/utilities";
@use "@coreui/coreui/scss/reboot";
@use "@coreui/coreui/scss/type";
@use "@coreui/coreui/scss/images";
@use "@coreui/coreui/scss/containers";
@use "@coreui/coreui/scss/grid";
@use "@coreui/coreui/scss/helpers";

// 3. Optionally include utilities API last to generate classes based on the Sass map in `_utilities.scss`
@use "@coreui/coreui/scss/utilities/api";

// 4. Add additional custom code here
```

> **Sass `@import` rules are deprecated and will be removed in Dart Sass 3.0.0!**
> 
> You can also use `@import` rules, but they result in a compilation warning. [Learn more about this deprecation](https://sass-lang.com/documentation/breaking-changes/import/).

```scss
// Custom.scss
// Option A: Include all of CoreUI

@import "@coreui/coreui/scss/coreui";

// Then add additional custom code here
```

```scss
// Custom.scss
// Option B: Include parts of CoreUI

// 1. Include functions first (so you can manipulate colors, SVGs, calc, etc)
@import "@coreui/coreui/scss/functions";

// 2. Include any default variable overrides here

// 3. Include remainder of required CoreUI stylesheets
@import "@coreui/coreui/scss/variables";

// 4. Include any default map overrides here

// 5. Include remainder of required parts
@import "@coreui/coreui/scss/maps";
@import "@coreui/coreui/scss/mixins";
@import "@coreui/coreui/scss/root";

// 6. Optionally include any other parts as needed
@import "@coreui/coreui/scss/utilities";
@import "@coreui/coreui/scss/reboot";
@import "@coreui/coreui/scss/type";
@import "@coreui/coreui/scss/images";
@import "@coreui/coreui/scss/containers";
@import "@coreui/coreui/scss/grid";
@import "@coreui/coreui/scss/helpers";

// 7. Optionally include utilities API last to generate classes based on the Sass map in `_utilities.scss`
@import "@coreui/coreui/scss/utilities/api";

// 8. Add additional custom code here
```

<br />

With that setup in place, you can modify any of the Sass variables and maps in your `custom.scss`. You can also add
parts of CoreUI for Bootstrap under the `Optional` section as needed. We suggest using the full

<br />

## Variable defaults

Every Sass variable in CoreUI for Bootstrap includes the `!default` flag. It lets you override the variable's default value in your own Sass without modifying CoreUI's source code. Copy and paste variables as needed, modify their values, and remove the `!default` flag. A variable that is already assigned won't be re-assigned by the default values in CoreUI.

The complete list of CoreUI's variables is in `@coreui/coreui/scss/_variables.scss`. Some variables are set to `null`. They don't output the property unless you override them in your configuration.

Variable overrides must come after our functions are imported, but before the rest of the imports.

This example changes the `background-color` and `color` of the `body` when importing and compiling CoreUI for Bootstrap via npm:

> **Heads up!**
> 
> Since `@coreui/coreui` v5.3.0 and `@coreui/coreui-pro` v5.10.0, we support Sass modules.
> 
> Use the modern `@use` and `@forward` rules instead of `@import`. `@import` is deprecated and will be removed in Dart Sass 3.0.0. Using it results in a compilation warning. [Learn more about this transition](https://sass-lang.com/documentation/breaking-changes/import/).

```scss
@use "@coreui/coreui/scss/coreui" with (
  $body-bg: #000,
  $body-color: #111
)
```

> **Sass `@import` rules are deprecated and will be removed in Dart Sass 3.0.0!**
> 
> You can also use `@import` rules, but they result in a compilation warning. [Learn more about this deprecation](https://sass-lang.com/documentation/breaking-changes/import/).

```scss
// Required
@import "@coreui/coreui/scss/functions";

// Default variable overrides
$body-bg: #000;
$body-color: #111;

// Required
@import "@coreui/coreui/scss/variables";
@import "@coreui/coreui/scss/maps";
@import "@coreui/coreui/scss/mixins";
@import "@coreui/coreui/scss/root";

// Optional CoreUI components here
@import "@coreui/coreui/scss/reboot";
@import "@coreui/coreui/scss/type";
// etc
```

Repeat for any variable in CoreUI, including the [global options](https://coreui.io/angular/docs/customize/options/).

<br />

## Maps and loops

CoreUI for Bootstrap includes a handful of Sass maps: key-value pairs that make it easier to generate families of related CSS. We use Sass maps for our colors, grid breakpoints, and more. Like Sass variables, all Sass maps include the `!default` flag and can be overridden and extended.

By default, some of our Sass maps are merged into empty ones. This makes a Sass map easy to expand, but makes _removing_ items from it slightly more difficult.

<br />

### Modify map

All variables in the `$theme-colors` map are defined as standalone variables. To modify an existing color in our `$theme-colors` map, add the following to your custom Sass file:

```scss
@use "sass:color";
@use "sass:map";
@use "@coreui/coreui/scss/variables" as *;

$danger: color.scale($danger, $lightness: 45%);
$primary: #0074d9;
```

Later on, these variables are set in CoreUI's `$theme-colors` map:

```scss
$theme-colors: map.merge($theme-colors, (
  "danger": $danger,
  "primary": $primary
));
```

<br />

### Add to map

To add new colors to `$theme-colors`, or any other map, create a new Sass map with your custom values and merge it with the original map. Here, we create a new `$custom-colors` map and merge it with `$theme-colors`.

> **Heads up!**
> 
> Since `@coreui/coreui` v5.3.0 and `@coreui/coreui-pro` v5.10.0, we support Sass modules.
> 
> Use the modern `@use` and `@forward` rules instead of `@import`. `@import` is deprecated and will be removed in Dart Sass 3.0.0. Using it results in a compilation warning. [Learn more about this transition](https://sass-lang.com/documentation/breaking-changes/import/).

```scss
@use "sass:map";
@use "@coreui/coreui/scss/variables" as *;

$custom-colors: (
  "custom-color": #900
);

$theme-colors: map.merge($theme-colors, $custom-colors);

@use "@coreui/coreui/scss/coreui";
```

> **Sass `@import` rules are deprecated and will be removed in Dart Sass 3.0.0!**
> 
> You can also use `@import` rules, but they result in a compilation warning. [Learn more about this deprecation](https://sass-lang.com/documentation/breaking-changes/import/).

```scss
// Create your own map
$custom-colors: (
  "custom-color": #900
);

// Merge the maps
$theme-colors: map-merge($theme-colors, $custom-colors);
```

<br />

### Remove from map

To remove colors from `$theme-colors`, or any other map, use `map-remove`. You must insert it between our requirements and options:

> **Heads up!**
> 
> Since `@coreui/coreui` v5.3.0 and `@coreui/coreui-pro` v5.10.0, we support Sass modules.
> 
> Use the modern `@use` and `@forward` rules instead of `@import`. `@import` is deprecated and will be removed in Dart Sass 3.0.0. Using it results in a compilation warning. [Learn more about this transition](https://sass-lang.com/documentation/breaking-changes/import/).

```scss
@use "sass:map";
@use "@coreui/coreui/scss/variables" as *;
@use "@coreui/coreui/scss/maps" as *;

$theme-colors: map.remove($theme-colors, "info", "light", "dark");
$theme-colors-border-subtle: map.remove($theme-colors-border-subtle, "info", "light", "dark");

@use "@coreui/coreui/scss/coreui";
```

> **Sass `@import` rules are deprecated and will be removed in Dart Sass 3.0.0!**
> 
> You can also use `@import` rules, but they result in a compilation warning. [Learn more about this deprecation](https://sass-lang.com/documentation/breaking-changes/import/).

```scss
// Required
@import "@coreui/coreui/scss/functions";
@import "@coreui/coreui/scss/variables";
@import "@coreui/coreui/scss/maps";
@import "@coreui/coreui/scss/mixins";
@import "@coreui/coreui/scss/root";

$theme-colors: map-remove($theme-colors, "info", "light", "dark");

// Optional
@import "@coreui/coreui/scss/reboot";
@import "@coreui/coreui/scss/type";
// etc
```

<br />

## Required keys

CoreUI for Bootstrap assumes some specific keys exist in Sass maps, as we use and extend these ourselves. As you customize the included maps, you may get errors where a specific Sass map's key is used.

For example, we use the `primary`, `success`, and `danger` keys from `$theme-colors` for links, buttons, and form states. Replacing their values should cause no issues, but removing them may cause Sass compilation issues. In that case, modify the Sass code that uses those values.

<br />

## Functions

<br />

### Colors

Besides our [Sass maps](https://coreui.io/bootstrap/docs/customize/color/#color-sass-maps), theme colors are also available as standalone variables, like `$primary`.

```scss
.custom-element {
  color: $gray-100;
  background-color: $dark;
}
```

Lighten or darken colors with CoreUI's `tint-color()` and `shade-color()` functions. They mix colors with black or white. Sass' native `lighten()` and `darken()` functions instead change the lightness by a fixed amount, which often doesn't lead to the desired effect.

```scss
// Tint a color: mix a color with white
@function tint-color($color, $weight) {
  @return mix(white, $color, $weight);
}

// Shade a color: mix a color with black
@function shade-color($color, $weight) {
  @return mix(black, $color, $weight);
}

// Shade the color if the weight is positive, else tint it
@function shift-color($color, $weight) {
  @return if($weight > 0, shade-color($color, $weight), tint-color($color, -$weight));
}
```

Call the function with the color and weight parameters.

```scss
@use "@coreui/coreui/scss/functions/color" as *;

.custom-element {
  color: tint-color($primary, 10%);
}

.custom-element-2 {
  color: shade-color($danger, 30%);
}
```

<br />

### Color contrast

To meet the [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/TR/WCAG/) contrast requirements, authors **must** provide a minimum [text color contrast of 4.5:1](https://www.w3.org/TR/WCAG/#contrast-minimum) and a minimum [non-text color contrast of 3:1](https://www.w3.org/TR/WCAG/#non-text-contrast), with very few exceptions.

CoreUI for Bootstrap also includes the color contrast function, `color-contrast`. It uses the [WCAG 2.0 algorithm](https://www.w3.org/TR/WCAG20-TECHS/G17.html#G17-tests) to calculate contrast thresholds based on [relative luminance](https://www.w3.org/WAI/GL/wiki/Relative_luminance) in an `sRGB` colorspace. From the specified base color, it automatically returns a light (`#fff`) or dark (`#080a0c`) contrast color. It's especially useful for mixins or loops that generate multiple classes.

For example, to generate color swatches from our `$theme-colors` map:

```scss
@use "@coreui/coreui/scss/functions/color-contrast" as *;

@each $color, $value in $theme-colors {
  .swatch-#{$color} {
    color: color-contrast($value);
  }
}
```

It also works for one-off contrast needs:

```scss
@use "@coreui/coreui/scss/functions/color-contrast" as *;

.custom-element {
  color: color-contrast(#000); // returns `color: #fff`
}
```

You can also specify a base color with our color map functions:

```scss
@use "@coreui/coreui/scss/functions/color-contrast" as *;

.custom-element {
  color: color-contrast($dark); // returns `color: #fff`
}
```

<br />

### Escape SVG

The `escape-svg` function escapes the `<`, `>` and `#` characters for SVG background images. With `escape-svg`, data URIs must be quoted.

<br />

### Add and Subtract

The `add` and `subtract` functions wrap the CSS `calc` function. Their main purpose is to avoid errors when a "unitless" `0` value is passed into a `calc` expression. Expressions like `calc(10px - 0)` return an error in all browsers, despite being mathematically correct.

Example where the calc is valid:

```scss
@use "@coreui/coreui/scss/functions/math" as *;

$border-radius: .25rem;
$border-width: 1px;

.element {
  // Output calc(.25rem - 1px) is valid
  border-radius: calc($border-radius - $border-width);
}

.element {
  // Output the same calc(.25rem - 1px) as above
  border-radius: subtract($border-radius, $border-width);
}
```

Example where the calc is invalid:

```scss
@use "@coreui/coreui/scss/functions/math" as *;

$border-radius: .25rem;
$border-width: 0;

.element {
  // Output calc(.25rem - 0) is invalid
  border-radius: calc($border-radius - $border-width);
}

.element {
  // Output .25rem
 border-radius: subtract($border-radius, $border-width);
}
```

<br />

## Mixins

Our `@coreui/coreui/scss/mixins/` directory has many mixins that power parts of CoreUI. You can also use them across your own project.

### Color schemes

A shorthand mixin for the `prefers-color-scheme` media query supports `light`, `dark`, and custom color schemes.

```scss
@mixin color-scheme($name) {
  @media (prefers-color-scheme: #{$name}) {
    @content;
  }
}
```

```scss
@use "@coreui/coreui/scss/mixins/color-scheme" as *;

.custom-element {
  @include color-scheme(dark) {
    // Insert dark mode styles here
  }

  @include color-scheme(custom-named-scheme) {
    // Insert custom color scheme styles here
  }
}
```

# React Form Validation Styling

> Learn how to customize the React form validation with CSS classes, variables, and Sass for flexible styling and seamless integration into your design.

### CSS variables

CoreUI for React components use local CSS variables for validation for enhanced real-time customization. Values for the CSS variables are set via Sass, so Sass customization is still supported, too.

A validation state names a theme color and every value is a slot of it, so the
state follows that color in both color modes without a second set of variables.

### Sass maps

This is the validation Sass map from `scss/mixins/_form-validation.scss`. Override or extend this to generate different or additional states.

```scss
$validation-states: () !default;
// stylelint-disable-next-line scss/dollar-variable-default
$validation-states: defaults(
  (
    "valid": "success",
    "invalid": "danger",
  ),
  $validation-states
);
```

Each key in the map is a validation state name (e.g., `"valid"`) and the value is a theme color name (e.g., `"success"`). All styling is derived from the theme color's CSS custom properties. Entries you pass through `with ()` are merged on top of the built-in states, so adding a state keeps `valid` and `invalid`. A state takes part in the rules that keep the success of `:user-valid` away only as a key of this map, so add it here rather than calling the mixins alone:

```scss
@use "@coreui/coreui-pro/scss/coreui" with (
  $validation-states: (
    "warning": "warning",
  )
);
```

### Sass mixins

Two mixins are combined together, through our [loop](#sass-loops), to generate our form validation feedback styles.

```scss
@mixin form-validation-state-selector($state) {
  @if $state == "invalid" {
    [data-coreui-validate] #{if(sass(&): "&"; else: "")}:user-invalid,
    #{if(sass(&): "&"; else: "")}.is-#{$state} {
      @content;
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] #{if(sass(&): "&"; else: "")}:user-valid:where(:not(#{form-validation-given-states()})),
    #{if(sass(&): "&"; else: "")}.is-#{$state} {
      @content;
    }
  } @else {
    #{if(sass(&): "&"; else: "")}.is-#{$state} {
      @content;
    }
  }
}
```

```scss
@mixin form-validation-state(
  $state,
  $theme,
  $color: var(--cui-#{$theme}-fg),
  $tooltip-color: var(--cui-#{$theme}-contrast),
  $focus-ring-color: var(--cui-#{$theme}-focus-ring),
  $border-color: var(--cui-#{$theme}-fg)
) {
  $feedback: ":is(.#{$state}-feedback, .#{$state}-tooltip)";
  $given: ".is-invalid";
  @if $state == "valid" {
    $given: form-validation-given-states();
  }
  $without-error: ":not(#{$given}, :has(#{$given}, > :user-invalid, > .form-floating > :user-invalid))";
  $otp-state: ".otp:is(.is-#{$state}, :has(> .is-#{$state}))";
  $range-without-error: "";
  $floating: ".form-floating:not(.input-group *, .form-control-group *)";
  $frame-given: (".is-#{$state}", ":has(> .form-control.is-#{$state})", ":has(> .form-floating > .form-control.is-#{$state})");
  $frame-reported: ();
  $frame-reported-scope: null;

  @if $state == "invalid" {
    $frame-reported-scope: "[data-coreui-validate]";
    $frame-reported: (":has(> .form-control:user-invalid)", ":has(> .form-floating > .form-control:user-invalid)", ":not(.chip-input):has(> select:user-invalid)");
  } @else if $state == "valid" {
    $frame-reported-scope: "[data-coreui-validate~=\"valid\"]";
    $frame-reported: ("#{$without-error}:has(> .form-control:user-valid)", "#{$without-error}:has(> .form-floating > .form-control:user-valid)", ":not(.chip-input)#{$without-error}:has(> select:user-valid)");
  }

  $raised-frame: selector.nest(".input-group", "> .form-control-group:not(:focus-within)");
  $raised-frames: selector.append($raised-frame, $frame-given);

  @if $frame-reported-scope {
    $raised-frames: list.join($raised-frames, selector.nest($frame-reported-scope, selector.append($raised-frame, $frame-reported)), comma);
  }

  @if $state != "invalid" {
    $otp-state: "#{$otp-state}:not(.is-invalid, :has(> .is-invalid))";
    $range-without-error: ":not(.is-invalid)";
    $floating: "#{$floating}#{$without-error}";
  }

  .#{$state}-feedback {
    @include tokens($form-feedback-tokens);

    display: none;
    width: 100%;
    margin-top: var(--cui-form-feedback-margin-top);
    font-size: var(--cui-form-feedback-font-size);
    font-style: var(--cui-form-feedback-font-style, inherit);
    color: $color;
    overflow-wrap: anywhere;
  }

  // More specific to override base tooltip styles
  .tooltip.#{$state}-tooltip,
  .#{$state}-tooltip {
    @include tokens($form-feedback-tokens);

    position: absolute;
    top: 100%;
    z-index: 5;
    display: none;
    max-width: 100%; // Contain to parent when possible
    padding: var(--cui-tooltip-padding-y, var(--cui-form-feedback-tooltip-padding-y)) var(--cui-tooltip-padding-x, var(--cui-form-feedback-tooltip-padding-x));
    margin-top: .1rem;
    font-size: var(--cui-tooltip-font-size, var(--cui-form-feedback-tooltip-font-size));
    line-height: var(--cui-form-feedback-tooltip-line-height, inherit);
    color: $tooltip-color;
    overflow-wrap: anywhere;
    background-color: var(--cui-#{$theme}-bg);
    opacity: 1;
    @include border-radius(var(--cui-tooltip-border-radius, var(--cui-form-feedback-tooltip-border-radius)));
  }

  // Generic sibling feedback display — works for .form-control, .form-range,
  // and any element where feedback is a direct sibling.
  @include form-validation-state-selector($state) {
    ~ #{$feedback} {
      display: block;
    }
  }

  // Form control
  .form-control {
    @include form-validation-state-selector($state) {
      --cui-control-border-color: #{$border-color};
      --cui-control-focus-border-color: #{$border-color};

      &:focus,
      &.form-date-time:focus-within {
        &:not(.form-control-group .form-control) {
          @include focus-ring(true, $color: $focus-ring-color);
        }
      }
    }
  }

  // stylelint-disable selector-no-qualifying-type
  select.form-control,
  .form-control-caret,
  .form-select {
    @include form-validation-state-selector($state) {
      --cui-control-border-color: #{$border-color};
      --cui-control-focus-border-color: #{$border-color};

      &:focus:not(.form-control-group .form-control) {
        @include focus-ring(true, $color: $focus-ring-color);
      }
    }
  }
  // stylelint-enable selector-no-qualifying-type

  // Checkbox — control-level styling (border, checked bg, focus ring).
  .check {
    @include form-validation-state-selector($state) {
      --cui-check-border: var(--cui-border-width) solid #{$border-color};
      --cui-check-checked-bg: var(--cui-#{$theme}-bg);
      --cui-check-checked-border-color: var(--cui-#{$theme}-bg);

      &:checked,
      &:indeterminate {
        background-color: var(--cui-check-checked-bg);
        border-color: var(--cui-check-checked-border-color);

        &::before {
          background-color: var(--cui-#{$theme}-contrast);
        }
      }

      &:focus-visible {
        @include focus-ring(true, $color: $focus-ring-color);
      }
    }
  }

  // Radio — control-level styling.
  .radio {
    @include form-validation-state-selector($state) {
      --cui-radio-border: var(--cui-border-width) solid #{$border-color};
      --cui-radio-checked-bg: var(--cui-#{$theme}-bg);
      --cui-radio-checked-border-color: var(--cui-#{$theme}-bg);

      &:checked {
        background-color: var(--cui-radio-checked-bg);
        border-color: var(--cui-radio-checked-border-color);

        &::before {
          background-color: var(--cui-#{$theme}-contrast);
        }
      }

      &:focus-visible {
        @include focus-ring(true, $color: $focus-ring-color);
      }
    }
  }

  // Switch — control-level styling.
  .switch {
    @include form-validation-state-selector($state) {
      --cui-switch-border-color: #{$border-color};
      --cui-switch-checked-bg: var(--cui-#{$theme}-bg);
      --cui-switch-checked-border-color: var(--cui-#{$theme}-bg);

      &:checked {
        background-color: var(--cui-switch-checked-bg);
        border-color: var(--cui-switch-checked-border-color);
      }

      &:focus-visible {
        @include focus-ring(true, $color: $focus-ring-color);
      }
    }
  }

  // Check, radio and switch — label color and feedback display via .form-field:has().
  .form-field:has(:is(.check, .radio, .switch).is-#{$state}) {
    label { color: $color; }

    #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    [data-coreui-validate] .form-field:has(:is(.check, .radio, .switch):user-invalid) {
      label { color: $color; }

      #{$feedback} { display: block; }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] .form-field:not(:has(#{$given}, :user-invalid)):has(:is(.check, .radio, .switch):user-valid) {
      label { color: $color; }

      #{$feedback} { display: block; }
    }
  }

  // The state has to reach the group: a custom property set on the control
  // inside it only inherits downwards, never back up to the frame.
  #{selector.append(".form-control-group", $frame-given)},
  .is-#{$state} > .form-control-group {
    @include form-control-group-validation-state($color, $border-color, $focus-ring-color);
  }

  @if $frame-reported-scope {
    #{selector.nest($frame-reported-scope, selector.append(".form-control-group", $frame-reported))} {
      @include form-control-group-validation-state($color, $border-color, $focus-ring-color);
    }
  }

  .form-control-group:where(.is-#{$state}, :has(> .is-#{$state}), :has(> .form-floating > .is-#{$state})) {
    ~ #{$feedback} { display: block; }
  }

  .form-field:where(:has(.form-control-group.is-#{$state}, .form-control-group > .is-#{$state}, .form-control-group > .form-floating > .is-#{$state})) {
    #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    [data-coreui-validate] {
      .form-control-group:has(> :user-invalid),
      .form-control-group:has(> .form-floating > :user-invalid) {
        ~ #{$feedback} { display: block; }
      }

      .form-field:has(.form-control-group > :user-invalid),
      .form-field:has(.form-control-group > .form-floating > :user-invalid) {
        #{$feedback} { display: block; }
      }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] {
      .form-control-group#{$without-error}:has(> .form-control:user-valid),
      .form-control-group#{$without-error}:has(> .form-floating > .form-control:user-valid),
      .form-control-group:not(.chip-input)#{$without-error}:has(> select:user-valid) {
        ~ #{$feedback} { display: block; }
      }

      .form-field:not(:has(#{$given}, :user-invalid)):has(.form-control-group > .form-control:user-valid),
      .form-field:not(:has(#{$given}, :user-invalid)):has(.form-control-group > .form-floating > .form-control:user-valid),
      .form-field:not(:has(#{$given}, :user-invalid)):has(.form-control-group:not(.chip-input) > select:user-valid) {
        #{$feedback} { display: block; }
      }
    }

    #{selector.append(".combobox-toggle", $given)},
    #{selector.append(".form-control-group", $given)},
    .form-control-group:has(#{$given}),
    [data-coreui-validate] .form-control-group:has(:user-invalid) {
      ~ #{$feedback} { display: none; }
    }

    .form-field:has(#{selector.append(".form-control-group", $given)}),
    .form-field:has(#{selector.nest(".form-control-group", $given)}),
    [data-coreui-validate] .form-field:has(.form-control-group :user-invalid) {
      #{$feedback} { display: none; }
    }
  }

  // Range — the validation class lives on .form-range-input, while feedback sits outside
  // the .form-range wrapper, so we use :has() to toggle it.
  .form-range-input#{$range-without-error},
  input.form-range#{$range-without-error} {
    @include form-validation-state-selector($state) {
      --cui-theme-bg: var(--cui-#{$theme}-bg);

      &::-webkit-slider-thumb { background: var(--cui-#{$theme}-bg); }
      &::-moz-range-thumb { background: var(--cui-#{$theme}-bg); }

      &:focus-visible {
        &::-webkit-slider-thumb {
          @include focus-ring(true, $color: $focus-ring-color);
        }
        &::-moz-range-thumb {
          @include focus-ring(true, $color: $focus-ring-color);
        }
      }
    }
  }

  .form-range-input#{$range-without-error} {
    @include form-validation-state-selector($state) {
      @at-root .form-range-thumb:has(> :is(#{&})) {
        --cui-theme-bg: var(--cui-#{$theme}-bg);
        background: var(--cui-#{$theme}-bg);

        &:has(> :focus-visible) {
          @include focus-ring(true, $color: $focus-ring-color);
        }
      }

      @at-root .form-range:has(> .form-range-thumb > :is(#{&}))::before {
        --cui-theme-bg: var(--cui-#{$theme}-bg);
      }
    }
  }

  .form-range:has(.form-range-input.is-#{$state}) {
    ~ #{$feedback} { display: block; }
  }

  // Floating label feedback follows the wrapper that contains the control.
  #{$floating}:has(> :where(.form-control, .form-select).is-#{$state}) {
    ~ #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    [data-coreui-validate] #{$floating}:has(> :where(.form-control, .form-select):user-invalid) {
      ~ #{$feedback} { display: block; }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] #{$floating}:has(> :where(.form-control, .form-select):user-valid) {
      ~ #{$feedback} { display: block; }
    }
  }

  .rating.is-#{$state} .rating-item {
    --cui-theme-focus-ring: #{$focus-ring-color};
  }

  // Input group — feedback lives outside the input-group in the parent
  // .form-field, so we use :has() to toggle display.
  .form-field:where(:has(.input-group .form-control.is-#{$state}, .input-group .form-select.is-#{$state})) {
    #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    // stylelint-disable-next-line selector-max-class
    [data-coreui-validate] .form-field:has(.input-group .form-control:user-invalid, .input-group .form-select:user-invalid) {
      #{$feedback} { display: block; }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] .form-field:not(:has(#{$given}, :user-invalid)):has(.input-group .form-control:user-valid, .input-group .form-select:user-valid) {
      #{$feedback} { display: block; }
    }
  }

  .input-group {
    // stylelint-disable-next-line selector-max-class
    > :is(.autocomplete, .date-picker, .time-picker, .multi-select, .form-floating):not(:focus-within),
    > :is(.form-control, .form-select):not(:focus) {
      @include form-validation-state-selector($state) {
        @if $state == "invalid" {
          z-index: 4;
        } @else {
          z-index: 3;
        }
      }
    }
  }

  #{$raised-frames} {
    @if $state == "invalid" {
      z-index: 4;
    } @else {
      z-index: 3;
    }
  }

  #{$otp-state} {
    @include otp-validation-state($border-color, $focus-ring-color);

    ~ #{$feedback} { display: block; }
  }

  @if $state == "invalid" {
    [data-coreui-validate] .otp:has(> .otp-input:user-invalid) {
      @include otp-validation-state($border-color, $focus-ring-color);

      ~ #{$feedback} { display: block; }
    }
  } @else if $state == "valid" {
    [data-coreui-validate~="valid"] .otp#{$without-error}:has(> .otp-input:user-valid) {
      @include otp-validation-state($border-color, $focus-ring-color);

      ~ #{$feedback} { display: block; }
    }
  }
}
```

### Sass loops

Used to iterate over `$validation-states` map values to generate our validation styles. Any modifications to the above Sass map will be reflected in your compiled CSS via this loop.

```scss
@each $state, $theme in $validation-states {
  @include form-validation-state($state, $theme);
}
```

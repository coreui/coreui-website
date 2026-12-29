# Vue One-Time Password Input Component Styling

> Learn how to customize the Vue One-Time Password Input component with CSS classes, variables, and Sass for flexible styling and seamless integration into your design.

### CSS classes

- `.otp` - The container, with `.otp-connected`, `.otp-sm`, `.otp-lg` and `.otp-badge-space` as modifiers
- `.otp-rendered` - Added once the slots are drawn
- `.otp-input` - The input laid over the slots
- `.otp-slots`, `.otp-slot`, `.otp-separator` - The drawn slots and separators
- `.otp-slot-filled`, `.otp-slot-active`, `.otp-slot-selected` - A slot with a character, at the caret, and in a selection

### CSS variables

```scss
// stylelint-disable custom-property-no-missing-var-function
// stylelint-disable-next-line scss/dollar-variable-default
$otp-tokens: defaults(
  (
    --cui-otp-size: var(--cui-btn-input-lg-min-height),
    --cui-otp-font-size: var(--cui-btn-input-font-size),
    --cui-otp-gap: .5rem,
    --cui-otp-slot-fg: var(--cui-btn-input-fg),
    --cui-otp-slot-bg: var(--cui-btn-input-bg),
    --cui-otp-slot-border-width: var(--cui-border-width),
    --cui-otp-slot-border-color: var(--cui-border-color),
    --cui-otp-slot-border-radius: var(--cui-radius-5),
  ),
  $otp-tokens
);
```

### Sass lists

The sizes follow the `--cui-btn-input-*` sizes of the form controls. Add a name to the list to add a size that reads `--cui-btn-input-{size}-min-height` and `--cui-btn-input-{size}-font-size`.

```scss
$otp-sizes: () !default;
// stylelint-disable-next-line scss/dollar-variable-default
$otp-sizes: defaults(
  ("sm", "lg"),
  $otp-sizes
);
```

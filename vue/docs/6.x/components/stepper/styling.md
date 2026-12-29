# Vue Stepper Component Styling

> Learn how to customize the Vue Stepper component with CSS classes, variables, and Sass for flexible styling and seamless integration into your design.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

### CSS variables

Vue Stepper supports CSS variables for easy customization. These variables are set via Sass but allow direct overrides in your stylesheets or inline styles.

```scss
// stylelint-disable-next-line scss/dollar-variable-default
$stepper-tokens: defaults(
  (
    --cui-stepper-size: 2rem,
    --cui-stepper-gap: 1rem,
    --cui-stepper-font-size: inherit,
    --cui-stepper-font-weight: inherit,
    --cui-stepper-text-gap: .5rem,
    --cui-stepper-track-size: .125rem,
    --cui-stepper-track-gap: .5rem,
    --cui-stepper-color: var(--cui-fg-3),
    --cui-stepper-bg: var(--cui-bg-4),
    --cui-stepper-border-width: var(--cui-border-width),
    --cui-stepper-border-color: var(--cui-border-color),
    --cui-stepper-label-color: var(--cui-fg-2),
    --cui-stepper-active-color: var(--cui-primary-contrast),
    --cui-stepper-active-bg: var(--cui-primary-base),
    --cui-stepper-complete-icon: #{escape-svg(url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><polygon fill='#000' points='200.359 382.269 61.057 251.673 82.943 228.327 199.641 337.731 428.686 108.687 451.314 131.313 200.359 382.269'/></svg>"))},
    --cui-stepper-complete-icon-size: 1rem,
    --cui-stepper-transition: #{color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out},
    --cui-stepper-content-transition: height .3s ease-in-out,
    --cui-stepper-actions-gap: .5rem,
  ),
  $stepper-tokens
);
```

#### How to use CSS variables

```vue
<template>
  <CStepper :style="vars">...</CStepper>
</template>

<script setup>
const vars = {
  '--cui-stepper-size': '2.5rem',
  '--cui-stepper-active-bg': 'var(--cui-success-base)',
}
</script>
```

# Vue Bootstrap Button Component

> Learn how to use CoreUI’s Vue Buttons component with Bootstrap styles for flexible, framework-consistent UI.

## Examples

CoreUI includes a bunch of predefined buttons components, each serving its own semantic purpose. Buttons show what action will happen when the user clicks or touches it. CoreUI buttons are used to initialize operations, both in the background or foreground of an experience.

```html
<template>
  <CButton theme="primary">Primary</CButton>
  <CButton theme="secondary">Secondary</CButton>
  <CButton theme="success">Success</CButton>
  <CButton theme="info">Info</CButton>
  <CButton theme="warning">Warning</CButton>
  <CButton theme="danger">Danger</CButton>
  <CButton theme="inverse">Inverse</CButton>
  <CButton link>Link</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

> Using color to add meaning only provides a visual indication, which will not be conveyed to users of assistive technologies – such as screen readers. Ensure that information denoted by the color is either obvious from the content itself (e.g. the visible text), or is included through alternative means, such as additional text hidden with the .visually-hidden class.

## Text wrapping

Button labels don't wrap: `--cui-btn-white-space` is `nowrap`, so a long label makes the button wider. To let a label wrap, set the token on the `<CButton>`, for example `style="--cui-btn-white-space: normal"`; an ancestor does not reach it, because the token is declared on `.btn`. A dropdown toggle keeps its label on one line: `.dropdown-toggle` sets `white-space: nowrap` itself. For every button, pass the token map to Sass: `$button-tokens: (--cui-btn-white-space: normal)` in the `with ()` of your `@use`.

## Button components

The `<CButton>` component are designed for `<button>` ,  `<a>`  or  `<input>` elements (though some browsers may apply a slightly different rendering).

If you're using `<CButton>` component as `<a>` elements that are used to trigger functionality ex. collapsing content, these links should be given a `role="button"` to adequately communicate their meaning to assistive technologies such as screen readers.

```html
<template>
  <CButton as="a" theme="primary" href="#" role="button">Link</CButton>
  <CButton type="submit" theme="primary">Button</CButton>
  <CButton as="input" type="button" theme="primary" value="Input" />
  <CButton as="input" type="submit" theme="primary" value="Submit" />
  <CButton as="input" type="reset" theme="primary" value="Reset" />
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

## Outline buttons

### Base outline style

The `variant="outline` property provides a neutral outline button style without any color modifiers. It’s useful as a foundation for minimal buttons without background color or strong visual emphasis.

```html
<template>
  <CButton variant="outline">Base outline button</CButton>
  <CButton variant="outline" active>Active state</CButton>
  <CButton variant="outline" disabled>Disabled state</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

These Vue buttons use a transparent background, subtle border, and inherit text color from the parent context. They’re best suited for minimalist UI elements like modals, toolbars, or secondary actions.

### Themed outline variants

If you need a button, but without the strong background colors, set `color` and `variant=" outline"` props to remove all background colors.

```html
<template>
  <CButton theme="primary" variant="outline">Primary</CButton>
  <CButton theme="secondary" variant="outline">Secondary</CButton>
  <CButton theme="success" variant="outline">Success</CButton>
  <CButton theme="info" variant="outline">Info</CButton>
  <CButton theme="warning" variant="outline">Warning</CButton>
  <CButton theme="danger" variant="outline">Danger</CButton>
  <CButton theme="inverse" variant="outline">Inverse</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

These outline variants of our Vue.js buttons retain transparent backgrounds by default, but display a background tint on hover or focus to indicate interactivity. They’re ideal for secondary actions when you want to differentiate from the standard buttons visually.

## Ghost buttons

### Base ghost style

Use the `variant="ghost"` property to create ultra-minimalist buttons with no borders and a fully transparent background. These Vue buttons rely solely on text color for visibility and apply a background highlight when hovered over or in an active state.

They’re perfect for interfaces where you want buttons to be present but visually unobtrusive—such as action buttons in modals, cards, or toolbars.

If you need a ghost variant of button, set `variant="ghost"` prop to remove all background colors.

```html
<template>
  <CButton variant="ghost">Base ghost button</CButton>
  <CButton variant="ghost" active>Active state</CButton>
  <CButton variant="ghost" disabled>Disabled state</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

To apply theme colors to Vue ghost buttons, use the `color` and `variant="ghost"` properties. By default, these variants color only the text. On hover or focus, they add a background that corresponds to the theme color.

```html
<template>
  <CButton theme="primary" variant="ghost">Primary</CButton>
  <CButton theme="secondary" variant="ghost">Secondary</CButton>
  <CButton theme="success" variant="ghost">Success</CButton>
  <CButton theme="info" variant="ghost">Info</CButton>
  <CButton theme="warning" variant="ghost">Warning</CButton>
  <CButton theme="danger" variant="ghost">Danger</CButton>
  <CButton theme="inverse" variant="ghost">Inverse</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

> Some of the button styles use a relatively light foreground color, and should only be used on a dark background in order to have sufficient contrast.

## Sizes

Larger or smaller buttons? Add `size="lg"` or `size="sm"` for additional sizes.

```html
<template>
  <CButton theme="primary" size="lg">Large button</CButton>
  <CButton theme="secondary" size="lg">Large button</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

## Shapes

### Pill buttons

```html
<template>
  <CButton class="rounded-pill" theme="primary">Primary</CButton>
  <CButton class="rounded-pill" theme="secondary">Secondary</CButton>
  <CButton class="rounded-pill" theme="success">Success</CButton>
  <CButton class="rounded-pill" theme="danger">Danger</CButton>
  <CButton class="rounded-pill" theme="warning">Warning</CButton>
  <CButton class="rounded-pill" theme="info">Info</CButton>
  <CButton class="rounded-pill" theme="secondary">Light</CButton>
  <CButton class="rounded-pill" theme="inverse">Dark</CButton>
  <CButton class="rounded-pill" link>Link</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

### Square buttons

```html
<template>
  <CButton class="rounded-0" theme="primary">Primary</CButton>
  <CButton class="rounded-0" theme="secondary">Secondary</CButton>
  <CButton class="rounded-0" theme="success">Success</CButton>
  <CButton class="rounded-0" theme="danger">Danger</CButton>
  <CButton class="rounded-0" theme="warning">Warning</CButton>
  <CButton class="rounded-0" theme="info">Info</CButton>
  <CButton class="rounded-0" theme="secondary">Light</CButton>
  <CButton class="rounded-0" theme="inverse">Dark</CButton>
  <CButton class="rounded-0" link>Link</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

## Disabled

Add the `disabled` boolean prop to any `<CButton>` component to make buttons look inactive. Disabled button has `pointer-events: none` applied to, disabling hover and active states from triggering.

```html
<template>
  <CButton theme="primary" size="lg" disabled>Primary button</CButton>
  <CButton theme="secondary" size="lg" disabled>Button</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

Disabled buttons using the `<a>` component act a little different:

`<a>`s don't support the `disabled` attribute, so CoreUI has to add `.disabled` class to make buttons look inactive. CoreUI also has to add to the disabled button component `aria-disabled="true"` attribute to show the state of the component to assistive technologies.

```html
<template>
  <CButton as="a" href="#" theme="primary" size="lg" disabled>Primary link</CButton>
  <CButton as="a" href="#" theme="secondary" size="lg" disabled>Link</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

The `.disabled` class uses `pointer-events: none` to try to disable the link functionality of `<a>`s, but that CSS property is not yet standardized. Besides, even in browsers that do support `pointer-events: none`, keyboard navigation remains unaffected, meaning that sighted keyboard users and users of assistive technologies will still be able to activate these links. So a disabled link button renders its `<a>` without `href`, with `aria-disabled="true"` and with `role="link"`, or the `role="button"` you gave it: it leaves the Tab order, keeps its role and name for assistive technologies, and a click, also from a screen reader, does nothing.

## Block buttons

Create buttons that span the full width of a parent—by using utilities.

```html
<template>
  <div class="d-grid gap-3">
    <CButton theme="primary">Button</CButton>
    <CButton theme="primary">Button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

Here we create a responsive variation, starting with vertically stacked buttons until the `md` breakpoint, where `.d-md-block` replaces the `.d-grid` class, thus nullifying the `gap-3` utility. Resize your browser to see them change.

```html
<template>
  <div class="d-grid gap-3 d-md-block">
    <CButton theme="primary">Button</CButton>
    <CButton theme="primary">Button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

You can adjust the width of your block buttons with grid column width classes. For example, for a half-width "block button", use `.col-6`. Center it horizontally with `.mx-auto`, too.

```html
<template>
  <div class="d-grid gap-3 col-6 mx-auto">
    <CButton theme="primary">Button</CButton>
    <CButton theme="primary">Button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

Additional utilities can be used to adjust the alignment of buttons when horizontal. Here we've taken our previous responsive example and added some flex utilities and a margin utility on the button to right align the buttons when they're no longer stacked.

```html
<template>
  <div class="d-grid gap-3 d-md-flex justify-content-md-end">
    <CButton theme="primary" class="me-md-3">Button</CButton>
    <CButton theme="primary">Button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

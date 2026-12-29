# Vue Button Component

> Vue button component for actions in tables, forms, cards, and more. CoreUI for Vue.js provides various styles, states, and size. Ready to use and easy to customize.

## Base class

A `<CButton>` without a `theme` sets up the shape of a button — size, spacing, radius, the focus ring — and paints it in the neutral surface color, so it is a usable button on its own.

```html
<template>
  <CButton>Base class</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

## Theme variants

_Added in 6.0.0._

A button is a **shape plus a color**. `variant` picks the shape — how much ink the button uses — and [`theme`](https://coreui.io/vue/docs/customize/components/#theme-variants) picks the color. A button given a `theme` and no `variant` is solid.

| `variant` | Shape |
| --- | --- |
| `solid` | Filled with the theme color. The default weight for the primary action on a screen. |
| `outline` | Border and text in the theme color, no fill until hover. |
| `subtle` | Filled with the theme's tinted background, text in the theme's foreground. |
| `ghost` | Text only; the fill appears on hover. |

```html
<template>
  <CButton theme="primary">Solid</CButton>
  <CButton theme="primary" variant="outline">Outline</CButton>
  <CButton theme="primary" variant="subtle">Subtle</CButton>
  <CButton theme="primary" variant="ghost">Ghost</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

The theme is a class, so it may sit on any ancestor instead of on each button — theme a toolbar and every button inside follows it.

```html
<template>
  <CButtonGroup class="theme-danger" role="group" aria-label="Themed toolbar">
    <CButton variant="solid">Left</CButton>
    <CButton variant="solid">Middle</CButton>
    <CButton variant="solid">Right</CButton>
  </CButtonGroup>
</template>

<script setup>
import { CButton, CButtonGroup } from '@coreui/vue'
</script>
```

Pair the variant with any theme color. `.btn-link` is the exception — set the `link` property for a link that behaves like a button; it takes its color from the link color, so `theme` and `variant` do not apply to it.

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

`color` still works and is removed in v7. It renders the same `.btn-{variant}` and `.theme-{color}` classes as `theme`, and loses to `theme` when both are set.

> Using color to add meaning only provides a visual indication, which will not be conveyed to users of assistive technologies – such as screen readers. Ensure that information denoted by the color is either obvious from the content itself (e.g. the visible text), or is included through alternative means, such as additional text hidden with the .visually-hidden class.

## Icon only

_Added in 6.0.0._

Add `iconOnly` for a button that holds nothing but an icon. It drops the padding and takes its width from its height, so the result is square at every size.

```html
<template>
  <CButton theme="primary" icon-only size="sm" aria-label="Add">
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentcolor"
      stroke-width="2"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M8 3v10M3 8h10" />
    </svg>
  </CButton>
  <CButton theme="primary" icon-only aria-label="Add">
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentcolor"
      stroke-width="2"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M8 3v10M3 8h10" />
    </svg>
  </CButton>
  <CButton theme="primary" icon-only size="lg" aria-label="Add">
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentcolor"
      stroke-width="2"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M8 3v10M3 8h10" />
    </svg>
  </CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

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

### Themed outline buttons

If you need a button, but without the strong background colors, set `theme` and `variant="outline"` to remove all background colors.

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

### Themed ghost buttons

To apply theme colors to Vue ghost buttons, use the `theme` and `variant="ghost"` properties. By default, these variants color only the text. On hover or focus, they add a background that corresponds to the theme color.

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

## Subtle buttons

_Added in 6.0.0._

`variant="subtle"` keeps the theme color in the text over a tinted surface — quieter than solid, more present than ghost.

```html
<template>
  <CButton variant="subtle" theme="primary">Primary</CButton>
  <CButton variant="subtle" theme="secondary">Secondary</CButton>
  <CButton variant="subtle" theme="success">Success</CButton>
  <CButton variant="subtle" theme="danger">Danger</CButton>
  <CButton variant="subtle" theme="warning">Warning</CButton>
  <CButton variant="subtle" theme="info">Info</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

## Sizes

Larger or smaller buttons? Add `size="lg"`, `size="sm"` or `size="xs"` for additional sizes.

```html
<template>
  <CButton theme="primary" size="lg">Large button</CButton>
  <CButton theme="secondary" size="lg">Large button</CButton>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

`size="xs"` is the extra-small step for dense toolbars:

```html
<template>
  <CButton theme="primary" size="xs">Extra small button</CButton>
  <CButton theme="secondary" size="xs">Extra small button</CButton>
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

## Toggle states

Add the `toggle` boolean prop to create simple on/off toggle buttons. A toggle button flips the `.active` class and the `aria-pressed` attribute on click. Pass `active` to start it pressed.

> Visually, these toggle buttons are identical to the [checkbox toggle buttons](https://coreui.io/vue/docs/forms/checkbox/#checkbox-toggle-buttons). However, they are conveyed differently by assistive technologies: the checkbox toggles will be announced by screen readers as "checked"/"not checked" (since, despite their appearance, they are fundamentally still checkboxes), whereas these toggle buttons will be announced as "button"/"button pressed". The choice between these two approaches will depend on the type of toggle you are creating, and whether or not the toggle will make sense to users when announced as a checkbox or as an actual button.

```html
<template>
  <div class="d-flex gap-1 mb-4">
    <CButton toggle>Toggle button</CButton>
    <CButton toggle active>Active toggle button</CButton>
    <CButton toggle disabled>Disabled toggle button</CButton>
  </div>
  <div class="d-flex gap-1">
    <CButton theme="primary" toggle>Toggle button</CButton>
    <CButton theme="primary" toggle active>Active toggle button</CButton>
    <CButton theme="primary" toggle disabled>Disabled toggle button</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

Toggle links behave the same way:

```html
<template>
  <div class="d-flex gap-1 mb-4">
    <CButton as="a" href="#" role="button" toggle>Toggle link</CButton>
    <CButton as="a" href="#" role="button" toggle active>Active toggle link</CButton>
    <CButton as="a" role="button" toggle disabled>Disabled toggle link</CButton>
  </div>
  <div class="d-flex gap-1">
    <CButton theme="primary" as="a" href="#" role="button" toggle>Toggle link</CButton>
    <CButton theme="primary" as="a" href="#" role="button" toggle active
      >Active toggle link</CButton
    >
    <CButton theme="primary" as="a" role="button" toggle disabled>Disabled toggle link</CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
</script>
```

### Pressed state

_Added in 6.0.0._

Passed one-way, `active` sets the state and a click flips it from there, as the examples above do; a new value you pass later takes over again. Bind it with `v-model:active` to keep the state in your page: a click then emits `update:active` with the new state, and the button shows what you hold.

```vue
<CButton toggle active>Starts pressed</CButton>
<CButton toggle v-model:active="pressed">{{ pressed ? 'On' : 'Off' }}</CButton>
```

## Accessibility

- Use a button for actions and a link (`href`) for navigation. A button that shows only an icon needs an `aria-label` or a visually hidden text.
- With `toggle`, the button carries `aria-pressed`, kept in sync with its active state.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CButton /&gt;](./api/#cbutton)

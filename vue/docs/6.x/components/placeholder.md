# Vue Placeholder Component

> Use loading Vue placeholders for your components or pages to indicate something may still be loading.

## About

Placeholders can be used to enhance the experience of your application. They're built only with HTML and CSS, meaning you don't need any JavaScript to create them. You will, however, need some custom JavaScript to toggle their visibility. Their appearance, color, and sizing can be easily customized with our utility classes.

## Example

In the example below, we take a typical card component and recreate it with placeholders applied to create a "loading card". Size and proportions are the same between the two.

In the example below, we take a typical card component and recreate it with placeholders applied to create a "loading card". Size and proportions are the same between the two.

```html
<template>
  <div class="d-flex justify-content-around">
    <CCard style="width: 18rem">
      <CCardImage orientation="top" src="/assets/img/vue.jpg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText>
          Some quick example text to build on the card title and make up the bulk of the card's
          content.
        </CCardText>
        <CButton theme="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
    <CCard style="width: 18rem">
      <CCardImage
        as="svg"
        orientation="top"
        width="100%"
        height="162"
        role="img"
        aria-label="Placeholder"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <title>Placeholder</title><rect width="100%" height="100%" fill="#868e96"></rect>
      </CCardImage>
      <CCardBody>
        <CCardTitle v-c-placeholder="{ animation: 'wave', xs: 7 }">
          <CPlaceholder :xs="6" />
        </CCardTitle>
        <CCardText v-c-placeholder="{ animation: 'wave' }">
          <CPlaceholder :xs="7" />
          <CPlaceholder :xs="4" />
          <CPlaceholder :xs="4" />
          <CPlaceholder :xs="6" />
          <CPlaceholder :xs="8" />
        </CCardText>
        <CButton
          v-c-placeholder="{ xs: 6 }"
          theme="primary"
          aria-hidden="true"
          disabled
          href="#"
          tabindex="-1"
        ></CButton>
      </CCardBody>
    </CCard>
  </div>
</template>

<script setup>
import {
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
  CPlaceholder,
} from '@coreui/vue'
</script>
```

## How it works

Create placeholders with the `<CPlaceholder>` component and a grid column propx (e.g., `:xs="6"`) to set the `width`. They can replace the text inside an element or be added as a modifier class to an existing component.

We apply additional styling to `CButton`s via `::before` to ensure the `height` is respected. You may extend this pattern for other situations as needed, or add a `&nbsp;` within the element to reflect the height when actual text is rendered in its place.

```html
<template>
  <p aria-hidden="true">
    <CPlaceholder :xs="6" />
  </p>
  <CButton
    v-c-placeholder="{ xs: 4 }"
    theme="primary"
    aria-hidden="true"
    disabled
    href="#"
    tabindex="-1"
  ></CButton>
</template>

<script setup>
import { CPlaceholder, CButton } from '@coreui/vue'
</script>
```

> The use of aria-hidden="true" only indicates that the element should be hidden to screen readers. The loading behavior of the placeholder depends on how authors will actually use the placeholder styles, how they plan to update things, etc. Some JavaScript code may be needed to *swap* the state of the placeholder and inform AT users of the update.

### Width

You can change the `width` through grid column classes, width utilities, or inline styles.

```html
<template>
  <CPlaceholder :xs="6" />
  <CPlaceholder class="w-75" />
  <CPlaceholder style="width: 30%" />
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
</script>
```

### Color

By default, the `<CPlaceholder>` uses `currentColor`. This can be overridden with a custom color or utility class.

```html
<template>
  <CPlaceholder :xs="12" />

  <CPlaceholder class="bg-primary" :xs="12" />
  <CPlaceholder class="bg-secondary" :xs="12" />
  <CPlaceholder class="bg-success" :xs="12" />
  <CPlaceholder class="bg-danger" :xs="12" />
  <CPlaceholder class="bg-warning" :xs="12" />
  <CPlaceholder class="bg-info" :xs="12" />
  <CPlaceholder class="bg-secondary" :xs="12" />
  <CPlaceholder class="bg-inverse" :xs="12" />
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
</script>
```

### Sizing

The size of `<CPlaceholder>`s are based on the typographic style of the parent element. Customize them with `size` prop: `lg`, `sm`, or `xs`.

```html
<template>
  <CPlaceholder :xs="12" size="lg" />
  <CPlaceholder :xs="12" />
  <CPlaceholder :xs="12" size="sm" />
  <CPlaceholder :xs="12" size="xs" />
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
</script>
```

### Animation

Animate placeholders to suggest that content is _actively_ loading. Use `animation="wave"` for the default loading animation, a highlight that sweeps across the placeholders, and `animation="pulse"` for an opacity pulse. `animation="glow"` remains as an alias of `pulse`. Both stop when the user asks for reduced motion.

```html
<template>
  <CPlaceholder as="p" animation="wave">
    <CPlaceholder :xs="12" />
  </CPlaceholder>
  <CPlaceholder as="p" animation="pulse">
    <CPlaceholder :xs="12" />
  </CPlaceholder>
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
</script>
```

#### Text

The wave masks whatever it sits on, so it animates text as well, for an inline status while something loads.

```html
<template>
  <CPlaceholder animation="wave" class="fg-3">Working on it…</CPlaceholder>
</template>

<script setup>
import { CPlaceholder } from '@coreui/vue'
</script>
```

## Accessibility

Placeholders are visual only. Hide them with `aria-hidden="true"` when they mirror content that is still loading, and announce the loading state elsewhere, for example with `aria-busy` on the region.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CPlaceholder /&gt;](./api/#cplaceholder)

# Vue Bootstrap Spinner Component

> Learn how to use CoreUI’s Vue Spinner component with Bootstrap styles for flexible, framework-consistent UI.

## About

CoreUI "spinners" can be used to show the loading state in your projects. They're built only with HTML and CSS, meaning you don't need any JavaScript to create them. You will, however, need some custom JavaScript to toggle their visibility. Their appearance, alignment, and sizing can be easily customized with our amazing utility classes.

For accessibility purposes, each loader here includes `role="status"` and a nested `<span class="visually-hidden">Loading</span>`, whose text `ariaLoadingLabel` sets. When a spinner sits next to text that says what is loading, as in the [buttons](#buttons) below, pass `ariaLoadingLabel=""`, which hides the spinner from screen readers, and put `role="status"` on that text instead, so a screen reader reads the message once.

## Border spinner

Use the border spinners for a lightweight loading indicator.

## Basic usage

```html
<template>
  <CSpinner />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
</script>
```

### Colors

The border spinner uses `currentColor` for its `border-color`. You can use any of our text color utilities on the standard spinner.

```html
<template>
  <CSpinner class="fg-primary" />
  <CSpinner class="fg-secondary" />
  <CSpinner class="fg-success" />
  <CSpinner class="fg-danger" />
  <CSpinner class="fg-warning" />
  <CSpinner class="fg-info" />
  <CSpinner class="fg-secondary" />
  <CSpinner class="fg-inverse" />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
</script>
```

## Growing spinner

If you don't fancy a border spinner, switch to the grow spinner. While it doesn't technically spin, it does repeatedly grow!

```html
<template>
  <CSpinner variant="grow" />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
</script>
```

Once again, this spinner is built with `currentColor`, so you can easily change its appearance. Here it is in blue, along with the supported variants.

```html
<template>
  <CSpinner class="fg-primary" variant="grow" />
  <CSpinner class="fg-secondary" variant="grow" />
  <CSpinner class="fg-success" variant="grow" />
  <CSpinner class="fg-danger" variant="grow" />
  <CSpinner class="fg-warning" variant="grow" />
  <CSpinner class="fg-info" variant="grow" />
  <CSpinner class="fg-secondary" variant="grow" />
  <CSpinner class="fg-inverse" variant="grow" />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
</script>
```

## Size

Add `size="sm"`property` to make a smaller spinner that can quickly be used within other components.

```html
<template>
  <CSpinner size="sm" />
  <CSpinner size="sm" variant="grow" />
</template>

<script setup>
import { CSpinner } from '@coreui/vue'
</script>
```

## Buttons

Use spinners within buttons to indicate an action is currently processing or taking place. You may also swap the text out of the spinner element and utilize button text as needed.

```html
<template>
  <CButton theme="primary" disabled>
    <CSpinner as="span" size="sm" aria-loading-label="" />
  </CButton>
  <CButton theme="primary" disabled>
    <CSpinner as="span" size="sm" aria-loading-label="" />
    Loading...
  </CButton>
</template>

<script setup>
import { CButton, CSpinner } from '@coreui/vue'
</script>
```

```html
<template>
  <CButton theme="primary" disabled>
    <CSpinner as="span" size="sm" variant="grow" aria-loading-label="" />
  </CButton>
  <CButton theme="primary" disabled>
    <CSpinner as="span" size="sm" variant="grow" aria-loading-label="" />
    Loading...
  </CButton>
</template>

<script setup>
import { CButton, CSpinner } from '@coreui/vue'
</script>
```

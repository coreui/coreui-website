# Vue Image Component

> Vue image component with responsive behavior (so it's never become larger than their parent element) and special styles.

## Responsive images

Images in CoreUI for Vue.js are made responsive with `fluid` property. This applies `max-width: 100%;` and `height: auto;` to the image so that it scales with the parent element.

```html
<template>
  <CImage fluid src="/assets/img/vue.jpg" />
</template>

<script setup>
import { CImage } from '@coreui/vue'
</script>
```

## Image thumbnails

In addition to our [border-radius utilities](https://coreui.io/vue/docs/utilities/border/), you can use prop`thumbnail` to give an image a rounded 1px border appearance.

```html
<template>
  <CImage class="rounded" thumbnail src="/assets/img/vue400.jpg" width="200" height="200" />
</template>

<script setup>
import { CImage } from '@coreui/vue'
</script>
```

## Aligning images

Align images with the [float utilities](https://coreui.io/vue/docs/utilities/float/) or the [text alignment utilities](https://coreui.io/vue/docs/utilities/text-alignment/). Center a block-level image with `d-block` and [the `mx-auto` margin utility](https://coreui.io/vue/docs/utilities/margin/#horizontal-centering).

```html
<template>
  <div class="clearfix">
    <CImage class="float-start rounded" src="/assets/img/vue400.jpg" width="200" height="200" />
    <CImage class="float-end rounded" src="/assets/img/vue400.jpg" width="200" height="200" />
  </div>
</template>

<script setup>
import { CImage } from '@coreui/vue'
</script>
```

```html
<template>
  <div class="clearfix">
    <CImage class="d-block mx-auto rounded" src="/assets/img/vue400.jpg" width="200" height="200" />
  </div>
</template>

<script setup>
import { CImage } from '@coreui/vue'
</script>
```

```html
<template>
  <div class="text-center">
    <CImage class="rounded" src="/assets/img/vue400.jpg" width="200" height="200" />
  </div>
</template>

<script setup>
import { CImage } from '@coreui/vue'
</script>
```

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CImage /&gt;](./api/#cimage)

# Vue Bootstrap Progress Component

> Learn how to use CoreUI’s Vue Progress component with Bootstrap styles for flexible, framework-consistent UI.

## Example

Progress components are built with two HTML elements, some CSS to set the width, and a few attributes. We don't use [the HTML5 `<progress>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/progress), ensuring you can stack progress bars, animate them, and place text labels over them.

## Basic usage

```html
<template>
  <CProgress :value="0" />
  <CProgress :value="25" />
  <CProgress :value="50" />
  <CProgress :value="75" />
  <CProgress :value="100" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
</script>
```

## Labels

Add labels to your progress bars by placing text within the `<CProgressBar>`.

```html
<template>
  <CProgress :value="25">25%</CProgress>
</template>

<script setup>
import { CProgress } from '@coreui/vue'
</script>
```

Please note that the default setting for the content within the `` is to be limited by the `overflow: hidden property`, preventing it from extending beyond the bar's boundaries. If the progress bar is shorter than its label, the content will be truncated and could be difficult to read. To modify this behavior, you can utilize the `.overflow-visible` class from the overflow utilities. However, it is important to specify a specific text color to ensure readability. It's worth noting that this approach currently does not consider color modes.

```html
<template>
  <CProgress theme="success" :value="10">
    <CProgressBar class="overflow-visible fg-black px-3"
      >Long label text for the progress bar, set to a dark color</CProgressBar
    >
  </CProgress>
</template>

<script setup>
import { CProgress, CProgressBar } from '@coreui/vue'
</script>
```

Since **v5.0.0** you can also use the `progressBarClassName` property directly on the `` component to achieve the same.

```vue
<CProgress theme="success" progressBarClassName="overflow-visible fg-black px-3" :value="10">Long label text for the progress bar, set to a dark color</CProgress>
```

## Height

We only set a `height` value on the `<CProgress>`, so if you change that value the inner `<CProgressBar>` will automatically resize accordingly.

```html
<template>
  <CProgress :height="1" :value="25" />
  <CProgress :height="20" :value="25" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
</script>
```

## Backgrounds

Use the `theme` prop to change the appearance of individual progress bars.

```html
<template>
  <CProgress theme="success" :value="25" />
  <CProgress theme="info" :value="50" />
  <CProgress theme="warning" :value="75" />
  <CProgress theme="danger" :value="100" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
</script>
```

Ensure that when you incorporate labels into progress bars featuring a custom background color, you also select an appropriate text color to ensure readability and maintain adequate contrast for the labels.

```html
<template>
  <CProgress theme="success" :value="25">
    <CProgressBar>25%</CProgressBar>
  </CProgress>
  <CProgress theme="info" :value="50">
    <CProgressBar class="fg-black">50%</CProgressBar>
  </CProgress>
  <CProgress theme="warning" :value="75">
    <CProgressBar class="fg-black">75%</CProgressBar>
  </CProgress>
  <CProgress theme="danger" :value="100">
    <CProgressBar>100%</CProgressBar>
  </CProgress>
</template>

<script setup>
import { CProgress, CProgressBar } from '@coreui/vue'
</script>
```

Since **v5.0.0** you can also use the `progressBarClassName` property directly on the `` component to achieve the same.

```vue
<CProgress theme="success" :value="25">25%</CProgress>
<CProgress theme="info" progressBarClassName="fg-black" :value="50">50%</CProgress>
<CProgress theme="warning" progressBarClassName="fg-black" :value="75">75%</CProgress>
<CProgress theme="danger" :value="100">100%</CProgress>
```

## Multiple bars

Include multiple progress bars in a progress component if you need.

> In version 5.0.0, we introduced a new &lt;CProgressStacked&gt; component to more logically wrap multiple progress bars into a single stacked progress bar. The previous structure will continue to work until the next major version.

**New markup**

```html
<template>
  <CProgressStacked>
    <CProgress :value="15" />
    <CProgress theme="success" :value="30" />
    <CProgress theme="info" :value="20" />
  </CProgressStacked>
</template>

<script setup>
import { CProgressStacked, CProgress } from '@coreui/vue'
</script>
```

**Previous markup**
```vue
<CProgress>
  <CProgressBar :value="15" />
  <CProgressBar theme="success" :value="30" />
  <CProgressBar theme="info" :value="20" />
</CProgress>
```

## Striped

Add `variant="striped"` to any `<CProgressBar>` to apply a stripe via CSS gradient over the progress bar's background color.

```html
<template>
  <CProgress theme="success" variant="striped" :value="25" />
  <CProgress theme="info" variant="striped" :value="50" />
  <CProgress theme="warning" variant="striped" :value="75" />
  <CProgress theme="danger" variant="striped" :value="100" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
</script>
```

## Animated stripes

The striped gradient can also be animated. Add `animated` property to `<CProgressBar>` to animate the stripes right to left via CSS3 animations.

```html
<template>
  <CProgress theme="success" variant="striped" animated :value="25" />
  <CProgress theme="info" variant="striped" animated :value="50" />
  <CProgress theme="warning" variant="striped" animated :value="75" />
  <CProgress theme="danger" variant="striped" animated :value="100" />
</template>

<script setup>
import { CProgress } from '@coreui/vue'
</script>
```

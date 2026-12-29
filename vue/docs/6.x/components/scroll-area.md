# Vue Scroll Area

> Add a custom scrollbar to a list, a sidebar or a table in Vue while keeping native scrolling.

CoreUI Scroll Area draws its own scrollbar over a container that still scrolls natively, so the wheel, touch gestures and the keyboard work as before. It is a separate, free package with the `<CScrollArea>` component.

## Installation

```bash tab={"label":"Npm"}
npm install @coreui/vue-scroll-area @coreui/scroll-area
```

```bash tab={"label":"Yarn"}
yarn add @coreui/vue-scroll-area @coreui/scroll-area
```

Load the stylesheet once, in the entry point of your application:

```js
import '@coreui/scroll-area/styles.css'
```

## Usage

Give `<CScrollArea>` a height and put the content inside. Without a limit on its height it grows with the content and never scrolls vertically. `aria-label` names the area for screen readers.

```html
<script setup>
import { CScrollArea } from '@coreui/vue-scroll-area'
import '@coreui/scroll-area/styles.css'
</script>

<template>
  <CScrollArea
    aria-label="Project files"
    class="border rounded"
    orientation="vertical"
    visibility="auto"
    style="height: 12rem"
  >
    <ul class="list-group list-group-flush">
      <li class="list-group-item">Design brief.pdf</li>
      <li class="list-group-item">Cover photo.png</li>
      <li class="list-group-item">Budget.xlsx</li>
      <li class="list-group-item">Presentation.pptx</li>
      <li class="list-group-item">Meeting notes.docx</li>
      <li class="list-group-item">Interview.mp3</li>
      <li class="list-group-item">Brand assets.zip</li>
      <li class="list-group-item">Release notes.md</li>
    </ul>
  </CScrollArea>
</template>
```

By default the scrollbar shows while the user scrolls or points at the area. With `visibility="auto"`, as in the examples on this page, it stays visible whenever the content overflows. Devices without a fine pointer, such as phones, and forced colors mode keep the system scrollbar.

## Examples

### Horizontal

```html
<script setup>
import { CScrollArea } from '@coreui/vue-scroll-area'
import '@coreui/scroll-area/styles.css'
</script>

<template>
  <CScrollArea
    aria-label="Months"
    class="border rounded"
    visibility="auto"
    orientation="horizontal"
    style="height: 5rem"
  >
    <div class="d-flex gap-2 p-2" style="width: max-content">
      <span class="border rounded px-4 py-2">January</span>
      <span class="border rounded px-4 py-2">February</span>
      <span class="border rounded px-4 py-2">March</span>
      <span class="border rounded px-4 py-2">April</span>
      <span class="border rounded px-4 py-2">May</span>
      <span class="border rounded px-4 py-2">June</span>
      <span class="border rounded px-4 py-2">July</span>
      <span class="border rounded px-4 py-2">August</span>
      <span class="border rounded px-4 py-2">September</span>
      <span class="border rounded px-4 py-2">October</span>
      <span class="border rounded px-4 py-2">November</span>
      <span class="border rounded px-4 py-2">December</span>
    </div>
  </CScrollArea>
</template>
```

### Both directions

A wide table scrolls in both directions with `orientation="both"`.

```html
<script setup>
import { CScrollArea } from '@coreui/vue-scroll-area'
import '@coreui/scroll-area/styles.css'
</script>

<template>
  <CScrollArea
    aria-label="Monthly sales"
    class="border rounded"
    visibility="auto"
    orientation="both"
    style="height: 10rem"
  >
    <table class="table mb-0" style="min-width: 62rem">
      <thead>
        <tr>
          <th>Month</th>
          <th>Berlin</th>
          <th>London</th>
          <th>Paris</th>
          <th>Warsaw</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">January</th>
          <td>120</td>
          <td>65</td>
          <td>54</td>
          <td>50</td>
        </tr>
        <tr>
          <th scope="row">February</th>
          <td>137</td>
          <td>72</td>
          <td>87</td>
          <td>65</td>
        </tr>
        <tr>
          <th scope="row">March</th>
          <td>154</td>
          <td>79</td>
          <td>120</td>
          <td>80</td>
        </tr>
        <tr>
          <th scope="row">April</th>
          <td>171</td>
          <td>86</td>
          <td>153</td>
          <td>95</td>
        </tr>
        <tr>
          <th scope="row">May</th>
          <td>188</td>
          <td>93</td>
          <td>186</td>
          <td>110</td>
        </tr>
        <tr>
          <th scope="row">June</th>
          <td>205</td>
          <td>100</td>
          <td>219</td>
          <td>125</td>
        </tr>
      </tbody>
    </table>
  </CScrollArea>
</template>
```

## Full documentation

The [Scroll Area documentation for Vue](https://coreui.io/scroll-area/vue/docs/) covers every option, including:

- [orientation](https://coreui.io/scroll-area/vue/docs/guides/orientation/)
- [reading and setting the scroll position](https://coreui.io/scroll-area/vue/docs/guides/scroll-position/)
- [customizing the size and color of the scrollbar](https://coreui.io/scroll-area/vue/docs/guides/customizing/)
- [right-to-left layouts](https://coreui.io/scroll-area/vue/docs/guides/rtl/)
- [accessibility](https://coreui.io/scroll-area/vue/docs/guides/accessibility/)
- [the `CScrollArea` API](https://coreui.io/scroll-area/vue/docs/api/scroll-area/)

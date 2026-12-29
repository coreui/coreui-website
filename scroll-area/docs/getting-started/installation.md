# Scroll Area Installation

> Set up CoreUI Scroll Area and its shared stylesheet in JavaScript.

## npm

```sh
npm install @coreui/scroll-area
```

Load the shared stylesheet once in your application entry point.

```js
import '@coreui/scroll-area/styles.css'
```

## ES modules

```ts
import { ScrollArea } from '@coreui/scroll-area'
```

Importing the module does not scan the document. Create an instance after the markup is mounted and call `dispose()` before removing it.

## Standalone HTML

For a page without a bundler, load the stylesheet and the script from a CDN. To host them yourself, copy `styles.css` and `coreui-scroll-area.min.js` from `node_modules/@coreui/scroll-area/dist/`.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@coreui/scroll-area@0.1.2/dist/styles.css">
<script defer src="https://cdn.jsdelivr.net/npm/@coreui/scroll-area@0.1.2/dist/coreui-scroll-area.min.js"></script>

<div class="scroll-area" data-coreui-scroll-area data-coreui-orientation="vertical"
     style="height: 8rem">
  <div class="scroll-area-viewport" tabindex="0" role="group" aria-label="Activity">
    <div class="scroll-area-content" style="line-height: 3rem">
      <p>Draft saved</p>
      <p>Review requested</p>
      <p>Review completed</p>
    </div>
  </div>
</div>
```

The script initializes roots marked with `data-coreui-scroll-area` once the document is ready.
For a root added later, call `window.coreui.ScrollArea.getOrCreateInstance(root)`.
Use only one initialization method per root.

Continue with the [quickstart](https://coreui.io/scroll-area/docs/getting-started/quickstart/).

# Scroll Area Customizing

> Change the size and color of the scrollbar with CSS variables.

## Style one area

Scroll the activity list. A shadow appears at each edge with more than 8px of hidden content. The scrollbar has its own space beside the list.

Give the root a class so other areas keep their defaults. Place the CSS below in a global stylesheet after the Scroll Area styles.

```html
<div id="Customizing" class="scroll-area border rounded themed-area" style="height: 9rem">
  <div class="scroll-area-viewport" role="group" aria-label="Activity" tabindex="0">
    <div class="scroll-area-content">
      <ol class="mb-0 py-2" style="line-height: 2rem">
        <li>Draft created</li>
        <li>Images uploaded</li>
        <li>Review requested</li>
        <li>Revision submitted</li>
        <li>Changes approved</li>
        <li>Draft published</li>
      </ol>
    </div>
  </div>
</div>
```

```js
import { ScrollArea } from '@coreui/scroll-area'
import '@coreui/scroll-area/styles.css'

const root = document.querySelector('#Customizing')
new ScrollArea(root, {
  orientation: 'vertical',
  overflowEdgeThreshold: 8,
  scrollbarGutter: 'stable',
  visibility: 'auto',
})
```

## Style the content

Generated markup places two elements between the root and its children. Set `gap`, `display` and padding on `.scroll-area-content`, because the same rules on the root no longer reach the children.

```css
.themed-area .scroll-area-content {
  display: grid;
  gap: .5rem;
  padding: 1rem;
}
```

## Limit the height

Set `height` or `max-height` on the root and keep its default `display`, or lay it out as a grid or a flex container. With `display: block`, `max-height` alone does not limit the viewport and the content does not scroll, so set a `height`. For an element that switches between `none` and `block`, such as a dropdown menu, place the area inside it.

## State attributes

Use `[data-overflow-x]` and `[data-overflow-y]` on the root to detect which axes can scroll. They describe the available range, independent of the current position. Use `[data-scrolling]` and `[data-dragging]` to style the root during interaction.

### Overflow edges

`data-overflow-y-start` and `data-overflow-y-end` indicate content above and below the viewport. The horizontal equivalents are `data-overflow-x-start` and `data-overflow-x-end`. In RTL, the horizontal start is on the right. Set `overflowEdgeThreshold` to change the distance in pixels required to show these attributes. The default is 0.

```css
.themed-area[data-overflow-y-start] {
  --top-shadow: inset 0 10px 12px -10px rgba(103, 85, 218, .65);
}
.themed-area[data-overflow-y-end] {
  --bottom-shadow: inset 0 -10px 12px -10px rgba(103, 85, 218, .65);
}
.themed-area > .scroll-area-viewport {
  box-shadow: var(--top-shadow, 0 0 transparent), var(--bottom-shadow, 0 0 transparent);
}
```

## Customizing

### CSS variables

The default thumb is 6px wide. Its track has a hit area of at least 14px, or the thumb size plus 4px if that is larger. Set `scrollbarGutter` to `stable` to reserve that space on each enabled axis even when the tracks are hidden. The default `overlay` keeps the full viewport available. System scrollbars keep their native layout.

On the root element, use `--cui-scroll-area-overflow-x-start`, `--cui-scroll-area-overflow-x-end`, `--cui-scroll-area-overflow-y-start` and `--cui-scroll-area-overflow-y-end` to read the actual distances in pixels regardless of the threshold. These four variables do not inherit into the scrolling content.

Adjust the fade duration for both directions with `--cui-scroll-area-fade-duration`. Reduced motion disables the transition.

```css
.themed-area {
  --cui-scroll-area-fade-duration: 150ms;
  --cui-scroll-area-size: 9px;
  --cui-scroll-area-thumb-color: #6755da;
  --cui-scroll-area-thumb-hover-color: #5039ba;
  --cui-scroll-area-track-color: rgba(103, 85, 218, .08);
}
```

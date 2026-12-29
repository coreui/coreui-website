# Angular Carousel Component

> Angular Carousel is a slideshow component for cycling through elements—images or slides of text—like a carousel.

## How it works

The Angular carousel is a slideshow for cycling within a group of content. It works with images, text, or HTML
elements. It also supports previous/next buttons.

In browsers that support the [Page Visibility API](https://www.w3.org/TR/page-visibility/), the carousel avoids sliding
while the page is not visible to the user (e.g. an inactive browser tab or a minimized window).

## Example

Carousels don't automatically normalize slide dimensions. You may want extra utilities or custom methods to size
content properly. Previous/next controls and indicators are supported but not required. Add and customize them as you
see fit.

### Slides only

### With controls

Add the previous and next controls with the `c-carousel-control` component.

### With indicators

Attach indicators to the carousel, alongside the controls.

### With captions

Add captions to slides with the <code>&lt;c-carousel-caption&gt;</code> element within any
<code>&lt;c-carousel-item&gt;</code>. Optional [display utilities](https://coreui.io/bootstrap/docs/utilities/display/) can hide
them on smaller viewports, as shown below. Here, <code>.d-none</code> hides them and <code>.d-md-block</code> brings
them back on medium-sized devices.

### Crossfade

Add `transition="crossfade"` to your carousel to animate slides with a fade transition instead of a slide.

## Dark variant

Add the <code>dark</code> property to the <code>c-carousel</code> for darker controls, indicators, and captions. The
<code>filter</code> CSS property inverts the controls from their default white fill. Additional Sass variables customize
the <code>color</code> and <code>background-color</code> of captions and controls.

## API reference

### CarouselModule

```typescript
import { CarouselModule } from '@coreui/angular';

@NgModule({
    imports: [CarouselModule,]
})
export class AppModule { }
```

### c-carousel
_component_

```jsx
import { CarouselComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activeIndex` | `number` | `0` | Index of the active item. A later change goes to that item after a running transition. Items that register on an empty carousel start on the last value set while it was empty, else on the first item. An index out of range or not an integer gives the first item at the start and is ignored later. |
| `animate` | `boolean` | `true` | Animates the item change (slide or crossfade). `false`: no animation. |
| `dark` | `boolean` | `false` | Dark color scheme. On `cTheme`, overrides `colorScheme`. |
| `direction` | `'next' \| 'prev'` | `'next'` | Direction of the carousel. |
| `interval` | `number` | `-1` | Delay between automatic item changes. `-1`: only items with their own `interval` cycle. |
| `pause` | `false \| Triggers \| Triggers[]` | `['hover', 'focusin']` | Pauses autoplay. `'hover'`: pointer over the carousel. `'focusin'` or `'focus'`: keyboard focus on or inside it (`:focus-visible` or a key press). `'click'` does not pause, `false` never pauses. A slide change restarts autoplay. A change of the item list does not start it while paused. |
| `touch` | `boolean` | `true` | Supports left/right swipe on touchscreens. |
| `transition` | `'slide' \| 'crossfade'` | `'slide'` | Transition type. |
| `wrap` | `boolean` | `true` | Cycles continuously instead of stopping at the ends. |

### Events

| Name | Description |
| --- | --- |
| `itemChange` | Emits on item change. |

### c-carousel-caption
_component_

```jsx
import { CarouselCaptionComponent } from '@coreui/angular'
```

### c-carousel-control
_component_

```jsx
import { CarouselControlComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `caption` | `string` | `undefined` | Caption of the control. |
| `direction` | `'prev' \| 'next'` | `'next'` | Direction of the control. |
| `role` | `string` | `'button'` | Role of the control. |

### c-carousel-indicators
_component_

```jsx
import { CarouselIndicatorsComponent } from '@coreui/angular'
```

### c-carousel-inner
_component_

```jsx
import { CarouselInnerComponent } from '@coreui/angular'
```

### c-carousel-item
_component_

```jsx
import { CarouselItemComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `interval` | `number` | `-1` | Delay before cycling to the next item. `-1` uses the carousel `interval`. |
| `role` | `string` | `'group'` | Role of the item. |

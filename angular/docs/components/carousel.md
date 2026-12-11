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
| `activeIndex` | `number` | `0` | Index of the active item. |
| `animate` | `boolean` | `true` | Carousel automatically starts cycle items. |
| `dark` | `boolean` | `false` | Applies the dark color scheme. On `cTheme` it takes precedence over `colorScheme`. |
| `direction` | `'next' \| 'prev'` | `'next'` | Carousel direction |
| `interval` | `number` | `-1` | The amount of time to delay between automatically cycling an item. If -1, carousel will not automatically cycle. |
| `pause` | `false \| Triggers \| Triggers[]` | `'hover'` | Sets which event handlers you’d like provided to your pause prop. You can specify one trigger or an array of them. |
| `touch` | `boolean` | `true` | Support left/right swipe interactions on touchscreen devices. |
| `transition` | `'slide' \| 'crossfade'` | `'slide'` | Set the type of the transition. |
| `wrap` | `boolean` | `true` | Set whether the carousel should cycle continuously or have hard stops. |

### Events

| Name | Description |
| --- | --- |
| `itemChange` | Event emitted on carousel item change |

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
| `caption` | `string` | `undefined` | Carousel control caption |
| `direction` | `'prev' \| 'next'` | `'next'` | Carousel control direction. |
| `role` | `string` | `'button'` | Carousel control role. |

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
| `interval` | `number` | `-1` | Time delay before cycling to the next item. If -1, uses carousel interval value. |
| `role` | `string` | `'group'` | Carousel item role. |

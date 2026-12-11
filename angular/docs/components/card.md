# Angular Card Component

> Angular Card component is a flexible, extensible content container with several variants and options.

## About

The Angular card component is a content container. It has options for images,
headers, footers, a wide variety of content, contextual background colors, and
display options. Cards use minimal markup and styles, yet offer a lot of control
and customization. Built with flexbox, they align easily and mix well with other
CoreUI components. Cards have no top, left, and right margins by default. Use
[spacing utilities](https://coreui.io/bootstrap/docs/utilities/spacing/) as needed. They
have no fixed width, so they fill the full width of their parent.

## Examples

### Base card

## Content types

Cards support a wide variety of content, including images, text, list
groups, links, and more.

### Body

`c-card-body` is the main block of a card. Use it for a padded
section within a card.

### Titles and links

Use `cCardTitle` for card titles and `cCardSubtitle` for subtitles.
`cCardLink` places links next to each other. Put `cCardTitle` and
`cCardSubtitle` inside `c-card-body` to arrange them properly.

### Images and text

`cCardImg="top"` places a picture at the top of the card.
`cCardText` adds text to the card. Style that text further with
regular HTML tags.

### List groups
Create lists of content in a card with a flush list group.

### Kitchen sink
Combine content types to build the card you need. Below are image
styles, blocks, text styles, and a list group, all in a fixed-width card.

### Header and footer
Add an optional header and/or footer within a card.

Card headers can be styled with HTML.

## Sizing
Cards have no specific width by default, so they're 100% wide
unless set otherwise. Set a width with grid markup, sizing utilities, custom
CSS, or grid Sass mixins.

### Using grid markup

Wrap cards in grid columns and rows as needed.

### Using utilities

Use [sizing utilities](https://coreui.io/bootstrap/docs/utilities/sizing/) to set a card width.

### Using custom CSS

Use custom CSS in your stylesheets or as inline styles to
set a width.

### Text alignment

Change the text alignment of a whole card or its parts with
[text align](https://coreui.io/bootstrap/docs/utilities/text/#text-alignment) classes.

## Navigation

Add navigation to a `c-card` with the `c-tabs` component.

## Images

Cards offer several options for images. Append "image caps" at either end of a card, overlay images with content, or insert the image in a card.

### Image caps

Similar to headers and footers, cards can include top and bottom "image caps"—images at the top or bottom of a card.

### Image overlays

Use an image as the background and overlay your text. Some images may need additional styles or utilities.

## Horizontal

Combine grid and utility classes to make cards horizontal in a mobile-friendly, responsive way. The example removes
the grid gutters with `.g-0` and uses `.col-md-*` classes to make the card horizontal at the `md` breakpoint. Your
card content may need further adjustments.

## Card styles

Cards include various options for customizing their backgrounds, borders, and color.

### Background and color

Set `color` to change the appearance of a card.

### Border

Use [border utilities](https://coreui.io/bootstrap/docs/utilities/borders/) to change only the border color of a card.
Set `textColor` on `c-card` or on a subset of the card's contents, as shown below.

### Top border

Use [border utilities](https://coreui.io/bootstrap/docs/utilities/borders/) to change only the accent of a card.

## Card layout

CoreUI includes a few options for laying out a series of cards.
<strong>These layout options are not yet responsive</strong>.

### Card groups

Card groups render cards as a single, attached element with equal width and height columns. They start stacked and
use `display: flex;` to attach with uniform dimensions from the `sm` breakpoint up.

### Card groups with footers

In card groups, footer content lines up automatically.

### Grid cards

Set the `xs|sm|md|lg|xl|xxl` property on the `c-row` component to control how many
grid columns (wrapped around your cards) show per row. For example, `[xs]="1"`
lays out the cards in one column. `[md]="2"` splits four cards to equal width
across multiple rows, from the medium breakpoint up.

With `[md]="3"`, the fourth card wraps.

For equal heights, add `.h-100` to the cards. For equal heights by default, set `$card-height: 100%` in Sass.

As in card groups, card footers line up automatically.

## API reference

### CardModule

```typescript
import { CardModule } from '@coreui/angular';

@NgModule({
    imports: [CardModule,]
})
export class AppModule { }
```

### c-card
_component_

```jsx
import { CardComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `textBgColor` | `string` | - | Sets the component's color scheme to one of CoreUI themed colors, ensuring the text color contrast adheres to the WCAG 4.5:1 contrast ratio standard for accessibility. via TextBgColorDirective |
| `textColor` | `string` | - | Sets the text color context of the component to one of CoreUI’s themed colors. via TextColorDirective |

### c-card-body
_component_

```jsx
import { CardBodyComponent } from '@coreui/angular'
```

### c-card-footer
_component_

```jsx
import { CardFooterComponent } from '@coreui/angular'
```

### c-card-header
_component_

```jsx
import { CardHeaderComponent } from '@coreui/angular'
```

### c-card-group
_component_

```jsx
import { CardGroupComponent } from '@coreui/angular'
```

### c-card-img-overlay
_component_

```jsx
import { CardImgOverlayComponent } from '@coreui/angular'
```

### cCardImg
_directive_

```jsx
import { CardImgDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cCardImg` | `'top' \| 'bottom' \| 'start' \| 'end'` | `undefined` | Optionally orientate the image to the top, bottom, or make it overlaid across the card. |

### cCardLink
_directive_

```jsx
import { CardLinkDirective } from '@coreui/angular'
```

### cCardSubtitle
_directive_

```jsx
import { CardSubtitleDirective } from '@coreui/angular'
```

### cCardText
_directive_

```jsx
import { CardTextDirective } from '@coreui/angular'
```

### cCardTitle
_directive_

```jsx
import { CardTitleDirective } from '@coreui/angular'
```

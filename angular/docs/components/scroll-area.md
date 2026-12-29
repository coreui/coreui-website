# Angular Scroll Area

> Add a custom scrollbar to a list, a sidebar or a table in Angular while keeping native scrolling.

CoreUI Scroll Area draws its own scrollbar over a container that still scrolls natively, so the wheel, touch gestures and the keyboard work as before. It is a separate, free package with the `<c-scroll-area>` component.

## Installation

```bash
npm install @coreui/angular-scroll-area @coreui/scroll-area
```

The package needs Angular 22. Load the stylesheet once, in your global stylesheet:

```css
@import "@coreui/scroll-area/styles.css";
```

Then add `ScrollAreaComponent` from `@coreui/angular-scroll-area` to the component's `imports`.

## Usage

Give `<c-scroll-area>` a height and put the content inside. Without a limit on its height it grows with the content and never scrolls vertically. `ariaLabel` names the area for screen readers.

By default the scrollbar shows while the user scrolls or points at the area. With `visibility="auto"`, as in the examples on this page, it stays visible whenever the content overflows. Devices without a fine pointer, such as phones, and forced colors mode keep the system scrollbar.

## Examples

### Horizontal

### Both directions

A wide table scrolls in both directions with `orientation="both"`.

## Full documentation

The [Scroll Area documentation for Angular](https://coreui.io/scroll-area/angular/docs/) covers every option, including:

- [orientation](https://coreui.io/scroll-area/angular/docs/guides/orientation/)
- [reading and setting the scroll position](https://coreui.io/scroll-area/angular/docs/guides/scroll-position/)
- [customizing the size and color of the scrollbar](https://coreui.io/scroll-area/angular/docs/guides/customizing/)
- [right-to-left layouts](https://coreui.io/scroll-area/angular/docs/guides/rtl/)
- [accessibility](https://coreui.io/scroll-area/angular/docs/guides/accessibility/)
- [the `ScrollAreaComponent` API](https://coreui.io/scroll-area/angular/docs/api/scroll-area/)

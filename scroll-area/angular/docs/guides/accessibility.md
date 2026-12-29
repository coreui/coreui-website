# Angular Scroll Area Accessibility

> Name the scrolling viewport and preserve native keyboard and touch behavior.

## Keyboard access

Tab to the list in the [quickstart](https://coreui.io/scroll-area/angular/docs/getting-started/quickstart/) and use the arrow keys or Page Down to move through it.
The viewport has a tab stop only while it overflows on an enabled axis. The tracks add no tab stops.
Keep the focus outline visible and use native lists, headings and links inside the viewport.

## Accessible names

If the context does not identify the area, use `ariaLabelledby` to reference a visible heading.
When there is no heading, set `ariaLabel` to a short name such as “Recent orders”.
The component applies the name and `role="group"` to the viewport. A nonempty heading reference takes precedence over a direct label.

## System scrollbars

Forced colors and devices without a fine pointer use system scrollbars.
Native wheel and touch gestures still work over the content. Leave at least 14px of space beside buttons and links for the default track when it is visible.

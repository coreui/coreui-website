# Scroll Area Accessibility

> Name the scrolling viewport and preserve native keyboard and touch behavior.

## Keyboard access

Tab to the list in the [quickstart](https://coreui.io/scroll-area/docs/getting-started/quickstart/) and use the arrow keys or Page Down to move through it.
With a missing or `0` `tabindex`, the viewport has a tab stop only while it overflows on an enabled axis. The tracks add no tab stops.
Keep the focus outline visible and use native lists, headings and links inside the viewport.

## Accessible names

If the context does not identify the area, use `aria-labelledby` to reference a visible heading.
When there is no heading, set `aria-label` to a short name such as “Recent orders”.
Put it on the root. When the markup is generated, `aria-label`, `aria-labelledby` and `tabindex` move to the viewport together with `role="group"`, and `dispose()` returns them.

When you write the markup yourself, put the name and `role="group"` on `.scroll-area-viewport`. Set `tabindex="0"` in the initial markup so the area can receive keyboard focus before initialization. Any other `tabindex` stays as you set it. `dispose()` puts the original back.

## System scrollbars

Forced colors and devices without a fine pointer use system scrollbars.
Native wheel and touch gestures still work over the content. Leave at least 14px of space beside buttons and links for the default track when it is visible.

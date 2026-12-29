# Vue Offcanvas Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI Vue Offcanvas, ensuring compliance with WAI-ARIA guidelines.

## Accessibility

Since the offcanvas panel is conceptually a modal dialog, be sure to add `aria-labelledby="..."`—referencing the offcanvas title—to `<COffcanvas>`. Note that `<COffcanvas>` renders the native `<dialog>` element, which already provides the dialog role and focus management, so don't add `role`, `aria-modal`, `aria-hidden` or `tabindex` yourself. When the offcanvas is shown again while it closes and the focus is outside it, the focus moves to the element with `autofocus` in the offcanvas, else to its first focusable element, else to the offcanvas itself.

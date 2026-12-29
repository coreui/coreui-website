# React Close Button Component

> A generic close button component for dismissing content like modals and alerts.

## Example

Provide an option to dismiss or close a component with `<CCloseButton>`. The icon is drawn with a CSS mask, so it takes the element's own `color` and needs no variant property on a dark or colored surface.

```html
import React from 'react'
import { CCloseButton } from '@coreui/react'

export const CloseButtonExample = () => {
  return <CCloseButton />
}
```

## Disabled

Disabled close buttons change their `opacity`. We've also applied `pointer-events: none` and `user-select: none` to preventing hover and active states from triggering.

```html
import React from 'react'
import { CCloseButton } from '@coreui/react'

export const CloseButtonDisabledExample = () => {
  return <CCloseButton disabled />
}
```

## On a dark surface

A close button takes the color it inherits, so a surface that sets its own text color needs nothing extra. The same `<CCloseButton>` works on a dark toast, a dark offcanvas or an alert.

```html
import React from 'react'
import { CCloseButton } from '@coreui/react'

export const CloseButtonDarkSurfaceExample = () => {
  return (
    <>
      <CCloseButton />
      <CCloseButton disabled />
    </>
  )
}
```

`data-coreui-theme` on a section flips the tokens but paints nothing by itself, so give that section a surface — `.bg-body` and `.fg-body` read the flipped tokens — and the close button follows the text like everything else in it.

```html
import React from 'react'
import { CCloseButton } from '@coreui/react'

export const CloseButtonDarkExample = () => {
  return (
    <div data-coreui-theme="dark" className="bg-body fg-body p-4">
      <CCloseButton />
      <CCloseButton disabled />
    </div>
  )
}
```

## Accessibility

The close button has no text; `aria-label` names it, `Close` by default. Change it when "Close" does not say what is closed.

At rest the glyph is drawn at `.8` opacity, which keeps it at 3:1 or more against the theme colors of alerts, toasts, the sidebar and `.bg-*` surfaces with `.fg-contrast-*`, in light and dark mode. Under the pointer and with keyboard focus it is fully opaque. At `.75` the glyph on a full `danger` background measures 2.98:1, under 3:1, so check the surfaces you use before you lower `--cui-btn-close-opacity`. In forced colors mode the glyph is painted with `CanvasText` at the same opacities.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CCloseButton /&gt;](./api/#cclosebutton)

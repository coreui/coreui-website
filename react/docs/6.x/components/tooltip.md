# React Tooltip Component

> Documentation and examples for adding React Tooltips.

## Overview

Things to keep in mind when using the tooltip component:

- Tooltips with empty `content` render an empty box, so always provide content.
- Tooltips are appended to `document.body` by default, and to the dialog inside a modal dialog, so they show above it. Use the `container` prop to append them to a different element when a parent's styles interfere with the tooltip (like in our input groups, button groups, etc.).
- Tooltips cannot be triggered on hidden elements.
- Tooltips for disabled elements need to be activated on a wrapper element.
- When triggered by hyperlinks that span multiple lines, tooltips will be centered. Use `.text-nowrap` on your `<a>` elements to avoid this behavior.

Got all that? Great, let's see how they work with some examples.

## Examples

### Tooltips on links

Hover over the links below to see tooltips:

```html
import React from 'react'
import { CTooltip } from '@coreui/react'

export const TooltipOnLinksExample = () => {
  return (
    <p className="fg-2">
      Tight pants next level keffiyeh
      <CTooltip content="Tooltip text">
        <a href="#"> you probably </a>
      </CTooltip>
      haven&#39;t heard of them. Photo booth beard raw denim letterpress vegan messenger bag
      stumptown. Farm-to-table seitan, mcsweeney&#39;s fixie sustainable quinoa 8-bit american
      apparel
      <CTooltip content="Tooltip text">
        <a href="#"> have a </a>
      </CTooltip>
      terry richardson vinyl chambray. Beard stumptown, cardigans banh mi lomo thundercats. Tofu
      biodiesel williamsburg marfa, four loko mcsweeney&#39;s cleanse vegan chambray. A really
      ironic artisan
      <CTooltip content="Tooltip text">
        <a href="#"> whatever keytar </a>
      </CTooltip>
      scenester farm-to-table banksy Austin
      <CTooltip content="Tooltip text">
        <a href="#"> twitter handle </a>
      </CTooltip>
      freegan cred raw denim single-origin coffee viral.
    </p>
  )
}
```

### Custom tooltips

You can customize the appearance of tooltips using [CSS variables](./styling/#css-variables). We set a custom `style` to scope our custom appearance and use it to override some of the local CSS variables.

```html
import React from 'react'
import { CButton, CTooltip } from '@coreui/react'

export const TooltipCustomExample = () => {
  const customTooltipStyle = {
    '--cui-tooltip-bg': 'var(--cui-primary-base)',
  } as React.CSSProperties

  return (
    <CTooltip
      content="This top tooltip is themed via CSS variables."
      placement="top"
      style={customTooltipStyle}
    >
      <CButton theme="secondary">Custom tooltip</CButton>
    </CTooltip>
  )
}
```

### Theme variants

A tooltip reads the `.theme-{color}` slots, so a [theme class](https://coreui.io/react/docs/customize/components/#theme-variants) on the tip colors its surface and picks the contrasting text. Pass it through `className`; without one the tip keeps its default look, the page's foreground color.

```html
import React from 'react'
import { CButton, CTooltip } from '@coreui/react'

export const TooltipThemeVariantsExample = () => {
  return (
    <>
      <CTooltip className="theme-primary" content="Primary tooltip">
        <CButton variant="outline">Primary</CButton>
      </CTooltip>
      <CTooltip className="theme-secondary" content="Secondary tooltip">
        <CButton variant="outline">Secondary</CButton>
      </CTooltip>
      <CTooltip className="theme-success" content="Success tooltip">
        <CButton variant="outline">Success</CButton>
      </CTooltip>
      <CTooltip className="theme-danger" content="Danger tooltip">
        <CButton variant="outline">Danger</CButton>
      </CTooltip>
    </>
  )
}
```

### Directions

Hover over the buttons below to see the four directions: `top`, `end`, `bottom` and `start`.

```html
import React from 'react'
import { CButton, CTooltip } from '@coreui/react'

export const TooltipDirectionsExample = () => {
  return (
    <>
      <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus." placement="top">
        <CButton theme="secondary">Tooltip on top</CButton>
      </CTooltip>
      <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus." placement="end">
        <CButton theme="secondary">Tooltip at the end</CButton>
      </CTooltip>
      <CTooltip
        content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus."
        placement="bottom"
      >
        <CButton theme="secondary">Tooltip on bottom</CButton>
      </CTooltip>
      <CTooltip
        content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus."
        placement="start"
      >
        <CButton theme="secondary">Tooltip at the start</CButton>
      </CTooltip>
    </>
  )
}
```

`start` and `end` are logical: they follow the reading direction, so `end` is the right side in LTR and the left side in RTL.

#### Deprecated physical names

_Deprecated in 6.0.0._

`left` and `right` still work and behave exactly like `start` and `end` — they have always mirrored in RTL, so `right` never meant "the right side" there either. The logical names say that plainly; the physical ones are removed in v7.

```html
import React from 'react'
import { CButton, CTooltip } from '@coreui/react'

export const TooltipDeprecatedDirectionsExample = () => {
  return (
    <>
      <CTooltip
        content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus."
        placement="right"
      >
        <CButton theme="secondary">Tooltip on right</CButton>
      </CTooltip>
      <CTooltip
        content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus."
        placement="left"
      >
        <CButton theme="secondary">Tooltip on left</CButton>
      </CTooltip>
    </>
  )
}
```

### Responsive placement

Breakpoint prefixes make a placement responsive: `top md:end` reads as top below `md` and end from `md` up. The breakpoints are the Sass ones — `sm` 576px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. A bare placement with no prefix applies below the smallest one listed.

```html
import React from 'react'
import { CButton, CTooltip } from '@coreui/react'

export const TooltipResponsivePlacementExample = () => {
  return (
    <CTooltip content="Top below md, right from md up." placement="top md:right">
      <CButton theme="secondary">Responsive placement</CButton>
    </CTooltip>
  )
}
```

### Tooltips with HTML content

The `content` prop accepts any valid React node, so you can insert styled elements like `<em>`, `<strong>`, or `<u>` directly inside the tooltip. This is useful when you want to emphasize certain words, add inline formatting, or even insert icons.

```html
import React from 'react'
import { CButton, CTooltip } from '@coreui/react'

export const TooltipHtmlExample = () => {
  return (
    <CTooltip
      content={
        <>
          <em>Tooltip</em> <u>with</u> <b>HTML</b>
        </>
      }
    >
      <CButton theme="secondary">Tooltip with HTML</CButton>
    </CTooltip>
  )
}
```

### Tooltips on SVG elements

Wrap the link or button that holds the SVG in `<CTooltip>`, like any other trigger. An icon has no text, and `<CTooltip>` does not name its trigger, so put `aria-label` on that element, not on the `<svg>`, and hide the icon with `aria-hidden="true"`. The tooltip content is then read as the element's description.

```html
import React from 'react'
import { CTooltip } from '@coreui/react'

export const TooltipSvgExample = () => {
  return (
    <CTooltip content="Default tooltip">
      <a href="#" className="d-inline-block" aria-label="Hover or focus to see default tooltip">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="50"
          height="50"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <rect width="100%" height="100%" fill="#563d7c" />
          <circle cx="50" cy="50" r="30" fill="#007bff" />
        </svg>
      </a>
    </CTooltip>
  )
}
```

### Multiple anchors

One tooltip can serve many elements. Put `<CTooltipAnchor>` components as the direct children of `<CTooltip>`, each around one element and with its own `content`; every other prop comes from `<CTooltip>`. When the pointer or the focus moves to the next anchor, the tooltip slides there and changes its content instead of hiding and showing again. `<CTooltip>` renders no element of its own in this mode, so it can sit inside a button group.

```html
import React from 'react'
import { CButton, CButtonGroup, CTooltip, CTooltipAnchor } from '@coreui/react'

export const TooltipAnchorsExample = () => {
  return (
    <CButtonGroup role="group" aria-label="Text style">
      <CTooltip>
        <CTooltipAnchor content="Bold">
          <CButton variant="outline">B</CButton>
        </CTooltipAnchor>
        <CTooltipAnchor content="Italic">
          <CButton variant="outline">I</CButton>
        </CTooltipAnchor>
        <CTooltipAnchor content="Underline">
          <CButton variant="outline">U</CButton>
        </CTooltipAnchor>
      </CTooltip>
    </CButtonGroup>
  )
}
```

- On its way from an anchor to the tooltip the pointer may cross another anchor. The tooltip stays while the pointer keeps heading towards it, and moves to the anchor under the pointer once the pointer stops or turns away.
- An anchor without `content` shows no tooltip, so the others keep theirs. Other children of `<CTooltip>` render as they are, without a tooltip. Anchors may come from a list (`.map()`) or a fragment. At least one anchor has to be a child of `<CTooltip>` itself; once it is, anchors rendered deeper, inside components of your own, join the same tooltip.
- To give a disabled button a tooltip, put the anchor on a wrapper with `tabIndex={0}`, as in [Disabled elements](#disabled-elements). Focus lands on the wrapper, so let the content name the control and its state, as in "Italic is not available".
- `onMove` fires when the tooltip starts moving to another anchor and `onMoved` once it stands there, both with the new anchor element. `show`, `defaultShow` and `visible` are ignored in this mode; `onShowChange` reports the opening and the closing, not a move. `disabled` closes the tooltip and keeps it closed.
- The move animates `left` and `top` for 0.2 seconds. With `animation={false}` or reduced motion it jumps.
- Next to an anchor in another `<dialog>` or with another text direction, the tooltip closes and opens again instead of moving.

## Usage

A shown tooltip can be dismissed by pressing the <kbd>Escape</kbd> key, and a hover- or focus-triggered tooltip stays open while the pointer or focus is over the trigger or the tip itself — so users can reach interactive content inside it. It hides when the pointer leaves both. With `click` among the triggers, a click on the trigger pins the tooltip: it stays when the pointer or focus leaves, until <kbd>Escape</kbd> or another click on the trigger hides it. With several anchors, the pointer or focus moving to another anchor takes the tooltip there unpinned. When the pointer leaves the trigger for the tip, the tooltip stays while the pointer keeps heading for it across the gap between them, and the hide delay starts once the pointer stops or turns away. A focus-triggered tooltip also stays open after a press inside it, for example to select its text, and hides on the next click outside or when focus moves elsewhere. Together these satisfy the [WCAG 1.4.13 "Content on Hover or Focus"](https://www.w3.org/WAI/WCAG21/Understanding/content-on-hover-or-focus.html) success criterion (dismissable, hoverable, persistent). While shown, the tooltip passes its `id` to the child together with the child's own `aria-describedby`, so a CoreUI form field keeps its text and feedback in the description, and the child gets its own value back when the tooltip hides. When a tooltip hides while focus is on a link inside it, focus returns to its trigger. A tooltip shown inside a dialog, drawer or dropdown menu is dismissed on its own: the first <kbd>Escape</kbd> closes the tooltip and a subsequent one closes the container, and closing the container hides the tooltip with it; the focus then goes where the container sends it, not to the tooltip's trigger.

### Disabled elements

Elements with the disabled attribute aren’t interactive, meaning users cannot focus, hover, or click them to trigger a tooltip (or popover). As a workaround, you’ll want to trigger the tooltip from a wrapper `<div>` or `<span>`, ideally made keyboard-focusable using `tabindex="0"`.

```html
import React from 'react'
import { CButton, CTooltip } from '@coreui/react'

export const TooltipDisabledElementsExample = () => {
  return (
    <CTooltip content="Disabled tooltip" trigger={['hover', 'focus']}>
      <span className="d-inline-block" tabIndex={0}>
        <CButton theme="primary" disabled>
          Disabled button
        </CButton>
      </span>
    </CTooltip>
  )
}
```

When the disabled button holds only an icon, name the button with `aria-label`, not the wrapper. The wrapper has no role, so `aria-label` is not allowed on it; it takes its name from the button and its description from the tooltip.

```html
import React from 'react'
import { CButton, CTooltip } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'

export const TooltipDisabledIconExample = () => {
  return (
    <CTooltip content="Delete is not available" trigger={['hover', 'focus']}>
      <span className="d-inline-block" tabIndex={0}>
        <CButton theme="primary" disabled aria-label="Delete">
          <CIcon icon={cilTrash} />
        </CButton>
      </span>
    </CTooltip>
  )
}
```

## Controlled and uncontrolled

_Added in 6.0.0._

The tooltip works either way, and the prop you reach for is what picks the mode.

| | prop | who owns the visibility |
| --- | --- | --- |
| Uncontrolled | `defaultShow` | the tooltip, from that starting point |
| Controlled | `show` | your component |

`onShowChange` fires in **both** modes whenever the tooltip requests a visibility change — a trigger gesture (hover, focus, click), the Escape key, the dialog, drawer or menu it sits in closing or, in uncontrolled mode, any internal toggle. The deprecated `visible` prop keeps its old behavior and is ignored when `defaultShow` or `show` is set.

`onShowChange` is a request, not a report. To follow what is on screen, `onShow` and `onHide` fire when the tooltip starts showing or hiding (after `delay`, at once on Escape and when the dialog, drawer or menu around it closes, and only when the visibility actually changes), and `onShown` and `onHidden` once the transition has finished.

### Uncontrolled

Every example above is uncontrolled — the trigger gestures manage the tooltip. `defaultShow` seeds it visible on mount, and the gestures take over from there.

```jsx
<CTooltip content="Shown on load" defaultShow>
```

### Controlled

Pass `show` and the tooltip renders what you pass — trigger gestures only call `onShowChange` (the `delay` still applies as presentation, except on Escape and when the container closes, which hide it at once). That is what a **pinned** tooltip needs: while the checkbox holds `show` true, hovering away only requests a change the page does not grant.

```html
import React, { useState } from 'react'
import { CButton, CCheckbox, CFormField, CTooltip } from '@coreui/react'

export const TooltipControlledExample = () => {
  const [pinned, setPinned] = useState(true)
  const [hovered, setHovered] = useState(false)

  return (
    <>
      <CFormField className="mb-4">
        <CCheckbox
          checked={pinned}
          id="tooltipPinned"
          label="Pin the tooltip"
          onChange={(event) => setPinned(event.target.checked)}
        />
      </CFormField>
      <CTooltip
        content="Pinned tooltips stay put."
        show={pinned || hovered}
        onShowChange={setHovered}
      >
        <CButton theme="secondary">Hover me</CButton>
      </CTooltip>
    </>
  )
}
```

Use it when the visibility belongs to something else — an onboarding step, a validation hint that must stay put — and feed `onShowChange` back for the parts you still want the gestures to drive, as the example does while unpinned.

## Accessibility

- The tooltip is rendered with `role="tooltip"`. While it is shown, its `id` is added to the `aria-describedby` of the trigger, after the ids the trigger already has, so its content is read as the trigger's description. `<CTooltip>` does not name the trigger: give a trigger without text its own `aria-label`, on the control itself, not on a wrapper without a role.
- Put it on an element that already takes focus, such as a link, a button or a form control. Keep `focus` among the triggers so keyboard users get it too.

### Keyboard support

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | With the default `trigger` (`['hover', 'focus']`), focusing the trigger shows the tooltip and moving focus away hides it. |
| <kbd>Escape</kbd> | Hides the shown tooltip. When focus was inside it, focus returns to the trigger. |

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CTooltip /&gt;](./api/#ctooltip)

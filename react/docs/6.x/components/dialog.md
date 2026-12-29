# React Dialog Component

> React Dialog component built on the native <dialog> element — top layer rendering, blurred native backdrop, focus trapping, and accessible semantics out of the box.

## Overview

_Added in 6.0.0._

`<CDialog>` renders a popup on the native `<dialog>` element, so accessibility, focus management and the backdrop come from the browser rather than from a custom implementation. It carries the look Bootstrap 6 introduces under the same name — a centered floating panel over a blurred backdrop.

Dialog shares its behavior with [Modal](../modal/). Modal keeps the classic look and the v5 vocabulary; Dialog carries the new look and the `dialog-*` classes. Pick one — they are independent components, and **Modal is deprecated and removed in v7**.

What the native element provides:

- **Modal or non-modal** — `modal` (default `true`) promotes the dialog to the top layer with a backdrop and focus trapping; `modal={false}` leaves the page interactive.
- **A built-in backdrop** through the `::backdrop` pseudo-element. `backdrop="static"` locks clicks outside; `backdrop={false}` suppresses it visually.
- **Page scroll lock** — a modal dialog stops the page from scrolling. The root element gets `overflow: hidden` and the `dialog-open` class, and the space of the scrollbar that disappears goes to padding on the root and to a margin on full-width `.fixed-top`, `.fixed-bottom` and `.is-fixed` elements, so the page does not shift. The lock comes from the script, not the stylesheet, so it works with the per-component stylesheets too.
- **Escape handling** closes the dialog; with `keyboard={false}` no Escape closes it. A dialog that leaves the page interactive does not close on an <kbd>Escape</kbd> that ends an input method composition, repeats while the key is held, or that the page already handled. An <kbd>Escape</kbd> that clears a search field, closes a popover or comes from a dialog nested inside it is left to that element.
- **Panels inside it** — Menus, pickers and combobox panels open in the dialog close when it hides, and opening the dialog as a modal closes the ones open on the page. A click in such a panel or Escape pressed in it never closes the dialog.
- **Accessibility** — focus is trapped inside a modal dialog and returned to the trigger on close, also when one dialog was opened in place of another or the dialog unmounts open, with no `role`, `aria-modal`, `aria-hidden` or `tabIndex` in the markup. React's [`autoFocus` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-autofocus) has no effect in a dialog — React focuses the element on mount, before the dialog opens, so the focus never lands. Focus the element yourself once it opens: `onShow={() => inputRef.current?.focus()}`.
- **Animated open and close** — the exit transition, the `::backdrop` fade included, plays in every browser, because the dialog stays in the top layer until the transition ends.

## Example

Toggle a dialog by clicking the button below.

```html
import React, { useState } from 'react'
import {
  CButton,
  CDialog,
  CDialogBody,
  CDialogFooter,
  CDialogHeader,
  CDialogTitle,
} from '@coreui/react'

export const DialogExample = () => {
  const [show, setShow] = useState(false)

  return (
    <>
      <CButton theme="primary" onClick={() => setShow(true)}>
        Launch dialog
      </CButton>
      <CDialog aria-labelledby="dialogExampleLabel" show={show} onShowChange={setShow}>
        <CDialogHeader>
          <CDialogTitle id="dialogExampleLabel">Dialog title</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>Woohoo, you are reading this text in a dialog!</CDialogBody>
        <CDialogFooter>
          <CButton theme="secondary" onClick={() => setShow(false)}>
            Close
          </CButton>
          <CButton theme="primary">Save changes</CButton>
        </CDialogFooter>
      </CDialog>
    </>
  )
}
```

## Slide animations

Dialogs fade in and out by default. `animation` picks a different entry: `"slide-down"` comes in from above, `"slide-up"` from below — and the exit reverses it. The value names the variant rather than the direction, so further ones are added to the stylesheet without touching the prop.

```html
import React, { useState } from 'react'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/react'

type Animation = 'slide-up' | 'slide-down'

export const DialogSlideExample = () => {
  const [animation, setAnimation] = useState<Animation>('slide-down')
  const [show, setShow] = useState(false)

  const open = (value: Animation) => {
    setAnimation(value)
    setShow(true)
  }

  return (
    <>
      <div className="hstack gap-3">
        <CButton theme="primary" onClick={() => open('slide-down')}>
          Slide down
        </CButton>
        <CButton theme="primary" onClick={() => open('slide-up')}>
          Slide up
        </CButton>
      </div>
      {/* The variant is held past the close, or the exit would reverse a different entry. */}
      <CDialog
        aria-labelledby="dialogSlideExampleLabel"
        animation={animation}
        show={show}
        onShowChange={setShow}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogSlideExampleLabel">{animation}</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>The exit reverses the entry.</CDialogBody>
      </CDialog>
    </>
  )
}
```

## Static backdrop

With `backdrop="static"` the dialog does not close on a click outside — it plays a scale bounce instead.

```html
import React, { useState } from 'react'
import {
  CButton,
  CDialog,
  CDialogBody,
  CDialogFooter,
  CDialogHeader,
  CDialogTitle,
} from '@coreui/react'

export const DialogStaticBackdropExample = () => {
  const [show, setShow] = useState(false)

  return (
    <>
      <CButton theme="primary" onClick={() => setShow(true)}>
        Launch static backdrop dialog
      </CButton>
      <CDialog
        aria-labelledby="dialogStaticBackdropExampleLabel"
        backdrop="static"
        show={show}
        onShowChange={setShow}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogStaticBackdropExampleLabel">Dialog title</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          I will not close if you click outside of me. Use the close button or press Escape.
        </CDialogBody>
        <CDialogFooter>
          <CButton theme="secondary" onClick={() => setShow(false)}>
            Close
          </CButton>
        </CDialogFooter>
      </CDialog>
    </>
  )
}
```

## Confirmation

A dialog that stops the user to confirm an action takes `role="alertdialog"`, with `aria-describedby` pointing at the question so assistive technology gets it together with the title. Start the focus on the least destructive action. Without it the browser focuses the first focusable element, here the close button in the header. React's `autoFocus` has no effect in a dialog, so focus the button in `onShow`.

```html
import React, { useRef, useState } from 'react'
import {
  CButton,
  CDialog,
  CDialogBody,
  CDialogFooter,
  CDialogHeader,
  CDialogTitle,
} from '@coreui/react'

export const DialogConfirmationExample = () => {
  const [show, setShow] = useState(false)
  const cancelRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <CButton theme="danger" onClick={() => setShow(true)}>
        Delete file
      </CButton>
      <CDialog
        aria-describedby="dialogConfirmationExampleDescription"
        aria-labelledby="dialogConfirmationExampleLabel"
        backdrop="static"
        role="alertdialog"
        show={show}
        onShow={() => cancelRef.current?.focus()}
        onShowChange={setShow}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogConfirmationExampleLabel">Delete this file?</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          <p id="dialogConfirmationExampleDescription" className="mb-0">
            The file will be deleted permanently. You can't undo this.
          </p>
        </CDialogBody>
        <CDialogFooter>
          <CButton ref={cancelRef} theme="secondary" onClick={() => setShow(false)}>
            Cancel
          </CButton>
          <CButton theme="danger" onClick={() => setShow(false)}>
            Delete
          </CButton>
        </CDialogFooter>
      </CDialog>
    </>
  )
}
```

Deleting the file can also remove the element the dialog was opened from, such as an item of a list. The focus then has nowhere to return to and ends on the page itself. Move it yourself in `onHidden`. Focus the next item or, when the list is empty, its heading with `tabIndex={-1}`. After Cancel the focus returns to the button without any code.

```jsx
const [files, setFiles] = useState(['Report.pdf', 'Logo.svg', 'Notes.txt'])
const [file, setFile] = useState()
const [show, setShow] = useState(false)
const buttons = useRef({})
const cancelButton = useRef()
const nextFile = useRef()

const deleteFile = () => {
  const index = files.indexOf(file)
  nextFile.current = files[index + 1] ?? files[index - 1]
  setFiles(files.filter((name) => name !== file))
  setShow(false)
}

const focusNextFile = () => {
  buttons.current[nextFile.current]?.focus()
  nextFile.current = undefined
}

return (
  <>
    <ul>
      {files.map((name) => (
        <li key={name}>
          <CButton
            ref={(button) => {
              buttons.current[name] = button
            }}
            theme="danger"
            onClick={() => {
              setFile(name)
              setShow(true)
            }}
          >
            Delete {name}
          </CButton>
        </li>
      ))}
    </ul>
    <CDialog
      aria-labelledby="deleteFileLabel"
      role="alertdialog"
      show={show}
      onHidden={focusNextFile}
      onShow={() => cancelButton.current?.focus()}
      onShowChange={setShow}
    >
      <CDialogHeader>
        <CDialogTitle id="deleteFileLabel">Delete {file}?</CDialogTitle>
      </CDialogHeader>
      <CDialogFooter>
        <CButton ref={cancelButton} theme="secondary" onClick={() => setShow(false)}>
          Cancel
        </CButton>
        <CButton theme="danger" onClick={deleteFile}>
          Delete
        </CButton>
      </CDialogFooter>
    </CDialog>
  </>
)
```

## Backdrop

The backdrop reads three tokens from `:root` — `--cui-backdrop-color`, `--cui-backdrop-opacity` and `--cui-backdrop-blur` — and every overlay component paints it the same way. A dialog defaults to a dark scrim; the drawer defaults to a translucent tint of the page. Pick the other look with the `backdropVariant` prop — a [backdrop preset](https://coreui.io/react/docs/helpers/backdrop/) on the component: `translucent` here, `scrim` on a drawer; `backdrop={false}` on either drops the layer altogether.

```html
import React, { useState } from 'react'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/react'

export const DialogBackdropExample = () => {
  const [show, setShow] = useState(false)

  return (
    <>
      <CButton theme="primary" onClick={() => setShow(true)}>
        Launch dialog with a translucent backdrop
      </CButton>
      <CDialog
        aria-labelledby="dialogBackdropExampleLabel"
        backdropVariant="translucent"
        show={show}
        onShowChange={setShow}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogBackdropExampleLabel">Translucent backdrop</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          The page behind stays readable through a light tint instead of a dark scrim.
        </CDialogBody>
      </CDialog>
    </>
  )
}
```

## Scrolling long content

Add `scrollable` to scroll the dialog body while the header and footer stay put.

```html
import React, { useState } from 'react'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/react'

export const DialogScrollableExample = () => {
  const [show, setShow] = useState(false)

  return (
    <>
      <CButton theme="primary" onClick={() => setShow(true)}>
        Launch scrollable dialog
      </CButton>
      <CDialog
        aria-labelledby="dialogScrollableExampleLabel"
        scrollable
        show={show}
        onShowChange={setShow}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogScrollableExampleLabel">Scrollable body</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          {Array.from({ length: 20 }, (_, index) => (
            <p key={index}>
              Placeholder paragraph {index + 1} — the body scrolls while the header stays put.
            </p>
          ))}
        </CDialogBody>
      </CDialog>
    </>
  )
}
```

When the body opens with long text, start the focus at its first element: give it `tabIndex={-1}` and focus it in `onShow`. Otherwise the browser focuses the first focusable element, which can sit far down the body and scroll the start of the text out of view.

```jsx
const startRef = useRef(null)

return (
  <CDialog scrollable show={show} onShow={() => startRef.current?.focus()} aria-labelledby="termsLabel">
    <CDialogHeader>
      <CDialogTitle id="termsLabel">Terms of service</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>
      <p ref={startRef} tabIndex={-1}>...</p>
      ...
    </CDialogBody>
  </CDialog>
)
```

## Toggle between dialogs

A trigger inside an open dialog can swap to another one — the backdrop stays up, so there is no flash between them. Drive both from one piece of state rather than closing the first and opening the second.

```html
import React, { useState } from 'react'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/react'

export const DialogToggleExample = () => {
  const [open, setOpen] = useState<'first' | 'second' | undefined>()

  return (
    <>
      <CButton theme="primary" onClick={() => setOpen('first')}>
        Open first dialog
      </CButton>

      <CDialog
        aria-labelledby="dialogToggleFirstLabel"
        show={open === 'first'}
        onShowChange={(show) => !show && setOpen(undefined)}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogToggleFirstLabel">First dialog</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          <CButton theme="primary" onClick={() => setOpen('second')}>
            Open second dialog
          </CButton>
        </CDialogBody>
      </CDialog>

      <CDialog
        aria-labelledby="dialogToggleSecondLabel"
        show={open === 'second'}
        onShowChange={(show) => !show && setOpen(undefined)}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogToggleSecondLabel">Second dialog</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          <CButton theme="secondary" onClick={() => setOpen('first')}>
            Back to the first
          </CButton>
        </CDialogBody>
      </CDialog>
    </>
  )
}
```

## Non-modal dialogs

Set `modal={false}` to show the dialog without the top layer — no backdrop, no focus trap, and the rest of the page stays interactive.

```html
import React, { useState } from 'react'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/react'

export const DialogNonModalExample = () => {
  const [show, setShow] = useState(false)

  return (
    <>
      <CButton theme="primary" onClick={() => setShow(true)}>
        Launch non-modal dialog
      </CButton>
      <CDialog
        aria-labelledby="dialogNonModalExampleLabel"
        modal={false}
        show={show}
        onShowChange={setShow}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogNonModalExampleLabel">Non-modal</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          No backdrop, no focus trap — the rest of the page stays interactive and scrollable.
        </CDialogBody>
      </CDialog>
    </>
  )
}
```

## Optional sizes

Dialogs have four optional sizes.

| Size | Prop | Dialog width |
| --- | --- | --- |
| Small | `size="sm"` | `280px` |
| Default | — | `500px` |
| Large | `size="lg"` | `800px` |
| Extra large | `size="xl"` | `1140px` |
| Extra extra large | `size="2xl"` | `1440px` |

```html
import React, { useState } from 'react'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/react'

type Size = 'sm' | 'lg' | 'xl' | '2xl'

export const DialogSizesExample = () => {
  const [size, setSize] = useState<Size>('lg')
  const [show, setShow] = useState(false)

  const open = (value: Size) => {
    setSize(value)
    setShow(true)
  }

  return (
    <>
      <div className="hstack gap-3 flex-wrap">
        {(['sm', 'lg', 'xl', '2xl'] as const).map((value) => (
          <CButton key={value} theme="primary" onClick={() => open(value)}>
            {value} dialog
          </CButton>
        ))}
      </div>
      <CDialog
        aria-labelledby="dialogSizesExampleLabel"
        size={size}
        show={show}
        onShowChange={setShow}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogSizesExampleLabel">Size {size}</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>Placeholder content for the dialog body.</CDialogBody>
      </CDialog>
    </>
  )
}
```

## Fullscreen dialog

Add `fullscreen` for a dialog that covers the viewport. Pass a breakpoint instead — `sm`, `md`, `lg`, `xl` or `2xl` — to cover it only below that width and keep the floating panel above it.

```html
import React, { useState } from 'react'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/react'

export const DialogFullscreenExample = () => {
  const [show, setShow] = useState(false)

  return (
    <>
      <CButton theme="primary" onClick={() => setShow(true)}>
        Fullscreen dialog
      </CButton>
      <CDialog
        aria-labelledby="dialogFullscreenExampleLabel"
        fullscreen
        show={show}
        onShowChange={setShow}
      >
        <CDialogHeader>
          <CDialogTitle id="dialogFullscreenExampleLabel">Fullscreen</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>The dialog covers the entire viewport.</CDialogBody>
      </CDialog>
    </>
  )
}
```

## Dark variant

Add `dark` and the dialog flips the tokens its own surface reads, so the dialog and everything in it — including the close button — turns dark on a light page.

```html
import React, { useState } from 'react'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/react'

export const DialogDarkExample = () => {
  const [show, setShow] = useState(false)

  return (
    <>
      <CButton theme="primary" onClick={() => setShow(true)}>
        Open dark dialog
      </CButton>
      <CDialog aria-labelledby="dialogDarkExampleLabel" dark show={show} onShowChange={setShow}>
        <CDialogHeader>
          <CDialogTitle id="dialogDarkExampleLabel">Dark dialog</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          The surface, the text and the dividers all read the flipped tokens.
        </CDialogBody>
      </CDialog>
    </>
  )
}
```

## Controlled and uncontrolled

The dialog works either way, and the prop you reach for is what picks the mode.

| | prop | who owns the open state |
| --- | --- | --- |
| Uncontrolled | `defaultShow` | the dialog, from that starting point |
| Controlled | `show` | your component |

`onShowChange` fires in **both** modes whenever the dialog requests an open-state change — a dismiss gesture (Escape, a click on the backdrop) or, in uncontrolled mode, any internal toggle — so you can watch the state without taking it over. The deprecated `visible` prop keeps its old behavior and is ignored when `defaultShow` or `show` is set.

Your own `onCancel`, `onClick` and `onKeyDown` on the dialog run after its own handling, so they see a dismissal already requested. To keep the dialog open, turn the gesture off with `keyboard={false}` or `backdrop="static"`.

### Uncontrolled

Give the dialog a starting point and let it close itself — dismiss gestures are handled internally.

```jsx
<CDialog defaultShow>
```

### Controlled

Pass `show` and the dialog renders what you pass. Dismiss gestures call `onShowChange(false)`, and you close the dialog by setting `show` to `false`. To keep the dialog open on Escape or a click on the backdrop, use `keyboard={false}` or `backdrop="static"`.

```html
import React, { useState } from 'react'
import {
  CButton,
  CDialog,
  CDialogBody,
  CDialogFooter,
  CDialogHeader,
  CDialogTitle,
} from '@coreui/react'

export const DialogControlledExample = () => {
  const [show, setShow] = useState(false)

  return (
    <>
      <CButton theme="primary" onClick={() => setShow(true)}>
        Launch dialog
      </CButton>
      <CDialog aria-labelledby="dialogControlledExampleLabel" show={show} onShowChange={setShow}>
        <CDialogHeader>
          <CDialogTitle id="dialogControlledExampleLabel">Controlled dialog</CDialogTitle>
        </CDialogHeader>
        <CDialogBody>
          The dialog renders what the state says. Escape and the backdrop click land in
          <code> onShowChange</code>, and feeding them back is what closes the dialog.
        </CDialogBody>
        <CDialogFooter>
          <CButton theme="secondary" onClick={() => setShow(false)}>
            Close
          </CButton>
        </CDialogFooter>
      </CDialog>
    </>
  )
}
```

Use it when the open state belongs to something else, like a route.

## Accessibility

The native `<dialog>` carries the semantics: a modal dialog traps focus, marks the rest of the page inert and returns focus to the trigger on close, and it is exposed as a dialog to assistive technology without any ARIA attribute of ours. Give the dialog an accessible name by pointing `aria-labelledby` at your `<CDialogTitle>`. For a dialog that stops the user to confirm an action, set `role="alertdialog"` ([Confirmation](#confirmation)). Choose where the focus starts when the dialog opens: a form at its first field, a confirmation at the least destructive action, long content at the first element of the body with `tabIndex={-1}` ([Scrolling long content](#scrolling-long-content)). React's `autoFocus` has no effect in a dialog, so focus the element in `onShow`. When the dialog is shown again while it closes and the focus is outside it, the focus moves to the element with `autofocus` in the dialog, else to its first focusable element, else to the dialog itself.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CDialog /&gt;](./api/#cdialog)
- [&lt;CDialogBody /&gt;](./api/#cdialogbody)
- [&lt;CDialogFooter /&gt;](./api/#cdialogfooter)
- [&lt;CDialogHeader /&gt;](./api/#cdialogheader)
- [&lt;CDialogTitle /&gt;](./api/#cdialogtitle)

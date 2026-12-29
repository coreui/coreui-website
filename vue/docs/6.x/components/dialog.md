# Vue Dialog Component

> Vue Dialog component built on the native <dialog> element — top layer rendering, blurred native backdrop, focus trapping, and accessible semantics out of the box.

## Overview

_Added in 6.0.0._

`<CDialog>` renders a popup on the native `<dialog>` element, so accessibility, focus management and the backdrop come from the browser rather than from a custom implementation. It carries the look Bootstrap 6 introduces under the same name — a centered floating panel over a blurred backdrop.

Dialog shares its behavior with [Modal](../modal/). Modal keeps the classic look and the v5 vocabulary; Dialog carries the new look and the `dialog-*` classes. Pick one — they are independent components, and **Modal is deprecated and removed in v7**.

What the native element provides:

- **Modal or non-modal** — `modal` (default `true`) promotes the dialog to the top layer with a backdrop and focus trapping; `:modal="false"` leaves the page interactive.
- **A built-in backdrop** through the `::backdrop` pseudo-element. `backdrop="static"` locks clicks outside; `:backdrop="false"` suppresses it visually.
- **Page scroll lock** — a modal dialog stops the page from scrolling. The root element gets `overflow: hidden` and the `dialog-open` class, and the space of the scrollbar that disappears goes to padding on the root and to a margin on full-width `.fixed-top`, `.fixed-bottom` and `.is-fixed` elements, so the page does not shift. The lock comes from the script, not the stylesheet, so it works with the per-component stylesheets too.
- **Escape handling** closes the dialog; with `:keyboard="false"` no Escape closes it. A dialog that leaves the page interactive does not close on an <kbd>Escape</kbd> that ends an input method composition, repeats while the key is held, or that the page already handled. An <kbd>Escape</kbd> that clears a search field, closes a popover or comes from a dialog nested inside it is left to that element.
- **Panels inside it** — Menus, pickers and combobox panels open in the dialog close when it hides, and opening the dialog as a modal closes the ones open on the page. A click in such a panel or Escape pressed in it never closes the dialog.
- **Accessibility** — focus is trapped inside a modal dialog and returned to the trigger on close, also when one dialog was opened in place of another or the dialog unmounts open, with no `role`, `aria-modal`, `aria-hidden` or `tabindex` in the markup.
- **Animated open and close** — the exit transition, the `::backdrop` fade included, plays in every browser, because the dialog stays in the top layer until the transition ends.

## Example

Toggle a dialog by clicking the button below.

```html
<template>
  <CButton theme="primary" @click="show = true">Launch dialog</CButton>
  <CDialog v-model:show="show" aria-labelledby="dialogExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogExampleLabel">Dialog title</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>Woohoo, you are reading this text in a dialog!</CDialogBody>
    <CDialogFooter>
      <CButton theme="secondary" @click="show = false">Close</CButton>
      <CButton theme="primary">Save changes</CButton>
    </CDialogFooter>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CDialog,
  CDialogBody,
  CDialogFooter,
  CDialogHeader,
  CDialogTitle,
} from '@coreui/vue'

const show = ref(false)
</script>
```

## Slide animations

Dialogs fade in and out by default. `animation` picks a different entry: `"slide-down"` comes in from above, `"slide-up"` from below — and the exit reverses it. The value names the variant rather than the direction, so further ones are added to the stylesheet without touching the prop.

```html
<template>
  <div class="hstack gap-3">
    <CButton theme="primary" @click="open('slide-down')">Slide down</CButton>
    <CButton theme="primary" @click="open('slide-up')">Slide up</CButton>
  </div>
  <!-- The variant is held past the close, or the exit would reverse a different entry. -->
  <CDialog v-model:show="show" :animation="animation" aria-labelledby="dialogSlideExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogSlideExampleLabel">{{ animation }}</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>The exit reverses the entry.</CDialogBody>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/vue'

const animation = ref('slide-down')
const show = ref(false)

const open = (value) => {
  animation.value = value
  show.value = true
}
</script>
```

## Static backdrop

With `backdrop="static"` the dialog does not close on a click outside — it plays a scale bounce instead.

```html
<template>
  <CButton theme="primary" @click="show = true">Launch static backdrop dialog</CButton>
  <CDialog v-model:show="show" backdrop="static" aria-labelledby="dialogStaticBackdropExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogStaticBackdropExampleLabel">Dialog title</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>
      I will not close if you click outside of me. Use the close button or press Escape.
    </CDialogBody>
    <CDialogFooter>
      <CButton theme="secondary" @click="show = false">Close</CButton>
    </CDialogFooter>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CDialog,
  CDialogBody,
  CDialogFooter,
  CDialogHeader,
  CDialogTitle,
} from '@coreui/vue'

const show = ref(false)
</script>
```

## Confirmation

A dialog that stops the user to confirm an action takes `role="alertdialog"`, with `aria-describedby` pointing at the question so assistive technology gets it together with the title. Put `autofocus` on the least destructive action. Without it the browser focuses the first focusable element, here the close button in the header.

```html
<template>
  <CButton theme="danger" @click="show = true">Delete file</CButton>
  <CDialog
    v-model:show="show"
    aria-describedby="dialogConfirmationExampleDescription"
    aria-labelledby="dialogConfirmationExampleLabel"
    backdrop="static"
    role="alertdialog"
  >
    <CDialogHeader>
      <CDialogTitle id="dialogConfirmationExampleLabel">Delete this file?</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>
      <p id="dialogConfirmationExampleDescription" class="mb-0">
        The file will be deleted permanently. You can't undo this.
      </p>
    </CDialogBody>
    <CDialogFooter>
      <CButton theme="secondary" autofocus @click="show = false">Cancel</CButton>
      <CButton theme="danger" @click="show = false">Delete</CButton>
    </CDialogFooter>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CDialog,
  CDialogBody,
  CDialogFooter,
  CDialogHeader,
  CDialogTitle,
} from '@coreui/vue'

const show = ref(false)
</script>
```

Deleting the file can also remove the element the dialog was opened from, such as an item of a list. The focus then has nowhere to return to and ends on the page itself. Move it yourself in the `hidden` event. Focus the next item or, when the list is empty, its heading with `tabindex="-1"`. After Cancel the focus returns to the button without any code.

```vue
<template>
  <ul>
    <li v-for="name in files" :key="name">
      <CButton
        :ref="(button) => (buttons[name] = button?.$el)"
        theme="danger"
        @click="askToDelete(name)"
      >
        Delete {{ name }}
      </CButton>
    </li>
  </ul>
  <CDialog
    v-model:show="show"
    aria-labelledby="deleteFileLabel"
    role="alertdialog"
    @hidden="focusNextFile"
  >
    <CDialogHeader>
      <CDialogTitle id="deleteFileLabel">Delete {{ file }}?</CDialogTitle>
    </CDialogHeader>
    <CDialogFooter>
      <CButton theme="secondary" autofocus @click="show = false">Cancel</CButton>
      <CButton theme="danger" @click="deleteFile">Delete</CButton>
    </CDialogFooter>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogFooter, CDialogHeader, CDialogTitle } from '@coreui/vue'

const files = ref(['Report.pdf', 'Logo.svg', 'Notes.txt'])
const file = ref()
const show = ref(false)
const buttons = {}
let nextFile

const askToDelete = (name) => {
  file.value = name
  show.value = true
}

const deleteFile = () => {
  const index = files.value.indexOf(file.value)
  nextFile = files.value[index + 1] ?? files.value[index - 1]
  files.value.splice(index, 1)
  show.value = false
}

const focusNextFile = () => {
  buttons[nextFile]?.focus()
  nextFile = undefined
}
</script>
```

## Backdrop

The backdrop reads three tokens from `:root` — `--cui-backdrop-color`, `--cui-backdrop-opacity` and `--cui-backdrop-blur` — and every overlay component paints it the same way. A dialog defaults to a dark scrim; the drawer defaults to a translucent tint of the page. Pick the other look with the `backdrop-variant` prop — a [backdrop preset](https://coreui.io/vue/docs/helpers/backdrop/) on the component: `translucent` here, `scrim` on a drawer; `:backdrop="false"` on either drops the layer altogether.

```html
<template>
  <CButton theme="primary" @click="show = true">Launch dialog with a translucent backdrop</CButton>
  <CDialog
    v-model:show="show"
    backdrop-variant="translucent"
    aria-labelledby="dialogBackdropExampleLabel"
  >
    <CDialogHeader>
      <CDialogTitle id="dialogBackdropExampleLabel">Translucent backdrop</CDialogTitle>
    </CDialogHeader>
    <CDialogBody
      >The page behind stays readable through a light tint instead of a dark scrim.</CDialogBody
    >
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/vue'

const show = ref(false)
</script>
```

## Scrolling long content

Add `scrollable` to scroll the dialog body while the header and footer stay put.

```html
<template>
  <CButton theme="primary" @click="show = true">Launch scrollable dialog</CButton>
  <CDialog v-model:show="show" scrollable aria-labelledby="dialogScrollableExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogScrollableExampleLabel">Scrollable body</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>
      <p v-for="index in 20" :key="index">
        Placeholder paragraph {{ index }} — the body scrolls while the header stays put.
      </p>
    </CDialogBody>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/vue'

const show = ref(false)
</script>
```

When the body opens with long text, start the focus at its first element: give it `tabindex="-1"` and `autofocus`. Otherwise the browser focuses the first focusable element, which can sit far down the body and scroll the start of the text out of view.

```vue
<CDialog v-model:show="show" scrollable aria-labelledby="termsLabel">
  <CDialogHeader>
    <CDialogTitle id="termsLabel">Terms of service</CDialogTitle>
  </CDialogHeader>
  <CDialogBody>
    <p tabindex="-1" autofocus>...</p>
    ...
  </CDialogBody>
</CDialog>
```

## Toggle between dialogs

A trigger inside an open dialog can swap to another one — the backdrop stays up, so there is no flash between them. Drive both from one piece of state rather than closing the first and opening the second.

```html
<template>
  <CButton theme="primary" @click="open = 'first'">Open first dialog</CButton>

  <CDialog
    :show="open === 'first'"
    aria-labelledby="dialogToggleFirstLabel"
    @update:show="(show) => !show && (open = undefined)"
  >
    <CDialogHeader>
      <CDialogTitle id="dialogToggleFirstLabel">First dialog</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>
      <CButton theme="primary" @click="open = 'second'">Open second dialog</CButton>
    </CDialogBody>
  </CDialog>

  <CDialog
    :show="open === 'second'"
    aria-labelledby="dialogToggleSecondLabel"
    @update:show="(show) => !show && (open = undefined)"
  >
    <CDialogHeader>
      <CDialogTitle id="dialogToggleSecondLabel">Second dialog</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>
      <CButton theme="secondary" @click="open = 'first'">Back to the first</CButton>
    </CDialogBody>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/vue'

const open = ref()
</script>
```

## Non-modal dialogs

Set `:modal="false"` to show the dialog without the top layer — no backdrop, no focus trap, and the rest of the page stays interactive.

```html
<template>
  <CButton theme="primary" @click="show = true">Launch non-modal dialog</CButton>
  <CDialog v-model:show="show" :modal="false" aria-labelledby="dialogNonModalExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogNonModalExampleLabel">Non-modal</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>
      No backdrop, no focus trap — the rest of the page stays interactive and scrollable.
    </CDialogBody>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/vue'

const show = ref(false)
</script>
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
<template>
  <div class="hstack gap-3 flex-wrap">
    <CButton v-for="value in sizes" :key="value" theme="primary" @click="open(value)">
      {{ value }} dialog
    </CButton>
  </div>
  <CDialog v-model:show="show" :size="size" aria-labelledby="dialogSizesExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogSizesExampleLabel">Size {{ size }}</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>Placeholder content for the dialog body.</CDialogBody>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/vue'

const sizes = ['sm', 'lg', 'xl', '2xl']
const size = ref('lg')
const show = ref(false)

const open = (value) => {
  size.value = value
  show.value = true
}
</script>
```

## Fullscreen dialog

Add `fullscreen` for a dialog that covers the viewport. Pass a breakpoint instead — `sm`, `md`, `lg`, `xl` or `2xl` — to cover it only below that width and keep the floating panel above it.

```html
<template>
  <CButton theme="primary" @click="show = true">Fullscreen dialog</CButton>
  <CDialog v-model:show="show" fullscreen aria-labelledby="dialogFullscreenExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogFullscreenExampleLabel">Fullscreen</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>The dialog covers the entire viewport.</CDialogBody>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/vue'

const show = ref(false)
</script>
```

## Dark variant

Add `dark` and the dialog flips the tokens its own surface reads, so the dialog and everything in it — including the close button — turns dark on a light page.

```html
<template>
  <CButton theme="primary" @click="show = true">Open dark dialog</CButton>
  <CDialog v-model:show="show" dark aria-labelledby="dialogDarkExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogDarkExampleLabel">Dark dialog</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>The surface, the text and the dividers all read the flipped tokens.</CDialogBody>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CDialog, CDialogBody, CDialogHeader, CDialogTitle } from '@coreui/vue'

const show = ref(false)
</script>
```

## Usage with v-model

Bind `v-model:show` and the dialog renders what your state says. Dismiss gestures emit `update:show` with `false`, and `v-model:show` closes the dialog. To keep the dialog open on Escape or a click on the backdrop, use `:keyboard="false"` or `backdrop="static"`.

```html
<template>
  <CButton theme="primary" @click="show = true">Launch dialog</CButton>
  <CDialog v-model:show="show" aria-labelledby="dialogControlledExampleLabel">
    <CDialogHeader>
      <CDialogTitle id="dialogControlledExampleLabel">Controlled dialog</CDialogTitle>
    </CDialogHeader>
    <CDialogBody>
      The dialog renders what the state says. Escape and the backdrop click land in
      <code>update:show</code>, and feeding them back is what closes the dialog.
    </CDialogBody>
    <CDialogFooter>
      <CButton theme="secondary" @click="show = false">Close</CButton>
    </CDialogFooter>
  </CDialog>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CDialog,
  CDialogBody,
  CDialogFooter,
  CDialogHeader,
  CDialogTitle,
} from '@coreui/vue'

const show = ref(false)
</script>
```

Use it when the open state belongs to something else, like a route.

### Initial open state

Give the dialog a starting point and let it close itself — dismiss gestures are handled internally.

```vue
<CDialog show>
```

`update:show` fires either way whenever the dialog requests an open-state change — a dismiss gesture (Escape, a click on the backdrop) or any internal toggle — so you can watch the state without taking it over. The deprecated `visible` prop keeps its old behavior and is ignored when `show` is set.

## Accessibility

The native `<dialog>` carries the semantics: a modal dialog traps focus, marks the rest of the page inert and returns focus to the trigger on close, and it is exposed as a dialog to assistive technology without any ARIA attribute of ours. Give the dialog an accessible name by pointing `aria-labelledby` at your `<CDialogTitle>`. For a dialog that stops the user to confirm an action, set `role="alertdialog"` ([Confirmation](#confirmation)). Choose where the focus starts when the dialog opens, with `autofocus`: a form at its first field, a confirmation at the least destructive action, long content at the first element of the body with `tabindex="-1"` ([Scrolling long content](#scrolling-long-content)). When the dialog is shown again while it closes and the focus is outside it, the focus moves to the element with `autofocus` in the dialog, else to its first focusable element, else to the dialog itself.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CDialog /&gt;](./api/#cdialog)
- [&lt;CDialogBody /&gt;](./api/#cdialogbody)
- [&lt;CDialogFooter /&gt;](./api/#cdialogfooter)
- [&lt;CDialogHeader /&gt;](./api/#cdialogheader)
- [&lt;CDialogTitle /&gt;](./api/#cdialogtitle)

# Bootstrap Dialog

> Bootstrap Dialog component built on the native <dialog> element — top layer rendering, blurred native backdrop, focus trapping, and accessible semantics out of the box.

## Overview

_Added in 6.0.0._

The Dialog component renders popups on the browser's native `<dialog>` element, providing built-in accessibility, focus management, and backdrop handling without the complexity of custom implementations. It follows the design Bootstrap 6 introduces under the same name — a centered floating panel over a blurred backdrop.

Dialog shares its base behavior with [Modal](https://coreui.io/bootstrap/docs/components/modal/). Modal keeps the classic modal look and the v5 vocabulary; Dialog carries the new Bootstrap 6 look and the `dialog-*` classes. Pick one for your markup. Modal is built on Dialog, so loading Modal also loads Dialog.

Key features of the native dialog:

- **Modal or non-modal** via `showModal()` / `show()` — `modal: true` (default) promotes the dialog to the browser's top layer with a backdrop and focus trapping; `modal: false` renders it non-modally, leaving the page interactive.
- **Built-in backdrop** using the `::backdrop` pseudo-element, with a blur effect; set `backdrop: "static"` to lock clicks outside, or `backdrop: false` to visually suppress it.
- **Page scroll lock** — a modal dialog stops the page from scrolling. The root element gets `overflow: hidden` and the `dialog-open` class, and the space of the scrollbar that disappears goes to padding on the root and to a margin on full-width `.fixed-top`, `.fixed-bottom` and `.is-fixed` elements, so the page does not shift. The lock comes from the script, not the stylesheet, so it works with the per-component stylesheets too.
- **Escape key handling** closes the dialog by default; set `keyboard: false` and no Escape closes it. A dialog that leaves the page interactive does not close on an <kbd>Escape</kbd> that ends an input method composition, repeats while the key is held, or that the page already handled. An <kbd>Escape</kbd> that clears a search field, closes a popover or comes from a dialog nested inside it is left to that element.
- **Panels inside it** — Menus, pickers and combobox panels open in the dialog close when it hides, and opening the dialog as a modal closes the ones open on the page. A click in such a panel or <kbd>Esc</kbd> pressed in it never closes the dialog.
- **Accessibility** — focus is trapped inside modal dialogs and returned to the trigger on close, also when one dialog was opened in place of another, with native `<dialog>` ARIA semantics: no `role`, `aria-modal`, `aria-hidden`, or `tabindex` attributes in the markup.
- **Animated open and close** — the exit transition (including the `::backdrop` fade) plays in every browser, because the plugin keeps the dialog in the top layer until the transition ends.

## Example

Toggle a dialog by clicking the button below.

<dialog class="dialog" id="exampleDialog" aria-labelledby="exampleDialogLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogLabel">Dialog title</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>This is a native dialog element. It uses the browser's built-in modal behavior for accessibility and focus management.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-coreui-dismiss="dialog">Close</button>
    <button type="button" class="btn-solid theme-primary">Save changes</button>
  </div>
</dialog>

```html
<button type="button" class="btn-solid theme-primary" data-coreui-toggle="dialog" data-coreui-target="#exampleDialog">
  Open dialog
</button>

<dialog class="dialog" id="exampleDialog" aria-labelledby="exampleDialogLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogLabel">Dialog title</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>This is a native dialog element.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-coreui-dismiss="dialog">Close</button>
    <button type="button" class="btn-solid theme-primary">Save changes</button>
  </div>
</dialog>
```

## Slide animations

Dialogs fade in and out by default. Add `.dialog-slide-down` to slide in from above, or `.dialog-slide-up` to slide in from below — the exit reverses the entry.

<dialog class="dialog dialog-slide-down" id="exampleDialogSlideDown" aria-labelledby="exampleDialogSlideDownLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogSlideDownLabel">Slide down</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>This dialog slides in from above.</p>
  </div>
</dialog>

<dialog class="dialog dialog-slide-up" id="exampleDialogSlideUp" aria-labelledby="exampleDialogSlideUpLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogSlideUpLabel">Slide up</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>This dialog slides in from below.</p>
  </div>
</dialog>

```html
<dialog class="dialog dialog-slide-down">...</dialog>
<dialog class="dialog dialog-slide-up">...</dialog>
```

To disable animation entirely, add `.dialog-instant`.

## Static backdrop

When backdrop is set to `static`, the dialog will not close when clicking outside of it — it plays a scale "bounce" instead.

<dialog class="dialog" id="exampleDialogStatic" data-coreui-backdrop="static" aria-labelledby="exampleDialogStaticLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogStaticLabel">Dialog title</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>I will not close if you click outside of me. Use the close button or press Escape.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-coreui-dismiss="dialog">Close</button>
    <button type="button" class="btn-solid theme-primary">Understood</button>
  </div>
</dialog>

## Confirmation

A dialog that stops the user to confirm an action takes `role="alertdialog"`, with `aria-describedby` pointing at the question so assistive technology gets it together with the title. Put `autofocus` on the least destructive action. Without it the browser focuses the first focusable element, here the close button in the header.

<dialog class="dialog" id="exampleDialogConfirmation" role="alertdialog" data-coreui-backdrop="static" aria-labelledby="exampleDialogConfirmationLabel" aria-describedby="exampleDialogConfirmationDescription">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogConfirmationLabel">Delete this file?</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p id="exampleDialogConfirmationDescription">The file will be deleted permanently. You can't undo this.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-coreui-dismiss="dialog" autofocus>Cancel</button>
    <button type="button" class="btn-solid theme-danger" data-coreui-dismiss="dialog">Delete</button>
  </div>
</dialog>

```html
<dialog class="dialog" id="confirmDelete" role="alertdialog" data-coreui-backdrop="static" aria-labelledby="confirmDeleteLabel" aria-describedby="confirmDeleteDescription">
  <div class="dialog-header">
    <h5 class="dialog-title" id="confirmDeleteLabel">Delete this file?</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p id="confirmDeleteDescription">The file will be deleted permanently. You can't undo this.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-coreui-dismiss="dialog" autofocus>Cancel</button>
    <button type="button" class="btn-solid theme-danger">Delete</button>
  </div>
</dialog>
```

Deleting the file can also remove the element the dialog was opened from, such as an item of a list. The focus then has nowhere to return to and ends on the page itself. Move it yourself once the dialog has closed: when the promise from `hide()` resolves, as below, or in a `hidden.coreui.dialog` listener. Focus the next item or, when the list is empty, its heading with `tabindex="-1"`. After Cancel the focus returns to the button without any code.

```html
<ul>
  <li>Report.pdf <button type="button" class="btn-solid theme-danger" data-coreui-toggle="dialog" data-coreui-target="#confirmDelete">Delete Report.pdf</button></li>
  <li>Logo.svg <button type="button" class="btn-solid theme-danger" data-coreui-toggle="dialog" data-coreui-target="#confirmDelete">Delete Logo.svg</button></li>
</ul>
```

```js
const confirmDelete = document.getElementById('confirmDelete')
let deleteButton

confirmDelete.addEventListener('show.coreui.dialog', event => {
  deleteButton = event.relatedTarget
})

confirmDelete.querySelector('.theme-danger').addEventListener('click', async () => {
  const item = deleteButton.closest('li')
  const nextItem = item.nextElementSibling ?? item.previousElementSibling

  item.remove()
  await coreui.Dialog.getInstance(confirmDelete).hide()
  nextItem?.querySelector('button').focus()
})
```

## Backdrop

The backdrop reads three tokens from `:root` — `--cui-backdrop-color`, `--cui-backdrop-opacity` and `--cui-backdrop-blur` — and every overlay component paints it the same way. A dialog defaults to a dark scrim; the drawer defaults to a translucent tint of the page. Pick the other look with a [backdrop preset](https://coreui.io/bootstrap/docs/helpers/backdrop/) on the element: `.backdrop-translucent` here, `.backdrop-scrim` on a drawer, `.backdrop-none` on either.

<dialog class="dialog backdrop-translucent" id="exampleDialogTranslucent" aria-labelledby="exampleDialogTranslucentLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogTranslucentLabel">Translucent backdrop</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>The page behind stays readable through a light tint instead of a dark scrim.</p>
  </div>
</dialog>

```html
<dialog class="dialog backdrop-translucent" id="exampleDialogTranslucent" aria-labelledby="exampleDialogTranslucentLabel">
  …
</dialog>
```

## Scrolling long content

Add `.dialog-scrollable` — the header and footer stay fixed while the dialog body scrolls.

<dialog class="dialog dialog-scrollable" id="exampleDialogScrollable" aria-labelledby="exampleDialogScrollableLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogScrollableLabel">Dialog title</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>This is some placeholder content to show the scrolling behavior for dialogs. We use repeated line breaks to demonstrate how content can exceed minimum inner height, thereby showing inner scrolling.</p>
    <br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
    <p>This content should appear at the bottom after you scroll.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-coreui-dismiss="dialog">Close</button>
    <button type="button" class="btn-solid theme-primary">Save changes</button>
  </div>
</dialog>

```html
<dialog class="dialog dialog-scrollable">
  ...
</dialog>
```

When the body opens with long text, start the focus at its first element: give it `tabindex="-1"` and `autofocus`. Otherwise the browser focuses the first focusable element, which can sit far down the body and scroll the start of the text out of view.

```html
<dialog class="dialog dialog-scrollable" aria-labelledby="termsLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="termsLabel">Terms of service</h5>
  </div>
  <div class="dialog-body">
    <p tabindex="-1" autofocus>...</p>
    ...
  </div>
  ...
</dialog>
```

## Toggle between dialogs

When a trigger sits inside an open dialog, the component swaps to the target dialog seamlessly — the backdrop stays up without flashing. The swap fires `show.coreui.dialog` on the target and `hide.coreui.dialog` on the open dialog before it changes either one; when a handler cancels either event, or one of the two dialogs is still opening or closing, the open dialog stays as it is. A toggle trigger that targets its own open dialog does nothing. Use `data-coreui-dismiss="dialog"` to close it.

```html
<dialog class="dialog" id="exampleDialogToggle" aria-labelledby="exampleDialogToggleLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogToggleLabel">Dialog 1</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    Show a second dialog and hide this one with the button below.
  </div>
  <div class="dialog-footer">
    <button class="btn-solid theme-primary" data-coreui-target="#exampleDialogToggle2" data-coreui-toggle="dialog">Open second dialog</button>
  </div>
</dialog>
<dialog class="dialog" id="exampleDialogToggle2" aria-labelledby="exampleDialogToggleLabel2">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogToggleLabel2">Dialog 2</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    Hide this dialog and show the first with the button below.
  </div>
  <div class="dialog-footer">
    <button class="btn-solid theme-primary" data-coreui-target="#exampleDialogToggle" data-coreui-toggle="dialog">Back to first</button>
  </div>
</dialog>
<button class="btn-solid theme-primary" data-coreui-target="#exampleDialogToggle" data-coreui-toggle="dialog">Open first dialog</button>
```

## Non-modal dialogs

Set the `modal` option to `false` to show the dialog without the top layer — no backdrop, no focus trap, and the rest of the page stays interactive.

<dialog class="dialog" id="exampleDialogNonModal" data-coreui-modal="false" aria-labelledby="exampleDialogNonModalLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="exampleDialogNonModalLabel">Non-modal dialog</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>The rest of the page stays interactive while this dialog is open.</p>
  </div>
</dialog>

```html
<dialog class="dialog" id="myDialog" data-coreui-modal="false">
  ...
</dialog>
```

## Optional sizes

Dialogs have four optional sizes, available via modifier classes placed on the `<dialog class="dialog">`.

| Size | Class | Dialog width |
| --- | --- | --- |
| Small | `.dialog-sm` | `280px` |
| Default | <span class="fg-2">None</span> | `500px` |
| Large | `.dialog-lg` | `800px` |
| Extra large | `.dialog-xl` | `1140px` |
| Extra extra large | `.dialog-2xl` | `1440px` |

```html
<dialog class="dialog dialog-2xl">...</dialog>
<dialog class="dialog dialog-xl">...</dialog>
<dialog class="dialog dialog-lg">...</dialog>
<dialog class="dialog dialog-sm">...</dialog>
```

## Fullscreen dialog

Pop up a dialog that covers the user viewport, via modifier classes placed on the `<dialog class="dialog">`.

| Class | Availability |
| --- | --- |
| `.dialog-fullscreen` | Always |
| `.dialog-fullscreen-sm-down` | `576px` |
| `.dialog-fullscreen-md-down` | `768px` |
| `.dialog-fullscreen-lg-down` | `1024px` |
| `.dialog-fullscreen-xl-down` | `1280px` |
| `.dialog-fullscreen-2xl-down` | `1536px` |

```html
<dialog class="dialog dialog-fullscreen-sm-down">
  ...
</dialog>
```

## Dark variant

Put `data-coreui-theme="dark"` on the `<dialog>` and it flips the tokens its own surface reads, so the dialog and everything in it — including the close button — turns dark on a light page.

<dialog class="dialog" id="darkDialog" data-coreui-theme="dark" aria-labelledby="darkDialogLabel">
  <div class="dialog-header">
    <h5 class="dialog-title" id="darkDialogLabel">Dark dialog</h5>
    <button type="button" class="btn-close" data-coreui-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">
    <p>The surface, the text and the dividers all read the flipped tokens.</p>
  </div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-coreui-dismiss="dialog">Close</button>
  </div>
</dialog>

```html
<dialog class="dialog" data-coreui-theme="dark">
  ...
</dialog>
```

## Accessibility

Be sure to add `aria-labelledby="..."`, referencing the dialog title, to the `<dialog>`. Additionally, you may give a description of your dialog with `aria-describedby`. The native `<dialog>` element already provides the dialog role, `aria-modal` semantics, focus trapping, and background inertness — don't add `aria-modal`, `aria-hidden`, or `tabindex` to it yourself. The one role you set is `alertdialog`, on a dialog that stops the user to confirm an action ([Confirmation](#confirmation)).

When the dialog opens, the browser focuses the element with `autofocus`, else the first focusable element. Choose where the focus starts:

- a form: its first field;
- a confirmation: the least destructive action;
- long content: the first element of the body, with `tabindex="-1"` and `autofocus` ([Scrolling long content](#scrolling-long-content)).

## Usage

### Via data attributes

Set `data-coreui-toggle="dialog"` on a controller element, like a button, along with a `data-coreui-target="#foo"` or `href="#foo"` to target a specific dialog to toggle. Dismiss from within with `data-coreui-dismiss="dialog"`.

### Via JavaScript

```js
const myDialog = new coreui.Dialog(document.getElementById('myDialog'), options)
// or
const myDialogAlternative = new coreui.Dialog('#myDialog', options)
```

### Options

Options can be passed using data attributes or JavaScript. To do this, append an option name to `data-coreui-`, such as `data-coreui-backdrop="static"`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | boolean, `'static'` | `true` | Shows the native `::backdrop` behind the dialog. Alternatively, specify `static` for a backdrop which doesn't close the dialog when clicked, or `false` to visually suppress it. A click counts only when it lands on the backdrop, outside the dialog's box: both the press and the release for a pointer, the click itself otherwise. Selecting text in the dialog and releasing the button over the backdrop, or clicking the dialog's border, does nothing. |
| `keyboard` | boolean | `true` | Closes the dialog when escape key is pressed. With `false`, no Escape closes it; one that clears a search field or closes a popover inside it does only that. Give such a dialog a visible close button, because keyboard and screen reader users lose Escape as a way out. With `false`, and whenever it does not open as a modal, the component sets `closedby="none"` on it, so a browser that supports the attribute (Chrome 134, Firefox 141, Safari 27.3) sends it no close request. An older one can still close it on a close request it does not let the page refuse, such as the back gesture on Android; the usual `hide` and `hidden` events fire then. |
| `modal` | boolean | `true` | Opens the dialog in the browser's top layer with a backdrop and focus trapping. Set to `false` for a non-modal dialog that leaves the rest of the page interactive. |

### Methods

> #### Promises and transitions
> 
> **Methods that show or hide a component return a promise.** The promise resolves when the transition ends, so `await` continues at the same moment a `shown.coreui.*` or `hidden.coreui.*` listener runs. The methods still return immediately and never block the caller. Closing the dialog while it opens, with `hide()`, `toggle()`, its trigger, Escape, a click on the backdrop or a dismiss button, closes it from where its opening animation got to: `hide.coreui.dialog` and `hidden.coreui.dialog` fire, `shown.coreui.dialog` does not, and the promises of both `show()` and `hide()` resolve at `hidden`. Opening it again while it closes, with `show()`, `toggle()` or its trigger (a click reaches the trigger only when the page stays interactive, with `modal: false`), takes the same dialog back from where its closing got to: `show.coreui.dialog` and `shown.coreui.dialog` fire, `hidden.coreui.dialog` does not, the promises of both `hide()` and `show()` resolve at `shown`, and the focus, when it was outside, moves to the element with `autofocus` in the dialog, else to its first focusable element, else to the dialog itself. A toggle inside the dialog that targets the same dialog does nothing, so it neither closes the dialog nor brings it back during the exit; close it from inside with `data-coreui-dismiss="dialog"` or `hide()`. Any other call while the component is transitioning does nothing and resolves right away.
> 
> [Refer to our JavaScript documentation for further details](https://coreui.io/bootstrap/docs/getting-started/javascript/#promises-and-transitions).

| Method | Description |
| --- | --- |
| `dispose` | Destroys an element's dialog. (Removes stored data on the DOM element) |
| `getInstance` | *Static* method which allows you to get the dialog instance associated with a DOM element. |
| `getOrCreateInstance` | *Static* method which allows you to get the dialog instance associated with a DOM element, or create a new one in case it wasn't initialized. |
| `handleUpdate` | Provided for API consistency with Modal — the native `<dialog>` needs no manual adjustments. |
| `hide` | Manually hides a dialog. **Returns a promise that resolves after the dialog is hidden** (i.e. after the `hidden.coreui.dialog` event occurs). |
| `show` | Manually opens a dialog. **Returns a promise that resolves after the dialog is shown** (i.e. after the `shown.coreui.dialog` event occurs). Also, you can pass a DOM element as an argument that can be received in the dialog events (as the `relatedTarget` property). |
| `toggle` | Manually toggles a dialog. **Returns a promise that resolves after the dialog is shown or hidden** (i.e. after the `shown.coreui.dialog` or `hidden.coreui.dialog` event occurs). |

### Events

All dialog events are fired at the dialog itself (i.e. at the `<dialog class="dialog">`).

| Event | Description |
| --- | --- |
| `cancel.coreui.dialog` | This event is fired when the dialog is dismissed with the escape key or another close request of the browser, such as the back gesture on Android, right before hiding starts. |
| `hidden.coreui.dialog` | This event is fired when the dialog has finished being hidden from the user (will wait for CSS transitions to complete). |
| `hide.coreui.dialog` | This event is fired immediately when the `hide` instance method has been called. |
| `hidePrevented.coreui.dialog` | This event is fired when the dialog is shown, its backdrop is `static` and a click outside of the dialog is performed. The event is also fired once per press of the escape key, not while the key is held, while it is open as a modal and the `keyboard` option is set to `false` and the focus is inside it; with the focus on the page, a browser that supports `closedby` sends no close request, so nothing happens. |
| `show.coreui.dialog` | This event fires immediately when the `show` instance method is called. If caused by a click, the clicked element is available as the `relatedTarget` property of the event. |
| `shown.coreui.dialog` | This event is fired when the dialog has been made visible to the user (will wait for CSS transitions to complete). If caused by a click, the clicked element is available as the `relatedTarget` property of the event. |

```js
const myDialogEl = document.getElementById('myDialog')
myDialogEl.addEventListener('hidden.coreui.dialog', event => {
  // do something...
})
```

## Customizing

### CSS variables

Dialogs use local CSS variables on `.dialog` for enhanced real-time customization.

```scss
$dialog-tokens: defaults(
  (
    --cui-dialog-zindex: var(--cui-z-dialog),
    --cui-dialog-padding-y: var(--cui-spacer),
    --cui-dialog-padding-x: var(--cui-spacer),
    --cui-dialog-width: 500px,
    --cui-dialog-margin: 1.75rem,
    --cui-dialog-color: var(--cui-fg-body),
    --cui-dialog-bg: var(--cui-bg-body),
    --cui-dialog-border-color: var(--cui-border-color-translucent),
    --cui-dialog-border-width: var(--cui-border-width),
    --cui-dialog-border-radius: var(--cui-radius-7),
    --cui-dialog-inner-border-radius: calc(var(--cui-dialog-border-radius) - var(--cui-dialog-border-width)),
    --cui-dialog-box-shadow: var(--cui-box-shadow-lg),
    --cui-dialog-transition-property: #{"opacity, transform, visibility"},
    --cui-dialog-transition-duration: .3s,
    --cui-dialog-transition-timing: var(--cui-transition-timing-overlay),
    --cui-dialog-backdrop-bg: color-mix(in oklch, var(--cui-backdrop-color) var(--cui-backdrop-opacity), transparent),
    --cui-dialog-backdrop-blur: var(--cui-backdrop-blur),
    --cui-dialog-header-padding-y: var(--cui-spacer),
    --cui-dialog-header-padding-x: var(--cui-spacer),
    --cui-dialog-header-border-color: var(--cui-border-color-translucent),
    --cui-dialog-header-border-width: var(--cui-border-width),
    --cui-dialog-title-line-height: var(--cui-body-line-height),
    --cui-dialog-footer-padding-y: var(--cui-spacer),
    --cui-dialog-footer-padding-x: var(--cui-spacer),
    --cui-dialog-footer-border-color: var(--cui-border-color-translucent),
    --cui-dialog-footer-border-width: var(--cui-border-width),
    --cui-dialog-footer-gap: .5rem,
    --cui-dialog-slide-distance: 3rem,
    --cui-dialog-scale-transform: scale(1.02),
  ),
  $dialog-tokens
);
```

### Sass maps

Each entry is one `.dialog-{size}` class and the width it sets, and the map merges with your overrides — add a key to define a size, or set one to `null` to drop it:

```scss
$dialog-sizes: () !default;
$dialog-sizes: defaults(
  (
    sm: 280px,
    lg: 800px,
    xl: 1140px,
    "2xl": 1440px,
  ),
  $dialog-sizes
);
```

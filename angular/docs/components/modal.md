# Angular Modal Component

> Angular Modal component is a lightweight, multi-purpose popup for adding dialogs to your app. Examples show how to customize it.

## Examples

### Modal components

Below is a static modal: its `position` and `display` are overridden. It includes a modal header, a modal body (required for `padding`), and an optional modal footer. Whenever possible, include a modal header with a dismiss action, or provide another explicit dismiss action.

### Live demo

Click the button below: the modal slides down and fades in from the top of the page.

### Static backdrop

With `backdrop` set to `static`, the modal does not close when the user clicks outside it.
Each click outside it, and each <kbd>Escape</kbd> while `keyboard` is on, emits `closePrevented` instead of closing the modal.

### Portal

By default, `c-modal` renders in place in the DOM. It sits on top of everything else purely through `position: fixed` and stacking. An ancestor with its own containing block (e.g. via `transform`, `filter`, or `perspective`) traps that fixed positioning and clips the modal. Set the `portal` input to move the modal's host element into `container` while it's visible. `container` takes an `Element` or a function returning one. Default: `document.body`. On close, the host element returns to its original position.

### Scrolling long content

A modal too long for the user's viewport or device scrolls independently of the page.

### Scrollable

Add the `scrollable` prop to make the modal body scrollable.

### Vertically centered

Add `alignment="center"` to `c-modal` for a vertically centered modal.

Centered scrollable

### Tooltips and popovers

Place `cTooltip` and `cPopover` within modals as needed. Closing a modal also dismisses any tooltips and popovers within it.
A tooltip or popover shown inside a dialog is dismissed on its own. The first <kbd>Escape</kbd> closes it. The next one closes the dialog. Pressed before the tooltip or popover appears, <kbd>Escape</kbd> closes the dialog.

### Toggle between modals

Toggle between modals by juggling `cModalToggle` values. __Multiple modals cannot be opened at the same time.__ This method toggles between two separate modals.

### Optional sizes

Modals have four optional sizes, set via modifier props on `c-modal`. They kick in at certain breakpoints to avoid horizontal scrollbars on narrower viewports.

| Size | Property value | Modal max-width |
| ---- | ----------- | ---- |
| Small | `sm` | `300px` |
| Default | _none_ | `500px` |
| Large | `lg` | `800px` |
| Extra Large | `xl` | `1140px` |
| Extra Extra Large <span class="badge bg-info badge-sm">~5.7.45</span> | `xxl` | `1320px` |

### Fullscreen Modal

The `fullscreen` property makes the modal cover the user's viewport.

| `fullscreen` value | Availability |
| ---- | ----------- |
| `true` | _Always_ |
| `sm` | _Below_ `576px` |
| `md` | _Below_ `768px` |
| `lg` | _Below_ `992px` |
| `xl` | _Below_ `1200px` |
| `xxl` | _Below_ `1400px` |

## Accessibility

Add `aria-labelledby="..."`, referencing the modal title, to `c-modal`. You may also describe the dialog with `aria-describedby` on `c-modal`. You don't need to add `role="dialog"`. We add it automatically while the modal is open.

When the modal opens, focus moves to the element marked with `cdkFocusInitial`. Without one, it moves to the first tabbable element in the modal, or to the modal itself when it has none. When it closes, focus returns to the `cModalToggle` that opened it. Without such a toggle, or when it is hidden or disabled, focus returns to the element that had it when the modal opened. When a toggle inside a modal opens another modal, the first one closes. Focus then returns through that chain. Closing the second modal returns focus to the element that opened the first one. So does switching back to the first modal and closing it. Focus moved to another element outside the modal before it closes stays there.

With `[focus]="false"`, the modal neither moves focus into itself when it opens nor keeps it inside. The modal is still `aria-modal`, so move focus into it yourself once it is shown. Focus that the user takes into the modal still returns on close.

The modal ignores an <kbd>Escape</kbd> already handled with `preventDefault()` by another component, such as an open dropdown inside it.

## API reference

### Modal Module

```typescript
import { ModalModule } from '@coreui/angular';

@NgModule({
    imports: [ModalModule,]
})
export class AppModule { }
```

### c-modal
_component_

```jsx
import { ModalComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `alignment` | `'top' \| 'center'` | `'top'` | Align the modal in the center or top of the screen. |
| `ariaModal` | `boolean` | `false` | Set aria-modal html attr for modal |
| `backdrop` | `boolean \| 'static'` | `true` | Apply a backdrop on the body while the modal is open. |
| `container` | `Element \| object \| null` | `document.body` | Appends the angular modal to a specific element. You can pass an HTML element or function that returns a single element. By default, `document.body`. |
| `focus` | `boolean` | `true` | Moves focus into the modal when shown and keeps it there while open. |
| `fullscreen` | `boolean \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | `undefined` | Set modal to cover the entire user viewport. |
| `id` | `string` | `undefined` | HTML id attribute, used to toggle the modal by id. Without it, the `id` property holds a generated id that is not rendered. |
| `keyboard` | `boolean` | `true` | Closes the modal when the escape key is pressed, unless another handler already prevented its default. |
| `portal` | `boolean` | `false` | Generates modal using a portal |
| `role` | `string` | `'dialog'` | Default role for modal |
| `scrollable` | `boolean` | `false` | Create a scrollable modal that allows scrolling the modal body. |
| `size` | `'sm' \| 'lg' \| 'xl' \| 'xxl'` | `undefined` | Size the component small, large, extra large, or extra extra large. |
| `transition` | `boolean` | `true` | Remove animation to create a modal that simply appears rather than fades in to view. |
| `visible` | `boolean` | `false` | Toggle the visibility of modal component. |

### Events

| Name | Description |
| --- | --- |
| `closePrevented` | Event triggered when a modal with `backdrop="static"` stays open after a click on the backdrop, or after the escape key with `keyboard` on. |
| `visibleChange` | Event triggered on visible change |

### c-modal-body
_component_

```jsx
import { ModalBodyComponent } from '@coreui/angular'
```

### c-modal-footer
_component_

```jsx
import { ModalFooterComponent } from '@coreui/angular'
```

### c-modal-header
_component_

```jsx
import { ModalHeaderComponent } from '@coreui/angular'
```

### cModalTitle
_directive_

```jsx
import { ModalTitleDirective } from '@coreui/angular'
```

### cModalToggle
_directive_

```jsx
import { ModalToggleDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cModalToggle` | `string` | `undefined` | Html id attr of modal to dismiss. |

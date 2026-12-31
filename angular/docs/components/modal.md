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

### Unmounting content

_Added in 5.7.50._

The content of a closed modal stays in the DOM. To create it on open and destroy it once the modal is hidden, put it in `@if` with the `mounted()` signal of the modal. `mounted()` is `true` from opening until the hide transition ends.

- State inside the content is lost on close. Keep what must survive in the page.
- Leave the `ngModel` fields of a form around the modal outside the `@if`. Destroyed fields leave the form, with their values and validation.
- The content stays live during the hide transition. Clear the data it reads in an `effect()`, once `mounted()` turns `false`. Cleared on close, `selected()!.name` throws and the modal stays open.
- To clear the data on close anyway, read it through an alias: `@if (modal.mounted() && selected(); as row)`. The content then leaves at the start of the transition.
- A modal reopened during the hide transition keeps the same content. Key a form by its record: `@for (row of [selected()]; track row?.id)`.
- Use `mounted()` for the content only. Bind the opener to `visible()`: focus returns to it while the hide transition runs.
- Declare a modal opened from this one next to this `c-modal`, not inside it.
- Give each modal in a template its own reference name. A repeated name reads the first modal.
- Components projected through your own wrapper of `c-modal` are still created with the page. Let the wrapper take an `<ng-template>` and render it inside the `@if`.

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

- Name the modal with `aria-labelledby` on `c-modal`, pointing at its title. Add `aria-describedby` for a description. `role="dialog"` is set while the modal is open.
- While the modal is open, the rest of the page is `inert`. Toasters (except `position="static"`), tooltips, popovers, `[popover]` elements and `aria-live` elements in `body` stay live.
- On open, focus moves to the `cdkFocusInitial` element, else to the first tabbable element, else to the modal.
- On close, focus returns to the `cModalToggle` that opened the modal. If it is missing, hidden or disabled, focus returns to the element focused before opening. A toggle that opens another modal closes the first one. Closing the last one returns focus to the element that opened the first.
- To focus a page element on close, do it after the next render, or in `(visibleChange)` when it reports `false` after the modal was open. `focus()` on the page does nothing while the modal is open.

  ```ts
  readonly #injector = inject(Injector);

  save() {
    this.visible.set(false);
    afterNextRender(() => this.nameInput().nativeElement.focus(), { injector: this.#injector });
  }
  ```

- `[focus]="false"` turns off the initial focus and the focus trap. Move focus into the modal yourself. It still returns on close.
- An <kbd>Escape</kbd> already handled with `preventDefault()`, for example by an open dropdown, does not close the modal.
- Only elements become `inert`. Loose text in an ancestor of the modal stays readable: use `portal`, or a wrapper without loose text.
- Elements added while the modal is open next to it, next to its ancestors or in `body` stay live until the next modal, offcanvas or sidebar drawer opens.
- A live region inside the page is `inert` until the modal closes.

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
| `alignment` | `'top' \| 'center'` | `'top'` | Alignment of the modal on the screen. |
| `ariaModal` | `boolean` | `false` | `aria-modal` attribute of the modal. |
| `backdrop` | `boolean \| 'static'` | `true` | Backdrop on the body while the modal is open. |
| `container` | `Element \| (() => Element \| null) \| null` | `document.body` | Element to append the modal to with `portal`: an HTML element or a function returning one. |
| `focus` | `boolean` | `true` | Moves focus into the modal when shown and keeps it there while open. |
| `fullscreen` | `boolean \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | `undefined` | Covers the entire viewport. |
| `id` | `string` | `undefined` | HTML id, used to toggle the modal by id. Without it, the `id` property holds a generated id, not rendered. |
| `keyboard` | `boolean` | `true` | Closes the modal on the escape key, unless another handler prevented its default. |
| `portal` | `boolean` | `false` | Renders the modal through a portal. |
| `role` | `string` | `'dialog'` | Role of the modal. |
| `scrollable` | `boolean` | `false` | Scrollable modal body. |
| `size` | `'sm' \| 'lg' \| 'xl' \| 'xxl'` | `undefined` | Size of the component. |
| `transition` | `boolean` | `true` | Fade animation. `false`: the modal simply appears instead of fading in. |
| `visible` | `boolean` | `false` | Modal visibility. |

### Events

| Name | Description |
| --- | --- |
| `closePrevented` | Emits when a `backdrop="static"` modal stays open after a backdrop click, or the escape key with `keyboard` on. |
| `visibleChange` | Emits on visible change. |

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
| `cModalToggle` | `string` | `undefined` | HTML id of the modal to toggle. Without it, closes the open modals. |

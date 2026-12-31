# Angular Offcanvas Component

> Angular Offcanvas component adds hidden sidebars to your project for navigation, shopping carts, and more.

## Examples

### Live demo

### Placement

The default placement is `start`. Change it with the `placement` prop:
- `placement="start"` places offcanvas on the left of the viewport (shown above)
- `placement="end"` places offcanvas on the right of the viewport
- `placement="top"` places offcanvas on the top of the viewport
- `placement="bottom"` places offcanvas on the bottom of the viewport

### Backdrop and Scroll

Scrolling the `body` element is disabled while an offcanvas is open, with or without its backdrop. It is enabled again once the closing transition ends. Set `scroll` to allow body scrolling. A change to `scroll` also applies while the offcanvas is open. Use `backdrop` to toggle the backdrop. Without the backdrop, the offcanvas is not modal and the page stays live (see [Accessibility](#accessibility)).

### Static Backdrop

With `backdrop` set to `static`, the offcanvas does not close when the user clicks outside it or presses `Esc`.

### Portal

By default, `c-offcanvas` renders in place in the DOM. It sits on top of everything else purely through `position: fixed` and stacking. An ancestor with its own containing block (e.g. via `transform`, `filter`, or `perspective`) traps that fixed positioning and clips the offcanvas. Set the `portal` input to move the offcanvas's host element into `container` while it's visible. `container` takes an `Element` or a function returning one. Default: `document.body`. On close, the host element returns to its original position.

### Responsive

Responsive offcanvas hides the content outside the viewport below the specified breakpoint. Above that breakpoint, the content is displayed as usual.

### Dark offcanvas

Use the `.text-bg-dark` utility class to change the offcanvas appearance.

## Accessibility

- Name the offcanvas with `aria-labelledby` on `c-offcanvas`, pointing at its title. `role="dialog"` is set while the offcanvas is open.
- With a backdrop, the offcanvas is modal: `aria-modal="true"`, Tab stays inside, and the rest of the page is `inert`, as under a [modal](https://coreui.io/angular/docs/components/modal/#accessibility).
- Without a backdrop (`[backdrop]="false"`), it is not modal: no `aria-modal`, Tab can leave it, and the page stays live.
- A responsive offcanvas at or above its breakpoint stays in the page and is not a dialog.
- On close, focus returns to the `cOffcanvasToggle` that opened it. If it is missing, hidden or disabled, focus returns to the element focused before opening.
- To focus a page element on close, do it after the next render, or in `(visibleChange)` when it reports `false` after the offcanvas was open. Without a backdrop, focus moved before closing stays too.
- An <kbd>Escape</kbd> already handled with `preventDefault()`, for example by an open dropdown, does not close the offcanvas.

## API reference

### Offcanvas Module

```typescript
import { OffcanvasModule } from '@coreui/angular';

@NgModule({
    imports: [OffcanvasModule,]
})
export class AppModule { }
```

### c-offcanvas
_component_

```jsx
import { OffcanvasComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaModal` | `boolean` | `true` | `aria-modal` attribute of the offcanvas. |
| `backdrop` | `boolean \| 'static'` | `true` | Backdrop on the body while the offcanvas is open. |
| `container` | `Element \| (() => Element \| null) \| null` | `document.body` | Element to append the offcanvas to with `portal`: an HTML element or a function returning one. |
| `dark` | `boolean` | `false` | Dark color scheme. On `cTheme`, overrides `colorScheme`. |
| `id` | `string` | ``offcanvas-${this.placement()}-${nextId++}`` | HTML id. `OffcanvasService` actions can target the offcanvas by it. |
| `keyboard` | `boolean` | `true` | Closes the offcanvas on the escape key, unless another handler prevented its default. |
| `placement` | `string` | `'start'` | Offcanvas placement. |
| `portal` | `boolean` | `false` | Renders the offcanvas through a portal. |
| `responsive` | `boolean \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | `true` | Hides content outside the viewport from the given breakpoint down. |
| `role` | `string` | `'dialog'` | Role, rendered while the offcanvas is open. |
| `scroll` | `boolean` | `false` | Body scrolling while the offcanvas is open. Changes apply while open. |
| `visible` | `boolean` | `false` | Offcanvas visibility. |

### Events

| Name | Description |
| --- | --- |
| `visibleChange` | Emits on visible change. |

### c-offcanvas-body
_component_

```jsx
import { OffcanvasBodyComponent } from '@coreui/angular'
```

### c-offcanvas-header
_component_

```jsx
import { OffcanvasHeaderComponent } from '@coreui/angular'
```

### cOffcanvasTitle
_directive_

```jsx
import { OffcanvasTitleDirective } from '@coreui/angular'
```

### cOffcanvasToggle
_directive_

```jsx
import { OffcanvasToggleDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cOffcanvasToggle` | `string` | `undefined` | HTML id of the offcanvas to toggle. |

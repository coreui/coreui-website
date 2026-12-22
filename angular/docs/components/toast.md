# Angular Toast Component

> Push notifications to your visitors with an Angular toast, a lightweight, customizable alert message.

## Overview

Angular toasts are lightweight notifications mimicking the push notifications popularized by mobile and desktop
operating systems. They’re built with flexbox, so they’re easy to align and position.

Things to know about toasts:

- Toasts are hidden by default (`visible` is `false`).
- Toasts hide automatically after `delay` (default `5000` ms) unless you set `[autohide]="false"`.
- A toaster stays live while a modal, an offcanvas with a backdrop or the sidebar drawer makes the rest of the page
  `inert`. A toaster with `position="static"` does not.

## Examples

### Basic toast

For extensible, predictable toasts, we recommend a header and a body. Toast headers use `display: flex`, so our margin
and flexbox utilities can align their content.

Toasts require very little markup. At a minimum, a single element must contain your "toasted" content. We strongly
encourage a dismiss button. The close button of `c-toast-header` is named `Close`. Set `ariaCloseLabel` to name it in
the page's language.

### Translucent

Toasts are slightly translucent to blend in with what's below them.

### Stacking

Wrap toasts in a `c-toaster` container to stack them with some vertical spacing.

### Custom content

Customize toasts by removing sub-components, tweaking them with utilities, or adding your own markup. This simpler
toast drops the default `c-toast-header`, adds a `cButtonClose`, and uses some flexbox utilities to adjust the layout.

You can also add controls and components to toasts.

### Color schemes

Building on the example above, create toast color schemes with our color and background utilities. Here, the `c-toast`
has `color="primary"` and the `.text-white` class. The close button has the white property set. For a crisp edge,
`.border-0` removes the default border.

### Placement

Place toasts where you need them. The top right or top middle is often used for notifications.

## API reference

### Toast Module

```typescript
import { ToastModule } from '@coreui/angular';

@NgModule({
    imports: [ToastModule,]
})
export class AppModule { }
```

### c-toast
_component_

`exportAs: cToast`

```jsx
import { ToastComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `autohide` | `boolean` | `true` | Hides the toast automatically. |
| `color` | `string` | `''` | Themed color of the component. |
| `delay` | `number` | `5000` | Delay hiding the toast (ms). |
| `dynamic` | `boolean` | - | Toast created by `ToasterComponent.addToast()`, not declared in the template. |
| `fade` | `boolean` | `true` | Fade transition. |
| `placement` | `string` | `undefined` | Placement within the toaster. Set by `ToasterComponent`. |
| `role` | `string` | `'alert'` | ARIA role attribute. |
| `visible` | `boolean` | `false` | Visibility of the component. |

### Events

| Name | Description |
| --- | --- |
| `timer` | Emits on timer tick. |
| `visibleChange` | Emits on visibility change. |

### c-toast-body
_component_

`exportAs: cToastBody`

```jsx
import { ToastBodyComponent } from '@coreui/angular'
```

### c-toast-content
_component_

```jsx
import { ToastContentComponent } from '@coreui/angular'
```

### c-toast-header
_component_

`exportAs: cToastHeader`

```jsx
import { ToastHeaderComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaCloseLabel` | `string` | `'Close'` | Accessible name of the close button. |
| `closeButton` | `boolean` | `true` | Shows a close button. |

### c-toaster
_component_

`exportAs: cToaster`

```jsx
import { ToasterComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `string` | `ToasterPlacement.TopEnd` | Toaster placement. |
| `position` | `string` | `'absolute'` | Toaster position. |

### cToastClose
_directive_

`exportAs: cToastClose`

```jsx
import { ToastCloseDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cToastClose` | `ToastComponent` | - | Toast to close. |

# Angular Spinner Component

> Indicate the loading state of a component or page with CoreUI Angular spinners.

## About

CoreUI "spinners" show the loading state in your projects. Show or hide them from the template, for example with `@if (loading) { <c-spinner /> }`. Customize their appearance, alignment, and sizing with our utility classes.

For accessibility, each loader here includes `role="status"` and a nested

```html
<span class="visually-hidden">Loading...</span>
```

## Examples

### Border spinner

Use the border spinners for a lightweight loading indicator.

### Colors

The border spinner uses `currentColor` for its `border-color`. You can use any of our text color utilities on the standard spinner.

### Growing spinner

As an alternative to the border spinner, use the grow spinner. It doesn't technically spin, but it repeatedly grows.

This spinner is also built with `currentColor`, so you can change its appearance. Here it is with supported variants.

### Size

Add the `size="sm"` property for a smaller spinner to use within other components.

### Buttons

Use spinners within buttons to show that an action is processing or taking place. You may also swap the text out of the spinner element and use button text as needed.

## API reference

### Spinner Module

```typescript
import { SpinnerModule } from '@coreui/angular';

@NgModule({
    imports: [SpinnerModule,]
})
export class AppModule { }
```

### c-spinner
_component_

```jsx
import { SpinnerComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `label` | `string` | `'Loading...'` | Label for accessibility. |
| `role` | `string` | `'status'` | Default role attr for spinner |
| `size` | `'sm'` | - | Size the component small. |
| `variant` | `'border' \| 'grow'` | `'border'` | Set the button variant to an outlined button or a ghost button. |

# Angular Floating Labels Component

> Angular floating label component. Create simple form labels that float over your input fields.

## Example
Wrap a pair of `cFormControl` and `label` elements in `cFormFloating` to enable floating labels with textual form
fields. Each `input` requires a `placeholder`, as our CSS-only floating labels use the `:placeholder-shown`
pseudo-class. The `cFormControl` must come first, so we can use a sibling selector (e.g., `~`).

When a `value` is already defined, `cLabel` automatically adjusts to its floated position.

## Textareas

By default, `textarea` has the same height as `input`.

For a custom `textarea` height, do not use the rows attribute. Set an explicit height instead, inline or via custom CSS.

## Selects

Other than `input`, floating labels are only available on `cSelect`. They work the same way, but unlike `input`, they
always show the `cLabel` in its floated state.

**Selects with `size` and `multiple` are not supported.**

## Layout

With the CoreUI for Bootstrap grid system, place form elements within column classes.

## API reference

### Form Module

```typescript
import { FormModule } from '@coreui/angular';

@NgModule({
    imports: [FormModule,]
})
export class AppModule { }
```

### cFormFloating
_directive_

```jsx
import { FormFloatingDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cFormFloating` | `boolean` | `true` | Enable floating labels |

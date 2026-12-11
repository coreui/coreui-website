# Angular Placeholder Component

> Use Angular placeholders for your components or pages to indicate something may still be loading.

## About

Placeholders can enhance the experience of your application. Size them with width utilities. Toggle them with the
`cPlaceholder` input, for example `[cPlaceholder]="loading"`. Customize their appearance, color, and sizing with our utility classes.

## Example

The example below recreates a typical card component with placeholders, as a "loading card". Both have the same size
and proportions.

## How it works

Create placeholders with the <code>cPlaceholder</code> directive. Set the <code>width</code> with a grid column cCol
directive (e.g., <code>cCol="6"</code>). Placeholders can replace the text inside an element or be added as a modifier
to an existing component.

> `aria-hidden="true"` only indicates that the element should be hidden to screen readers. The **loading** behavior of the placeholder depends on how authors use the placeholder styles and update things. Some code may be needed to *swap* the state of the placeholder and inform users of the update.

### Width

Change the `width` with grid column classes, width utilities, or inline styles.

### Color

By default, `cPlaceholder` uses `currentColor`. Override it with a custom color or a utility class.

### Sizing

The size of `cPlaceholder` is based on the typographic style of the parent element. Customize it with `cPlaceholderSize`:
`lg`, `sm`, or `xs`.

### Animation

Animate placeholders with `cPlaceholderAnimation="glow"` or `cPlaceholderAnimation="wave"` to better show that something
is <em>actively</em> loading.

## API

### Placeholder Module

```typescript
import { PlaceholderModule, GridModule, UtilitiesModule } from '@coreui/angular';

@NgModule({
    imports: [
      PlaceholderModule,
      GridModule,
      UtilitiesModule
    ]
})
export class AppModule { }
```

### cPlaceholder
_directive_

```jsx
import { PlaceholderDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cPlaceholder` | `boolean` | `false` | Toggle placeholder visibility |
| `cPlaceholderSize` | `'xs' \| 'sm' \| 'lg'` | `undefined` | Size the placeholder xs, small, large. |

### cPlaceholderAnimation
_directive_

```jsx
import { PlaceholderAnimationDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cPlaceholderAnimation` | `'glow' \| 'wave'` | `undefined` | Animation type for placeholder |

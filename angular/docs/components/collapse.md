# Angular Collapse Component

> Angular Collapse directive toggles the visibility of content with a few classes and some scripts. Useful for large amounts of content.

## How it works

The collapse component shows and hides content. Buttons or anchors act as triggers mapped to the elements you toggle. Collapsing an element animates its height from the current value to 0. Given how CSS handles animations, you cannot use padding on a .collapse element. Use the class as an independent wrapping element instead.

## Examples
Use it with a link or a button element.

## Horizontal

Add the `horizontal` property to transition the width instead of the height. Set a width on the immediate child element.

## Multiple targets

A `c-button` can show and hide multiple elements.

## API reference

### Collapse Module

```typescript
import { CollapseModule } from '@coreui/angular';

@NgModule({
    imports: [CollapseModule,]
})
export class AppModule { }
```

### cCollapse
_directive_

```jsx
import { CollapseDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `horizontal` | `boolean` | `false` | Horizontal collapse: transitions the width instead of the height. |
| `navbar` | `boolean` | `false` | Groups and hides navbar contents by a parent breakpoint. |
| `visible` | `boolean` | `false` | Visibility of the element. |

### Events

| Name | Description |
| --- | --- |
| `collapseChange` | Emits the transition phase: `'opening'` or `'collapsing'` at its start, `'open'` or `'collapsed'` at its end. |
| `visibleChange` | Emits on visibility change. |

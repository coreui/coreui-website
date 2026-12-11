# Angular Containers

> Containers are a fundamental building block of CoreUI for Angular. They contain, pad, and align your content within a given device or viewport.

## How they work

Containers are the most basic layout element in CoreUI for Angular. They are **required when using our default grid
system**. Containers contain, pad, and (sometimes) center the content within them. Containers can be nested, but most
layouts do not require a nested container.

CoreUI for Angular comes with three containers:

- `c-container`, which sets a `max-width` at each responsive breakpoint
- `c-container fluid`, which has `width: 100%` at all breakpoints
- `c-container breakpoint="sm|md|lg|xl|xxl"`, with `width: 100%` until the specified breakpoint

The table compares each container's `max-width` with the original `c-container` and `c-container fluid` at each
breakpoint.

| `<c-container>` | Extra small<div className="fw-normal">&lt;576px</div> | Small<div className="fw-normal">&ge;576px</div> | Medium<div className="fw-normal">&ge;768px</div> | Large<div className="fw-normal">&ge;992px</div> | X-Large<div className="fw-normal">&ge;1200px</div> | XX-Large<div className="fw-normal">&ge;1400px</div> |
| --- | --- | --- | --- | --- | --- | --- |
|  | <span className="text-body-secondary">100%</span> | 540px | 720px | 960px | 1140px | 1320px |
| `breakpoint="sm"` | <span className="text-body-secondary">100%</span> | 540px | 720px | 960px | 1140px | 1320px |
| `breakpoint="md"` | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | 720px | 960px | 1140px | 1320px |
| `breakpoint="lg"` | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | 960px | 1140px | 1320px |
| `breakpoint="xl"` | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | 1140px | 1320px |
| `breakpoint="xxl"` | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | 1320px |
| `fluid` | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> | <span className="text-body-secondary">100%</span> |

### Default container

Our default `c-container` class is a responsive, fixed-width container: its `max-width` changes at each breakpoint.

### Responsive containers

A responsive container is 100% wide until the specified breakpoint. From there, it gets a `max-width` at each higher
breakpoint. For example, `c-container breakpoint="sm"` is 100% wide until the `sm` breakpoint, then scales up with `md`, `lg`,
`xl`, and `xxl`.

### Fluid containers

Use `c-container fluid` for a container spanning the entire width of the viewport.

## API reference

### Grid Module

```typescript
import { GridModule } from '@coreui/angular';

@NgModule({
    imports: [GridModule,]
})
export class AppModule { }
```

### c-container

_component_

```jsx
import { ContainerComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `breakpoint` | `string` | `''` | Set container 100% wide until a breakpoint. |
| `fluid` | `boolean` | `false` | Set container 100% wide, spanning the entire width of the viewport. |

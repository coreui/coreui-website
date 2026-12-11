# Angular Callout Component

> Angular Callout component presents content in a visually distinct way. It includes a heading, an icon, and typically text-based content.

## Examples

Callout supports text of any length and optional elements like icons and headings. For styling, use one of the
**required** contextual props (e.g., `color="success"`).

## API

### Callout Module

```typescript
import { CalloutModule } from '@coreui/angular';

@NgModule({
  imports: [CalloutModule,...]
})
export class AppModule {}
```

### c-callout
_component_

```jsx
import { CalloutComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |

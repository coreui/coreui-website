# Angular Footer Component

> Angular Footer component is extra navigation for any page. It holds boilerplate site text, company info, copyrights, and contact form, sitemap or FAQ links.

## Examples

## API reference

### Footer Module

```typescript
import { FooterModule } from '@coreui/angular';

@NgModule({
    imports: [FooterModule,]
})
export class AppModule { }
```

### c-footer
_component_

```jsx
import { FooterComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `Positions` | - | Place footer in non-static positions |
| `role` | `string` | `'contentinfo'` | Default role for footer |

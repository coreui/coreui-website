# Angular Image Component

> Angular Image directive with responsive behavior (never larger than its parent element) and special styles.

## Examples
### Responsive images

Make images responsive with the `fluid` property. It applies `max-width: 100%;` and `height: auto;`, so the image scales with its parent element.

### Image thumbnails

Besides our [border-radius utilities](https://coreui.io/bootstrap/docs/utilities/borders/), the `thumbnail` prop gives an image a rounded 1px border.

### Rounded Image

Give an image a `rounded` border appearance.

### Aligning images

Align images with the `align` property.

## API reference

### Image Module

```typescript
import { ImgModule } from '@coreui/angular';

@NgModule({
    imports: [ImgModule,]
})
export class AppModule {}
```

### cImg
_directive_

```jsx
import { ImgDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `'' \| 'start' \| 'end' \| 'center'` | `''` | Set the horizontal aligment. |
| `fluid` | `boolean` | `false` | Make image responsive. |
| `placeholderColor` | `string` | `'transparent'` | Color for image placeholder. |
| `rounded` | `boolean` | `false` | Make image rounded. |
| `thumbnail` | `boolean` | `false` | Give an image a rounded 1px border appearance. |

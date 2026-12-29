# React Bootstrap Image Component

> Learn how to use the React Bootstrap Image component from CoreUI to create responsive, aligned, and styled images using Bootstrap-friendly utilities and props.

## Responsive React Bootstrap Images

The React Bootstrap Image component supports responsive behavior using the `fluid` prop. This applies `max-width: 100%` and `height: auto` to ensure images scale with their parent container.

```html
import React from 'react'
import { CImage } from '@coreui/react'

export const ImageResponsiveExample = () => {
  return <CImage fluid src={'/assets/img/react.jpg'} />
}
```

## React Bootstrap Image thumbnails

Use the `thumbnail` prop to give an image a subtle border and padding, resulting in a thumbnail-style appearance. You can combine it with [border-radius utilities](https://coreui.io/react/docs/utilities/border/) for rounded corners.

```html
import React from 'react'
import { CImage } from '@coreui/react'

export const ImageThumbnailExample = () => {
  return (
    <CImage
      className="rounded"
      thumbnail
      src={'/assets/img/react400.jpg'}
      width={200}
      height={200}
    />
  )
}
```

## Aligning React Bootstrap Images

Align images with the [float utilities](https://coreui.io/react/docs/utilities/float/) or the [text alignment utilities](https://coreui.io/react/docs/utilities/text-alignment/). Center a block-level image with `d-block` and [the `mx-auto` margin utility](https://coreui.io/react/docs/utilities/margin/#horizontal-centering).

```html
import React from 'react'
import { CImage } from '@coreui/react'

export const ImageAligningExample = () => {
  return (
    <div className="clearfix">
      <CImage
        className="float-start rounded"
        src={'/assets/img/react400.jpg'}
        width={200}
        height={200}
      />
      <CImage
        className="float-end rounded"
        src={'/assets/img/react400.jpg'}
        width={200}
        height={200}
      />
    </div>
  )
}
```

```html
import React from 'react'
import { CImage } from '@coreui/react'

export const ImageAligning2Example = () => {
  return (
    <div className="clearfix">
      <CImage
        className="d-block mx-auto rounded"
        src={'/assets/img/react400.jpg'}
        width={200}
        height={200}
      />
    </div>
  )
}
```

```html
import React from 'react'
import { CImage } from '@coreui/react'

export const ImageAligning3Example = () => {
  return (
    <div className="text-center">
      <CImage className="rounded" src={'/assets/img/react400.jpg'} width={200} height={200} />
    </div>
  )
}
```

## API reference

Explore all available props and customization options for the React Bootstrap Image component below:

- [&lt;CImage /&gt;](../api/#cimage)

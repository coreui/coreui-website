# React Image Component

> React image component with responsive behavior (so it's never become larger than their parent element) and special styles.

## Responsive images

Images in CoreUI for React.js are made responsive with `fluid` property. This applies `max-width: 100%;` and `height: auto;` to the image so that it scales with the parent element.

```html
import React from 'react'
import { CImage } from '@coreui/react'

export const ImageResponsiveExample = () => {
  return <CImage fluid src={'/assets/img/react.jpg'} />
}
```

## Image thumbnails

In addition to our [border-radius utilities](https://coreui.io/react/docs/utilities/border/), you can use prop`thumbnail` to give an image a rounded 1px border appearance.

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

## Aligning images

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

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CImage /&gt;](./api/#cimage)

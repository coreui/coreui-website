# React Bootstrap Placeholder Component

> Learn how to use the React Bootstrap Placeholder component from CoreUI to create animated loading placeholders that simulate content before it loads.

## About React Bootstrap Placeholder

The React Bootstrap Placeholder component lets you create skeleton loading effects using only HTML and CSS. It's useful for improving perceived performance while content is loading.

React placeholders are fully customizable using utility classes and support animations, sizing, colors, and layout variations.

## React Bootstrap Placeholder example

Here we simulate a "loading card" layout using placeholder elements. The dimensions match the final content layout for a seamless transition.

```html
import React from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardImage,
  CCardText,
  CCardTitle,
  CPlaceholder,
} from '@coreui/react'

export const PlaceholderExample = () => {
  return (
    <>
      <CCard style={{ width: '18rem' }}>
        <CCardImage orientation="top" src={'/assets/img/react.jpg'} />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText>
            Some quick example text to build on the card title and make up the bulk of the card's
            content.
          </CCardText>
          <CButton theme="primary" href="#">
            Go somewhere
          </CButton>
        </CCardBody>
      </CCard>
      <CCard style={{ width: '18rem' }}>
        <CCardImage
          as="svg"
          orientation="top"
          width="100%"
          height="162"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Placeholder"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
        >
          <title>Placeholder</title>
          <rect width="100%" height="100%" fill="#868e96"></rect>
        </CCardImage>
        <CCardBody>
          <CPlaceholder as={CCardTitle} animation="wave" xs={7}>
            <CPlaceholder xs={6} />
          </CPlaceholder>
          <CPlaceholder as={CCardText} animation="wave">
            <CPlaceholder xs={7} />
            <CPlaceholder xs={4} />
            <CPlaceholder xs={4} />
            <CPlaceholder xs={6} />
            <CPlaceholder xs={8} />
          </CPlaceholder>
          <CPlaceholder theme="primary" as={CButton} disabled href="#" tabIndex={-1} xs={6} />
        </CCardBody>
      </CCard>
    </>
  )
}
```

## How React Bootstrap Placeholder works

Use the `<CPlaceholder>` component and specify width using grid props like `xs={6}` or utility classes. You can place it inside existing elements or use it standalone.

```html
import React from 'react'
import { CButton, CPlaceholder } from '@coreui/react'

export const Placeholder2Example = () => {
  return (
    <>
      <p aria-hidden="true">
        <CPlaceholder xs={6} />
      </p>
      <CPlaceholder
        theme="primary"
        as={CButton}
        aria-hidden="true"
        disabled
        href="#"
        tabIndex={-1}
        xs={4}
      />
    </>
  )
}
```

> The use of aria-hidden="true" hides the placeholder from screen readers. You may need JavaScript to toggle content and notify assistive technologies of updates.

### Width

Set the width of placeholders with utility classes, inline styles, or grid props.

```html
import React from 'react'
import { CPlaceholder } from '@coreui/react'

export const PlaceholderWidthExample = () => {
  return (
    <>
      <CPlaceholder xs={6} />
      <CPlaceholder className="w-75" />
      <CPlaceholder style={{ width: '30%' }} />
    </>
  )
}
```

### Color

By default, placeholders use `currentColor`, but you can apply any color using Bootstrap utility classes.

```html
import React from 'react'
import { CPlaceholder } from '@coreui/react'

export const PlaceholderColorExample = () => {
  return (
    <>
      <CPlaceholder xs={12} />

      <CPlaceholder className="bg-primary" xs={12} />
      <CPlaceholder className="bg-secondary" xs={12} />
      <CPlaceholder className="bg-success" xs={12} />
      <CPlaceholder className="bg-danger" xs={12} />
      <CPlaceholder className="bg-warning" xs={12} />
      <CPlaceholder className="bg-info" xs={12} />
      <CPlaceholder className="bg-secondary" xs={12} />
      <CPlaceholder className="bg-inverse" xs={12} />
    </>
  )
}
```

### Sizing

Use the `size` prop (`lg`, `sm`, or `xs`) to adjust the height and line spacing of placeholders to match the parent typography.

```html
import React from 'react'
import { CPlaceholder } from '@coreui/react'

export const PlaceholderSizingExample = () => {
  return (
    <>
      <CPlaceholder xs={12} size="lg" />
      <CPlaceholder xs={12} />
      <CPlaceholder xs={12} size="sm" />
      <CPlaceholder xs={12} size="xs" />
    </>
  )
}
```

### Animation

Animate placeholders to suggest that content is _actively_ loading. Use `animation="wave"` for the default loading animation, a highlight that sweeps across the placeholders, and `animation="pulse"` for an opacity pulse. `animation="glow"` remains as an alias of `pulse`. Both stop when the user asks for reduced motion.

```html
import React from 'react'
import { CPlaceholder } from '@coreui/react'

export const PlaceholderAnimationExample = () => {
  return (
    <>
      <CPlaceholder as="p" animation="wave">
        <CPlaceholder xs={12} />
      </CPlaceholder>
      <CPlaceholder as="p" animation="pulse">
        <CPlaceholder xs={12} />
      </CPlaceholder>
    </>
  )
}
```

#### Text

The wave masks whatever it sits on, so it animates text as well, for an inline status while something loads.

```html
import React from 'react'
import { CPlaceholder } from '@coreui/react'

export const PlaceholderTextExample = () => {
  return (
    <CPlaceholder animation="wave" className="fg-3">
      Working on it…
    </CPlaceholder>
  )
}
```

## API reference

Review the available props for the React Bootstrap Placeholder component:

- [&lt;CPlaceholder /&gt;](../api/#cplaceholder)

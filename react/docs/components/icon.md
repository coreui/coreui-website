# React Icons Component

> React icons library is a great resource for React developers, who can use its customizable SVG icons in their applications. It offers an extensive library of icons to choose from, which can be easily inserted into projects with just a few lines of code. Not only that, but users are also able to customize the appearance of these icons by setting various props on them. This provides developers with an efficient and flexible way to integrate useful graphical elements into their web pages without doing any extra work.

## Installation

To start using CoreUI React Icons in your project, you need to install it as a dependency. Follow the instructions below based on your package manager of choice:

### Npm

```bash
npm install @coreui/icons @coreui/icons-react 
```

### Yarn

```bash
yarn add @coreui/icons @coreui/icons-react 
```

## Usage

Import React icons using one of these two options:

### Single React icon

To use a single React icon, import the `<CIcon>` component and the desired icon(s) from the `@coreui/icons` library. Then, include the `<CIcon>` component in your code and specify the icon prop with the imported icon variable. Additionally, you can set the desired size for the icon using the `size` prop.

```jsx
import { CIcon } from '@coreui/icons-react';
import { cilList, cilShieldAlt } from '@coreui/icons';

...
<CIcon icon={cilList} size="xl"/>
<CIcon icon={cilShieldAlt} size="xl"/>
...
```

### All React icons

To use all icons available in the CoreUI React Icons package, import the CIcon component and the entire `@coreui/icons` library using the `* as` syntax. Then, reference the desired icon within the `icon` prop.

```jsx
import CIcon from '@coreui/icons-react';
import * as icon from '@coreui/icons';

...
render() {
  return (
    <CIcon icon={icon.cilList} size="xxl"/>
  )
}
...
```

### Color

The CoreUI React Icon component offers versatile color customization options, empowering you to personalize the icons in multiple ways. You can effortlessly modify the colors by utilizing either class names or CSS variables, providing flexibility and ease in creating visually stunning and cohesive icon designs.

#### Utility classes

With some [color utility classes](https://coreui.io/bootstrap/docs/utilities/colors/), you may use color to convey message.

```html
import { CIcon } from '@coreui/icons-react/src/index'
import { cilList } from '@coreui/icons'

export const IconUtilityClassesExample = () => (
  <>
    <CIcon icon={cilList} size="xl" />
    <CIcon icon={cilList} className="text-primary" size="xl" />
    <CIcon icon={cilList} className="text-secondary" size="xl" />
    <CIcon icon={cilList} className="text-success" size="xl" />
    <CIcon icon={cilList} className="text-danger" size="xl" />
    <CIcon icon={cilList} className="text-warning" size="xl" />
    <CIcon icon={cilList} className="text-info" size="xl" />
  </>
)
```

#### CSS Variables

CoreUI React Icons leverage local CSS variables, such as `--ci-primary-color` and `--ci-secondary-color` (for Duotone icons), to facilitate real-time customization. This allows developers to easily customize the icons by providing their own custom CSS variables.

```html
import type { CSSProperties } from 'react'
import { CIcon } from '@coreui/icons-react/src/index'
import { cilList } from '@coreui/icons'

export const IconCssVariablesExample = () => (
  <>
    <CIcon icon={cilList} size="xl" style={{ '--ci-primary-color': 'red' } as CSSProperties} />
    <CIcon icon={cilList} size="xl" style={{ '--ci-primary-color': 'green' } as CSSProperties} />
  </>
)
```

### Sizing

Set heights of React icons using size property like size="lg" and size="sm".

```html
import { CIcon } from '@coreui/icons-react/src/index'
import { cilList } from '@coreui/icons'

export const IconSizingExample = () => (
  <>
    <CIcon icon={cilList} size="sm" />
    <CIcon icon={cilList} />
    <CIcon icon={cilList} size="lg" />
    <CIcon icon={cilList} size="xl" />
    <CIcon icon={cilList} size="xxl" />
    <CIcon icon={cilList} size="3xl" />
  </>
)
```

### Custom SVG Icons

The `<CIconSvg`> component allows you to add custom SVG icons to your application. In case you want to use custom SVG icons, this component provides the flexibility to include bespoke SVG graphics that align with your design requirements.

```jsx
import { CIconSvg } from '@coreui/icons-react';

...
<CIconSvg size="4xl">
  <svg
    viewBox="0 0 102 116"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
  >
    <g stroke="none" strokeWidth={1} fill="none" fillRule="evenodd">
      <g fill="#3C4B64" fillRule="nonzero">
        <path
          d="M96,25.091 L57,2.5743 C53.2871871,0.430706461 48.7128129,0.430706461 45,2.5743 L6,25.091 C2.292246,27.239646 0.00690676667,31.1979678 0,35.4833 L0,80.5167 C0.00688629146,84.8020377 2.29223099,88.760369 6,90.909 L45,113.4256 C48.7127742,115.569338 53.2872258,115.569338 57,113.4256 L96,90.909 C99.707769,88.760369 101.993114,84.8020377 102,80.5167 L102,35.4833 C101.993093,31.1979678 99.707754,27.239646 96,25.091 Z M94,80.5167 C94,81.9457261 93.2375729,83.266187 92,83.9807 L53,106.4974 C51.7623957,107.211931 50.2376043,107.211931 49,106.4974 L10,83.9807 C8.76242713,83.266187 8,81.9457261 8,80.5167 L8,35.4833 C8,34.0542382 8.76239619,32.7337309 10,32.0192 L49,9.5025 C50.2376043,8.78796882 51.7623957,8.78796882 53,9.5025 L92,32.0192 C93.2376038,32.7337309 94,34.0542382 94,35.4833 L94,80.5167 Z"
          id="Shape"
        />
        <path
          d="M74.0216,71.0379 L71.1556,71.0379 C70.4827717,71.0379163 69.8208181,71.2076524 69.231,71.5314 L51.95,81.0167 L32,69.4981 L32,46.5206 L51.95,35.002 L69.2394,44.457 C69.8278903,44.7788245 70.4878603,44.9474965 71.1586,44.9475 L74.0218,44.9475 C75.1263695,44.9475 76.0218,44.0520695 76.0218,42.9475 L76.0218,40.2357 C76.0218,39.5046907 75.6230914,38.8318844 74.9818,38.481 L55.793,27.9854 C53.3404536,26.651551 50.3714915,26.6856213 47.9502,28.0754 L28,39.5929 C25.5282949,41.025705 24.0048155,43.6646378 24,46.5216 L24,69.4976 C24,72.3557593 25.5247614,74.9968204 28,76.4259 L47.95,87.9444 C50.3719491,89.3331078 53.3408366,89.3663802 55.7933,88.0323 L74.9833,77.5012 C75.623333,77.1499602 76.021125,76.4778764 76.0211,75.7478 L76.0211,73.0378 C76.0210448,71.9334648 75.1259352,71.0381761 74.0216,71.0379 L74.0216,71.0379 Z"
          id="Path"
        />
      </g>
    </g>
  </svg>
</CIconSvg>
...
```

## Accessibility

From `@coreui/icons-react` 2.3.2, `<CIcon>` shows an icon to screen readers only when the icon has a name:

- Without a `title`, `aria-label` or `aria-labelledby`, the svg gets `aria-hidden="true"`. Use this for an icon next to text that already says what it means, such as the label of a button.
- With a `title`, the svg is an image named by it. The title renders as the svg's `<title>`, which the browser shows as a tooltip, and as its `aria-label`, so a button whose only content is the icon gets its name from the icon in Safari with VoiceOver as well.
- `aria-label` or `aria-labelledby` name the icon without a tooltip.
- An `aria-hidden` you pass always wins.

```html
import React from 'react'
import { CButton } from '@coreui/react'
import { CIcon } from '@coreui/icons-react/src/index'
import { cilCloudDownload, cilTrash, cilWarning } from '@coreui/icons'

export const IconAccessibilityExample = () => (
  <div className="d-flex flex-wrap align-items-center gap-3">
    <CButton color="primary">
      <CIcon icon={cilCloudDownload} className="me-2" />
      Download
    </CButton>
    <CIcon icon={cilWarning} size="xl" title="Warning" />
    <CButton color="danger">
      <CIcon icon={cilTrash} title="Delete" />
    </CButton>
  </div>
)
```

`<CIconSvg>` applies the same rules to the svg you pass in: a `title` becomes its `<title>` and `aria-label`, and an `aria-label`, `aria-labelledby` or `aria-hidden` already on that svg is kept. A `<title>` you write inside the svg yourself does not name it, so pass the text as the `title` prop.

## Available React icons

The CoreUI React Icons package includes a comprehensive library of more than 1500 icons, available in various formats such as SVG, PNG, and Webfonts. These popular icons are meticulously crafted symbols representing common actions and items. You can utilize them in your digital products, whether they are web or mobile applications, to enhance their visual appeal and user experience.

By leveraging the capabilities of the React Icons component from CoreUI, you can easily incorporate visually appealing icons into their React applications, allowing for more engaging and intuitive user interfaces.

React Icons also provides a variety of customization options, such as the ability to change the size, color, and style of the icons, as well as the ability to add additional CSS classes to the icons. You can find more information on these customization options in the documentation.

## Premium icons

If you find yourself in need of a greater selection of icons, we've got you covered with our [premium icon pack](https://coreui.io/icons/all/). This incredible package boasts an extensive collection of over 4,000 meticulously crafted icons, ensuring that you'll find the perfect representation for any concept or idea. Explore the vast range of options and unlock a world of visual possibilities. 

So if you need more icons our PRO package will be a great choice for you.

## API

### CIcon

```jsx
import { CIcon } from '@coreui/icons-react'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the component. |
| `content` | `string \| string[]` | - | Use `icon={...}` instead of |
| `customClassName` | `string \| string[]` | - | Use for replacing default CIcon component classes. Prop is overriding the 'size' prop. |
| `height` | `number` | - | The height attribute defines the vertical length of an icon. |
| `icon` | `string \| string[]` | - | Name of the icon placed in React object or SVG content. |
| `name` | `string` | - | Use `icon="..."` instead of |
| `size` | `"custom" \| "custom-size" \| "sm" \| "lg" \| "xl" \| "xxl" \| "3xl" \| "4xl" \| "5xl" \| "6xl" \| "7xl" \| "8xl" \| "9xl"` | - | Size of the icon. Available sizes: 'sm', 'lg', 'xl', 'xxl', '3xl...9xl', 'custom', 'custom-size'. |
| `title` | `string` | - | Title tag content. |
| `use` | `string` | - | If defined component will be rendered using 'use' tag. |
| `viewBox` | `string` | - | The viewBox attribute defines the position and dimension of an SVG viewport. |
| `width` | `number` | - | The width attribute defines the horizontal length of an icon. |

### CIconSvg

```jsx
import { CIconSvg } from '@coreui/icons-react'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the component. |
| `customClassName` | `string \| string[]` | - | Use for replacing default CIcon component classes. Prop is overriding the 'size' prop. |
| `height` | `number` | - | The height attribute defines the vertical length of an icon. |
| `size` | `"custom" \| "custom-size" \| "sm" \| "lg" \| "xl" \| "xxl" \| "3xl" \| "4xl" \| "5xl" \| "6xl" \| "7xl" \| "8xl" \| "9xl"` | - | Size of the icon. Available sizes: 'sm', 'lg', 'xl', 'xxl', '3xl...9xl', 'custom', 'custom-size'. |
| `title` | `string` | - | Title tag content. |
| `width` | `number` | - | The width attribute defines the horizontal length of an icon. |

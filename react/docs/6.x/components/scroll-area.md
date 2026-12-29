# React Scroll Area

> Add a custom scrollbar to a list, a sidebar or a table in React while keeping native scrolling.

CoreUI Scroll Area draws its own scrollbar over a container that still scrolls natively, so the wheel, touch gestures and the keyboard work as before. It is a separate, free package with the `<CScrollArea>` component.

## Installation

```bash tab={"label":"Npm"}
npm install @coreui/react-scroll-area @coreui/scroll-area
```

```bash tab={"label":"Yarn"}
yarn add @coreui/react-scroll-area @coreui/scroll-area
```

Load the stylesheet once, in the entry point of your application:

```js
import '@coreui/scroll-area/styles.css'
```

## Usage

Give `<CScrollArea>` a height and put the content inside. Without a limit on its height it grows with the content and never scrolls vertically. `ariaLabel` names the area for screen readers.

```html
import React from 'react'
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export const ScrollAreaExample = () => {
  return (
    <CScrollArea
      ariaLabel="Project files"
      className="border rounded"
      orientation="vertical"
      visibility="auto"
      style={{ height: '12rem' }}
    >
      <ul className="list-group list-group-flush">
        <li className="list-group-item">Design brief.pdf</li>
        <li className="list-group-item">Cover photo.png</li>
        <li className="list-group-item">Budget.xlsx</li>
        <li className="list-group-item">Presentation.pptx</li>
        <li className="list-group-item">Meeting notes.docx</li>
        <li className="list-group-item">Interview.mp3</li>
        <li className="list-group-item">Brand assets.zip</li>
        <li className="list-group-item">Release notes.md</li>
      </ul>
    </CScrollArea>
  )
}
```

By default the scrollbar shows while the user scrolls or points at the area. With `visibility="auto"`, as in the examples on this page, it stays visible whenever the content overflows. Devices without a fine pointer, such as phones, and forced colors mode keep the system scrollbar.

## Examples

### Horizontal

```html
import React from 'react'
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export const ScrollAreaHorizontalExample = () => {
  return (
    <CScrollArea
      ariaLabel="Months"
      className="border rounded"
      visibility="auto"
      orientation="horizontal"
      style={{ height: '5rem' }}
    >
      <div className="d-flex gap-2 p-2" style={{ width: 'max-content' }}>
        <span className="border rounded px-4 py-2">January</span>
        <span className="border rounded px-4 py-2">February</span>
        <span className="border rounded px-4 py-2">March</span>
        <span className="border rounded px-4 py-2">April</span>
        <span className="border rounded px-4 py-2">May</span>
        <span className="border rounded px-4 py-2">June</span>
        <span className="border rounded px-4 py-2">July</span>
        <span className="border rounded px-4 py-2">August</span>
        <span className="border rounded px-4 py-2">September</span>
        <span className="border rounded px-4 py-2">October</span>
        <span className="border rounded px-4 py-2">November</span>
        <span className="border rounded px-4 py-2">December</span>
      </div>
    </CScrollArea>
  )
}
```

### Both directions

A wide table scrolls in both directions with `orientation="both"`.

```html
import React from 'react'
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export const ScrollAreaTableExample = () => {
  return (
    <CScrollArea
      ariaLabel="Monthly sales"
      className="border rounded"
      visibility="auto"
      orientation="both"
      style={{ height: '10rem' }}
    >
      <table className="table mb-0" style={{ minWidth: '62rem' }}>
        <thead>
          <tr>
            <th>Month</th>
            <th>Berlin</th>
            <th>London</th>
            <th>Paris</th>
            <th>Warsaw</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">January</th>
            <td>120</td>
            <td>65</td>
            <td>54</td>
            <td>50</td>
          </tr>
          <tr>
            <th scope="row">February</th>
            <td>137</td>
            <td>72</td>
            <td>87</td>
            <td>65</td>
          </tr>
          <tr>
            <th scope="row">March</th>
            <td>154</td>
            <td>79</td>
            <td>120</td>
            <td>80</td>
          </tr>
          <tr>
            <th scope="row">April</th>
            <td>171</td>
            <td>86</td>
            <td>153</td>
            <td>95</td>
          </tr>
          <tr>
            <th scope="row">May</th>
            <td>188</td>
            <td>93</td>
            <td>186</td>
            <td>110</td>
          </tr>
          <tr>
            <th scope="row">June</th>
            <td>205</td>
            <td>100</td>
            <td>219</td>
            <td>125</td>
          </tr>
        </tbody>
      </table>
    </CScrollArea>
  )
}
```

## Full documentation

The [Scroll Area documentation for React](https://coreui.io/scroll-area/react/docs/) covers every option, including:

- [orientation](https://coreui.io/scroll-area/react/docs/guides/orientation/)
- [reading and setting the scroll position](https://coreui.io/scroll-area/react/docs/guides/scroll-position/)
- [customizing the size and color of the scrollbar](https://coreui.io/scroll-area/react/docs/guides/customizing/)
- [right-to-left layouts](https://coreui.io/scroll-area/react/docs/guides/rtl/)
- [accessibility](https://coreui.io/scroll-area/react/docs/guides/accessibility/)
- [the `CScrollArea` API](https://coreui.io/scroll-area/react/docs/api/scroll-area/)

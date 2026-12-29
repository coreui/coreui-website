# React Scroll Area Orientation

> Choose vertical, horizontal or two-dimensional scrolling.

## Both axes

The default orientation is `both`. Each track appears only when its axis overflows. Give a wide table a minimum width and constrain the container height.

```html
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export function ScrollAreaOrientationExample() {
  return (
    <CScrollArea
      ariaLabel="Quarterly sales"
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

## Horizontal

Keep the row on one line and give it enough height for the horizontal track. The viewport hides vertical overflow.

```html
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export function ScrollAreaHorizontalExample() {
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

## Vertical

Use `vertical` for [a list of files](https://coreui.io/scroll-area/react/docs/getting-started/introduction/). Long names should wrap because the viewport hides horizontal overflow.

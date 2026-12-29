# Angular Scroll Area Orientation

> Choose vertical, horizontal or two-dimensional scrolling.

## Both axes

The default orientation is `both`. Each track appears only when its axis overflows. Give a wide table a minimum width and constrain the container height.

```ts
import { Component } from '@angular/core'
import { ScrollAreaComponent } from '@coreui/angular-scroll-area'
@Component({
  selector: 'docs-scroll-area-orientation',
  imports: [ScrollAreaComponent],
  template: `<c-scroll-area
    ariaLabel="Quarterly sales"
    class="border rounded"
    style="height: 10rem"
    visibility="auto"
    orientation="both"
    ><table class="table mb-0" style="min-width: 62rem">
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
    </table></c-scroll-area
  >`,
})
export class ScrollAreaOrientationExample {}
```

## Horizontal

Keep the row on one line and give it enough height for the horizontal track. The viewport hides vertical overflow.

```ts
import { Component } from '@angular/core'
import { ScrollAreaComponent } from '@coreui/angular-scroll-area'
@Component({
  selector: 'docs-scroll-area-horizontal',
  imports: [ScrollAreaComponent],
  template: `<c-scroll-area
    ariaLabel="Months"
    class="border rounded"
    style="height: 5rem"
    visibility="auto"
    orientation="horizontal"
    ><div class="d-flex gap-2 p-2" style="width: max-content">
      <span class="border rounded px-4 py-2">January</span
      ><span class="border rounded px-4 py-2">February</span
      ><span class="border rounded px-4 py-2">March</span
      ><span class="border rounded px-4 py-2">April</span
      ><span class="border rounded px-4 py-2">May</span><span class="border rounded px-4 py-2">June</span
      ><span class="border rounded px-4 py-2">July</span
      ><span class="border rounded px-4 py-2">August</span
      ><span class="border rounded px-4 py-2">September</span
      ><span class="border rounded px-4 py-2">October</span
      ><span class="border rounded px-4 py-2">November</span
      ><span class="border rounded px-4 py-2">December</span>
    </div></c-scroll-area
  >`,
})
export class ScrollAreaHorizontalExample {}
```

## Vertical

Use `vertical` for [a list of files](https://coreui.io/scroll-area/angular/docs/getting-started/introduction/). Long names should wrap because the viewport hides horizontal overflow.

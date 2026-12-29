# Angular Scroll Area Introduction

> Add a custom scrollbar to a list, a sidebar or a table while keeping native scrolling.

CoreUI Scroll Area lets you style the scrollbars of a native scrolling container.
Use it for a long list, a navigation panel or a wide table. The browser handles
wheel scrolling, touch gestures and keyboard navigation.

Drag the thumb, click the track or focus the list and press Page Down.

```ts
import { Component } from '@angular/core'
import { ScrollAreaComponent } from '@coreui/angular-scroll-area'

@Component({
  selector: 'docs-scroll-area-introduction',
  imports: [ScrollAreaComponent],
  template: `
    <c-scroll-area
      ariaLabel="Project files"
      class="border rounded"
      orientation="vertical"
      style="height: 12rem"
      visibility="auto"
    >
      <ul class="list-group list-group-flush">
        <li class="list-group-item">Design brief.pdf</li>
        <li class="list-group-item">Cover photo.png</li>
        <li class="list-group-item">Budget.xlsx</li>
        <li class="list-group-item">Presentation.pptx</li>
        <li class="list-group-item">Meeting notes.docx</li>
        <li class="list-group-item">Interview.mp3</li>
        <li class="list-group-item">Brand assets.zip</li>
        <li class="list-group-item">Release notes.md</li>
      </ul>
    </c-scroll-area>
  `,
})
export class ScrollAreaIntroductionExample {}
```

## How it works

The viewport holds the scroll position. `c-scroll-area` creates the viewport and wraps your content.
The tracks sit beside the viewport and overlay its edges. Changing the size of
the viewport or content updates the thumb automatically.

- Choose [one or both axes](https://coreui.io/scroll-area/angular/docs/guides/orientation/) to match the layout.
- [Read the scroll position](https://coreui.io/scroll-area/angular/docs/guides/scroll-position/) or scroll to the top from a button.
- [Customize the thumb and track](https://coreui.io/scroll-area/angular/docs/guides/customizing/) with CSS variables.

## Get started

[Install the package](https://coreui.io/scroll-area/angular/docs/getting-started/installation/) and follow the [quickstart](https://coreui.io/scroll-area/angular/docs/getting-started/quickstart/).
The examples use CoreUI utilities for spacing and borders. Only the Scroll Area stylesheet is required for scrolling.

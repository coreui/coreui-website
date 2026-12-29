# Angular Scroll Area Installation

> Set up CoreUI Scroll Area and its shared stylesheet in Angular.

## npm

```sh
npm install @coreui/angular-scroll-area @coreui/scroll-area
```

Keep both packages in the same version.

The adapter supports Angular 22. Load the shared stylesheet once in your global stylesheet.

```css
@import "@coreui/scroll-area/styles.css";
```

## Component

```ts
import { ScrollAreaComponent } from '@coreui/angular-scroll-area'
```

Add `ScrollAreaComponent` to the parent component’s `imports` array. The component creates the viewport and mounts the tracks in the browser. Skip the standalone script. When the component unmounts, it removes its listeners and disconnects its observer.

Continue with the [quickstart](https://coreui.io/scroll-area/angular/docs/getting-started/quickstart/).

# React Scroll Area Installation

> Set up CoreUI Scroll Area and its shared stylesheet in React.

## npm

```sh
npm install @coreui/react-scroll-area @coreui/scroll-area
```

Keep both packages in the same version.

The adapter supports React 18 and 19. Load the shared stylesheet once in your application entry point.

```js
import '@coreui/scroll-area/styles.css'
```

## Component

```ts
import { CScrollArea } from '@coreui/react-scroll-area'
```

The component creates the viewport and mounts the tracks in the browser. Skip the standalone script. When the component unmounts, it removes its listeners and disconnects its observer.

Continue with the [quickstart](https://coreui.io/scroll-area/react/docs/getting-started/quickstart/).

# Vue Input Mask Installation

> Install the Vue composable and directive of CoreUI Input Mask from npm.

## npm

```sh
npm install @coreui/vue-input-mask
```

```js
import { useInputMask, vInputMask } from '@coreui/vue-input-mask'
```

The package depends on `@coreui/input-mask`, the engine, which npm installs
with it. Both are ES modules only. It needs Vue 3.4 or later.

## Server rendering

Nothing runs on the server: the composable and the directive leave the
rendered input as it is, and importing the package touches neither `window`
nor `document`. Render a formatted value yourself:

```js
import { format } from '@coreui/input-mask'

format('123456789', '+48 000 000 000') // '+48 123 456 789'
```

See [Functions](https://coreui.io/input-mask/vue/docs/api/functions/).

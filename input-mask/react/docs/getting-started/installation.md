# React Input Mask Installation

> Install the CoreUI Input Mask hook for React from npm.

## npm

```sh
npm install @coreui/react-input-mask
```

```tsx
import { useInputMask } from '@coreui/react-input-mask'
```

The package depends on `@coreui/input-mask`, which npm installs with it.
`react` and `react-dom` are peer dependencies; React 18 and 19 are supported.
The package is ES modules only.

## Server rendering

The hook does nothing on the server. Pass a formatted default yourself, with
`format` from `@coreui/input-mask`:

```tsx
import { format } from '@coreui/input-mask'

<input ref={ref} defaultValue={format('123456789', '+48 000 000 000')} />
```

A default that is not formatted is formatted after hydration. See
[Functions](https://coreui.io/input-mask/react/docs/api/functions/).

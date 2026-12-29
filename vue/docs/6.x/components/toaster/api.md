# Vue Toaster Component API

> Explore the API reference for the Vue Toaster component and discover how to effectively utilize its props for customization.

## CToaster

```jsx
import { CToaster } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `string` | - | Describes the placement of component. Overrides the placement of the `toaster` store. |
| `teleport` | `boolean` | `undefined` | Render the container in a `Teleport` to a host of its own on `document.body`, which moves into the topmost open modal dialog while one is open. Defaults to `true` whenever a placement pins the container to the viewport; set it to `false` to keep the container where it is written, for a toaster scoped to a part of the page. |
| `toaster` | `Toaster` | - | The store created with `createToaster()`. When set, the component renders a `<CToast>` for every toast in the store and provides the store to `useToaster()`. |

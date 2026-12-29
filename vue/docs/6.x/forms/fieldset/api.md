# Vue Fieldset Component API

> Explore the API reference for the Vue Fieldset component and discover how to effectively utilize its props for customization.

## CFieldset

```jsx
import { CFieldset } from '@coreui/vue'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Disables the native controls inside the fieldset, and the CoreUI form components rendered in it, including those rendered in a teleport. List box and transfer do not follow it yet. |
| `legend` | `string` | - | Renders a `<legend>` as the first child; an empty value renders none. Controls inside it stay enabled when the fieldset is disabled, as in a native `<fieldset>`. |

### Slots

| Name | Description |
| --- | --- |
| `legend` | Content of the `<legend>`, in place of the `legend` prop. Controls inside it stay enabled when the fieldset is disabled. |
| `default` | Location for the controls of the fieldset. |

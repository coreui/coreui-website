# React Fieldset Component API

> Explore the API reference for the React Fieldset component and discover how to effectively utilize its props for customization.

## CFieldset

```jsx
import { CFieldset } from '@coreui/react-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | A string of all className you want applied to the component. |
| `disabled` | `boolean` | `false` | Disables the native controls inside the fieldset, and the CoreUI form components rendered in it, including those rendered in a portal. List box and transfer do not follow it yet. |
| `legend` | `ReactNode` | - | Renders a `<legend>` as the first child; an empty value renders none. Controls inside it stay enabled when the fieldset is disabled, as in a native `<fieldset>`. |

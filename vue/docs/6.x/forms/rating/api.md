# Vue Rating Component API

> Explore the API reference for the Vue Rating component and discover how to effectively utilize its props for customization.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CRating

```jsx
import { CRating } from '@coreui/vue-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `allowClear` | `boolean` | - | Enables the clearing upon clicking the selected item again. |
| `ariaItemLabel` | `(value: number, itemCount: number) => string` | `(value: number, itemCount: number) => `${value} of ${itemCount}`` | A function that returns the accessible label (`aria-label`) for each rating item's radio input. Receives the item's value and the total item count. |
| `disabled` | `boolean` | - | Toggle the disabled state for the component. |
| `highlightOnlySelected` | `boolean` | - | If enabled, only the currently selected icon will be visibly highlighted. |
| `itemCount` | `number` | `5` | Specifies the total number of stars to be displayed in the star rating component. This property determines the scale of the rating, such as out of 5 stars, 10 stars, etc. |
| `modelValue` | `number` | - | The rating's value. Bound with `v-model` a pick asks your page for the new value and the stars show the value you hold; passed one-way it sets the value and the user changes it from there until you pass a new one. Use `0` for no rating or the value of a star, such as `0.3` at a `precision` of `0.1`: any other number leaves every radio unchecked, paints the stars up to it and logs an error in development. |
| `name` | `string` | - | Name shared by the radio inputs. Radios need one name to work as a single group, so the component generates one when you leave it out, and the value then reaches the form under a generated key that is different on every render. Name it to decide that key yourself, and give each rating on the page its own name: two ratings sharing one become a single group, so picking a star in one clears the other and the form carries a single value. A rating with nothing selected submits nothing either way, and a read-only one uses only the name you give it, so without one it submits nothing. |
| `precision` | `number` | `1` | Minimum increment value change allowed. |
| `readOnly` | `boolean` | - | Makes the rating read-only: the value cannot be changed and only the checked star takes focus, or the first star while no star is checked. The value is submitted under `name`, and not at all without one. |
| `required` | `boolean` | - | Makes every radio required, so the form is not submitted while no star is picked, and sets `aria-required` on the rating. A read-only rating is never required. |
| `size` | `string` | - | Size the component small, large, or custom if you define custom icons with custom height. |
| `tooltips` | `boolean \| string[]` | - | Enable tooltips with default values or set specific labels for each icon. A read-only rating shows none. |
| `validationState` | `string` | - | The validation state, rendered as the `is-{state}` class on the rating; `'invalid'` also sets `aria-invalid` on the rating without blocking the submit. Any custom state declared in the `$validation-states` Sass map is accepted. It stays until you change it: to clear it when the user changes the value, set it to `undefined` on `update:modelValue`, which a native form reset that changes the value emits as well. |
| `value` | `number` | - | The rating's value when `v-model` is not used — followed whenever you change it, like a one-way `model-value`. Use `0` for no rating or the value of a star, such as `0.3` at a `precision` of `0.1`: any other number leaves every radio unchecked, paints the stars up to it and logs an error in development. |

### Events

| Name | Description |
| --- | --- |
| `change` | Execute a function when a user changes the selected element. |
| `hover` | Execute a function when the pointer enters a star, with its value, and leaves it, with `null`. A star taking the keyboard focus does not call it. |
| `update:modelValue` | Emit the new value whenever there’s a change event. |

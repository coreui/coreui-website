# Angular Rating Component

> Angular star rating component lets users rate content or products by selecting stars, typically one to five, to show their satisfaction or preference.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

_Added in 5.1.0._

## Examples

### Allow clear
With `allowClear`, users clear their rating by clicking the current rating again. The rating then has no value.

### Resettable
Reset the rating by setting its value to `null`. In the example below, a button does this.

### Read only
<span class="badge bg-info badge-sm">~5.7.46</span> Set the Angular Rating component to read-only with `readonly`, or with a `readonly()` rule of signal forms. This disables
interaction, preventing users from changing the displayed rating value.

`readOnly` is deprecated. `ng generate @coreui/angular-pro:readonly-input-migration` renames it to `readonly` in templates and warns about places to change by hand. With Prettier in the project, the CLI then formats each changed file in full.

### Disabled
Add `disabled` to give it a grayed-out appearance, remove pointer events, and prevent focusing.

### Tooltips
Add `tooltips` to show descriptive text on hover. It guides the user while they interact with the rating items.

For custom messages, pass `tooltips` an array of labels, one per rating value.

### Sizes
Add `size="lg"` or `size="sm"` for a larger or smaller rating.

### Precision
`precision` sets the granularity of the rating and allows fractional ratings, such as quarter values.
Valid values: `1 | 0.5 | 0.25 | 0.125`.

### Number of items
`itemCount` sets the number of rating items. Use more for detailed assessments, fewer for simplicity.

### Custom icons
Set custom icons with `activeIcon` and `icon`. Both SVG and font icons work. The example below uses SVG icons.

The example below uses SVG icons from CoreUI Icons (`cIcon`). Its `activeIcon` adds the `text-danger` utility class, so the
active icon turns red.

Each rating value can also have its own icon:

### Custom feedback
Combine the Rating with other CoreUI components for dynamic text feedback.
Selecting a rating updates the display and label in real time.
Hovering gives feedback on a rating before it is selected.

## Forms
Angular handles user input through reactive, template-driven and signal forms. CoreUI Rating supports all three approaches.

### Reactive

### Template driven

### Signal forms

## Accessibility

### Keyboard support

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Move into the rating, to the selected star or to the first one when none is selected. The rating is one tab stop. |
| <kbd>←</kbd> <kbd>↑</kbd> / <kbd>→</kbd> <kbd>↓</kbd> | Select the previous or next star, wrapping at the ends. <kbd>←</kbd> and <kbd>→</kbd> are mirrored in a right-to-left layout. |
| <kbd>Space</kbd> / <kbd>Enter</kbd> | Select the focused star. With `allowClear`, clear the value when the focused star is the selected one. |

With `precision`, each fraction of a star counts as a star here: with `0.5`, <kbd>→</kbd> moves from 3 to 3.5.

## Customizing
### CSS variables

Angular Rating uses local CSS variables on `.rating` for real-time customization. Their values are set via Sass, so Sass customization still works.

```scss
--cui-rating-gap: #{$rating-gap};
--cui-rating-transition: #{$rating-transition};
--cui-rating-item-height: #{$rating-item-height};
--cui-rating-item-color: #{$rating-item-color};
--cui-rating-item-scale-transform: #{$rating-item-scale-transform};
--cui-rating-item-active-color: #{$rating-item-active-color};
--cui-rating-item-icon: #{escape-svg($rating-item-icon)};
```

#### How to use CSS variables

```ts
const vars = {
  '--my-css-var': 10,
  '--my-another-css-var': "red"
}
```

```html
<c-rating [ngStyle]="vars" />
```

### Sass variables

```scss
$rating-gap:                   .0625rem !default;
$rating-transition:            color .15s ease-out, transform .15s ease-out !default;
$rating-item-height-sm:        1rem !default;
$rating-item-height:           1.25rem !default;
$rating-item-height-lg:        1.5rem !default;
$rating-item-color:            var(--cui-tertiary-color) !default;
$rating-item-scale-transform:  scale(1.2) !default;
$rating-item-active-color:     var(--cui-warning) !default;
$rating-item-icon:             url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cpath fill='currentColor' d='M470.935,194.043,333.8,171.757,270.227,48.22a16,16,0,0,0-28.454,0L178.2,171.757,41.065,194.043A16,16,0,0,0,32.273,221.1l97.845,98.636L108.936,457.051a16,16,0,0,0,23.02,16.724L256,411.2l124.044,62.576a16,16,0,0,0,23.02-16.724L381.882,319.74,479.727,221.1A16,16,0,0,0,470.935,194.043Z'%3E%3C/path%3E%3C/svg%3E") !default;
```

## API reference

### Rating Module

```typescript
import { RatingModule } from '@coreui/angular-pro';

@NgModule({
    imports: [RatingModule,]
})
export class AppModule { }
```

### c-rating
_component_

```jsx
import { RatingComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activeIcon` | `string[]` | `[]` | The default icon to display when the item is selected. |
| `allowClear` | `boolean` | `false` | Enables the clearing upon clicking the selected item again. |
| `ariaLabel` | `object` | `(value, itemCount) => `${value} of ${itemCount}`` | Function that returns the accessible label (`aria-label`) for each rating item. Receives the item's value and the total item count. |
| `disabled` | `boolean` | `false` | Toggle the disabled state for the component. |
| `highlightOnlySelected` | `boolean` | `false` | If enabled, only the currently selected icon will be visibly highlighted. |
| `icon` | `string[]` | `[]` | The default icon to display when the item is not selected. |
| `itemCount` | `number` | `5` | Specifies the total number of stars to be displayed in the star rating component. This property determines the scale of the rating, such as out of 5 stars, 10 stars, etc. |
| `precision` | `number` | `1` | Minimum increment value change allowed. |
| `readonly` | `boolean` | `false` | Toggle the readonly state for the component. Signal Forms set it from a `readonly()` rule. |
| `readOnly` | `boolean` | `false` | Toggle the readonly state for the component. |
| `size` | `'' \| 'sm' \| 'lg' \| 'custom'` | `undefined` | Size the component small, large, or custom if you define custom icons with custom height. |
| `tooltips` | `boolean \| string[]` | `undefined` | Enable tooltips with default values or set specific labels for each icon. |
| `value` | `string \| number \| null` | `null` | The `value` attribute of component. |

### Events

| Name | Description |
| --- | --- |
| `hoverValueChange` | Event emitted on `mouseenter` and `mouseleave`. |
| `valueChange` | Emitted when `value` changes. |

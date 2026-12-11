# Angular Range Slider

> The Angular Range Slider is a customizable component for selecting a value or a range in forms.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

_Added in 5.3.5._

## Overview
The Angular Range Slider component lets users select a value or a range of values within a predefined range. Unlike the standard `<input type="range">`, it offers more customization options, including multiple handles, labels, tooltips, and vertical orientation. Its styling is consistent across browsers.

## Features
- **Multiple Handles**: Select single or multiple values within the range.
- **Custom Labels**: Display labels at specific points on the slider.
- **Tooltips**: Show current values in tooltips.
- **Vertical Orientation**: Rotate the slider for vertical layouts.
- **Clickable Labels**: Let users click labels to set slider values.
- **Disabled State**: Disable the slider to prevent user interaction.

## Angular Range Slider Example
Create a simple range slider with default settings.

## Multiple handles
Enable multiple handles to select a range and/or multiple values.

## Vertical Range Slider
Rotate the slider to a vertical orientation.

## Disabled
Disable the slider to prevent user interaction.

## Min and max
By default, `min` is `0` and `max` is `100`. Set the `min` and `max` attributes to change them.

## Steps
By default, Range Slider values snap to whole numbers. Set `step` to change this. Steps count from `min`. The last step may come before `max`.
In the example below:
- `step="0.25"` increases the number of steps
- `step="5"` decreases the number of steps

## Distance
`distance` sets the minimum distance between handles, so they do not overlap or get too close.

## Labels
Add labels at specific points on the slider. With an array of strings, as in the example below, the labels are spaced evenly from the start to the end of the slider.

### Labels customization
Labels can be an array of strings or objects. Objects can set properties such as `value`, `label`, `class`, and `style`.

### Clickable labels
By default, users can click labels to set the slider to specific values. A text label selects the step nearest to its place. Set `clickableLabels` to `false` to disable this.

## Tooltips
By default, tooltips display the current value of each handle. Set `tooltips` to `false` to disable them.

### Tooltips formatting
Set `tooltipsFormat` to a function that formats the tooltip text based on the current value.

## Track
`track` customizes how the slider's track is displayed. The default, `fill`, fills the track based on the slider's current value(s). The filled part adjusts automatically as the handles move.

#### Disable filling

Set `track` to `false` to show no fill. Only the default track background stays visible. Useful for minimalist designs or with more than two handles.

## Forms

Angular handles user input through reactive and template-driven forms. CoreUI Range Slider supports both. A form control reset to `null` keeps the handles. A single handle goes to `min`. Several handles spread over the steps from `min` to `max`.

### Reactive

Bind the slider's value to a form control with the `formControlName` directive.

### Template-driven

Bind the slider's value to a component property with `[(ngModel)]`.

## Accessibility
Each slider handle has the following ARIA attributes:

- `role`: `slider`
- `aria-valuemin`: Minimum value
- `aria-valuemax`: Maximum value
- `aria-valuenow`: Current value
- `aria-orientation`: `horizontal` or `vertical`

Keep labels and tooltips clear and descriptive.

## Customizing
### CSS variables

Angular CoreUI Range Sliders use local CSS variables on the `.range-slider` class for real-time customization. Sass sets their values, so Sass customization is still supported.

```scss
.range-slider {
  --cui-range-slider-track-width: #{$range-slider-track-width};
  --cui-range-slider-track-height: #{$range-slider-track-height};
  --cui-range-slider-track-cursor: #{$range-slider-track-cursor};
  --cui-range-slider-track-bg: #{$range-slider-track-bg};
  --cui-range-slider-track-border-radius: #{$range-slider-track-border-radius};
  --cui-range-slider-track-box-shadow: #{$range-slider-track-box-shadow};
  --cui-range-slider-track-in-range-bg: #{$range-slider-track-in-range-bg};
  --cui-range-slider-disabled-track-in-range-bg: #{$range-slider-disabled-track-in-range-bg};

  --cui-range-slider-label-padding-y: #{$range-slider-label-padding-y};
  --cui-range-slider-label-padding-x: #{$range-slider-label-padding-x};
  --cui-range-slider-label-font-size: #{$range-slider-label-font-size};
  --cui-range-slider-label-color: #{$range-slider-label-color};

  --cui-range-slider-thumb-width: #{$range-slider-thumb-width};
  --cui-range-slider-thumb-height: #{$range-slider-thumb-height};
  --cui-range-slider-thumb-bg: #{$range-slider-thumb-bg};
  --cui-range-slider-thumb-border: #{$range-slider-thumb-border};
  --cui-range-slider-thumb-border-radius: #{$range-slider-thumb-border-radius};
  --cui-range-slider-thumb-box-shadow: #{$range-slider-thumb-box-shadow};
  --cui-range-slider-thumb-focus-box-shadow: #{$range-slider-thumb-focus-box-shadow};
  --cui-range-slider-thumb-active-bg: #{$range-slider-thumb-active-bg};
  --cui-range-slider-thumb-disabled-bg: #{$range-slider-thumb-disabled-bg};
  --cui-range-slider-thumb-transition: #{$range-slider-thumb-transition};

  --cui-range-slider-tooltip-zindex: #{$zindex-tooltip};
  --cui-range-slider-tooltip-padding-y: #{$range-slider-tooltip-padding-y};
  --cui-range-slider-tooltip-padding-x: #{$range-slider-tooltip-padding-x};
  --cui-range-slider-tooltip-margin-end: #{$range-slider-tooltip-margin-end};
  --cui-range-slider-tooltip-margin-bottom: #{$range-slider-tooltip-margin-bottom};
  --cui-range-slider-tooltip-font-size: #{$range-slider-tooltip-font-size};
  --cui-range-slider-tooltip-color: #{$range-slider-tooltip-color};
  --cui-range-slider-tooltip-bg: #{$range-slider-tooltip-bg};
  --cui-range-slider-tooltip-border-radius: #{$range-slider-tooltip-border-radius};
  --cui-range-slider-tooltip-box-shadow: #{$range-slider-tooltip-box-shadow};
  --cui-range-slider-tooltip-transition: #{$range-slider-tooltip-transition};

  --cui-range-slider-tooltip-arrow-width: #{$range-slider-tooltip-arrow-width};
  --cui-range-slider-tooltip-arrow-height: #{$range-slider-tooltip-arrow-height};
}

.range-slider.vertical {
  --cui-range-slider-vertical-track-width: #{$range-slider-vertical-track-width};
  --cui-range-slider-vertical-track-height: #{$range-slider-vertical-track-height};
}
```

#### How to use CSS variables

### Sass variables

```scss
$range-slider-track-width:                 100% !default;
$range-slider-track-height:                .5rem !default;
$range-slider-track-cursor:                pointer !default;
$range-slider-track-bg:                    var(--cui-secondary-bg) !default;
$range-slider-track-border-radius:         1rem !default;
$range-slider-track-box-shadow:            var(--cui-box-shadow-inset) !default;

$range-slider-track-in-range-bg:           rgba(var(--cui-primary-rgb), .5) !default;
$range-slider-disabled-track-in-range-bg:  rgba(var(--cui-secondary-rgb), .375) !default;

$range-slider-label-padding-y:             0 !default;
$range-slider-label-padding-x:             0 !default;
$range-slider-label-font-size:             $font-size-sm !default;
$range-slider-label-color:                 var(--cui-body-color) !default;

$range-slider-thumb-width:                 1rem !default;
$range-slider-thumb-height:                $range-slider-thumb-width !default;
$range-slider-thumb-bg:                    $component-active-bg !default;
$range-slider-thumb-border:                0 !default;
$range-slider-thumb-border-radius:         1rem !default;
$range-slider-thumb-box-shadow:            0 .1rem .25rem rgba($black, .1) !default;
$range-slider-thumb-focus-box-shadow:      0 0 0 1px $body-bg, $input-focus-box-shadow !default;
$range-slider-thumb-active-bg:             tint-color($primary, 70%) !default;
$range-slider-thumb-disabled-bg:           rgba(var(--cui-secondary-rgb), 1) !default;
$range-slider-thumb-transition:            background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out !default;

$range-slider-tooltip-padding-y:           $spacer * .25 !default;
$range-slider-tooltip-padding-x:           $spacer * .5 !default;
$range-slider-tooltip-margin-end:          .25rem !default;
$range-slider-tooltip-margin-bottom:       .25rem !default;
$range-slider-tooltip-font-size:           $font-size-sm !default;
$range-slider-tooltip-color:               var(--cui-body-color) !default;
$range-slider-tooltip-bg:                  var(--cui-secondary-bg) !default;
$range-slider-tooltip-border-radius:       var(--cui-border-radius) !default;
$range-slider-tooltip-box-shadow:          var(--cui-box-shadow) !default;
$range-slider-tooltip-transition:          visibility .15s, opacity .15s ease !default;

$range-slider-tooltip-arrow-width:         .8rem !default;
$range-slider-tooltip-arrow-height:        .4rem !default;

$range-slider-vertical-track-width:        .5rem !default;
$range-slider-vertical-track-height:       10rem !default;
```

## API reference

### Range Slider Module

```ts
import { NgModule } from '@angular/core';
import { RangeSliderModule } from '@coreui/angular-pro';

@NgModule({
  imports: [RangeSliderModule]
})
export class CustomAppModule {}
```

### Range Slider Standalone

```ts
import { Component } from '@angular/core';
import { RangeSliderComponent } from '@coreui/angular-pro';

@Component({
  template: `<c-range-slider [value]="42" />`,
  imports: [RangeSliderComponent],
  standalone: true
})
export class CustomAppComponent {}
```

### c-range-slider
_component_

<br />

```jsx
import { RangeSliderComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaLabels` | `string[]` | - | Accessible labels (`aria-label`) for the slider handles, one per thumb, applied only to multi-thumb sliders to distinguish otherwise identically-announced handles. When omitted, two-thumb sliders default to `"Minimum value"` / `"Maximum value"` and sliders with more thumbs to `"Value {n}"`. |
| `clickableLabels` | `boolean` | `true` | Enable or disable clickable labels in the Angular Range Slider. When set to `true`, users can click on labels to adjust the slider's value directly, enhancing interactivity and user experience. A text label selects the step nearest to its place. |
| `disabled` | `boolean` | `false` | Control the interactive state of the Angular Range Slider with the `disabled` prop. Setting it to `true` will disable all slider functionalities, preventing user interaction and visually indicating a non-interactive state. |
| `distance` | `number` | `0` | Define the minimum distance between slider handles using the `distance` prop in the Angular Range Slider. This ensures that the handles maintain a specified separation, preventing overlap and maintaining clear value distinctions. |
| `labels` | `Label[]` | `[]` | Add descriptive labels to your Angular Range Slider by providing an array of `labels`. These labels enhance the slider's usability by clearly indicating key values and providing contextual information to users. |
| `max` | `number` | `100` | Specify the maximum value for the Angular Range Slider with the `max` prop. This determines the upper limit of the slider's range, enabling precise control over the highest selectable value. |
| `min` | `number` | `0` | Set the minimum value for the Angular Range Slider using the `min` prop. This defines the lower bound of the slider's range, allowing you to control the starting point of user selection. |
| `role` | `string` | `'slider'` | Default role for c-range-slider. |
| `step` | `number` | `1` | Control the granularity of the Angular Range Slider by setting the `step` prop. This defines the increment intervals between selectable values, allowing for precise adjustments based on your application's requirements. Steps count from `min`, the last one may come before `max`. |
| `tooltips` | `boolean` | `true` | Toggle the visibility of tooltips in the Angular Range Slider with the `tooltips` prop. When enabled, tooltips display the current value of the slider handles, providing real-time feedback to users. |
| `tooltipsFormat` | `object` | - | Customize the display format of tooltips in the Angular Range Slider using the `tooltipsFormat` function. This allows you to format the tooltip values according to your specific requirements, enhancing the clarity and presentation of information. |
| `track` | `boolean \| 'fill'` | `'fill'` | Controls the visual representation of the slider's track. When set to `'fill'`, the track is dynamically filled based on the slider's value(s). Setting it to `false` disables the filled track. |
| `value` | `number \| number[]` | `[]` | Set the current value(s) of the Angular Range Slider using the `value` prop. Whether you're using a single value or an array for multi-handle sliders, this prop controls the slider's position and ensures it reflects the desired state. A form control reset to `null` keeps the handles: one goes to `min`, more spread over the steps from `min` to `max`. |
| `vertical` | `boolean` | `false` | Orient the Angular Range Slider vertically by setting the `vertical` prop to `true`. This changes the slider's layout from horizontal to vertical, providing a different aesthetic and fitting various UI designs. |

### Events

| Name | Description |
| --- | --- |
| `valueChange` | Event emitted on `value` change. |

<br />

##### Types

```ts
import { NgCssClass } from '@coreui/angular-pro';

export type Label =
  | {
      label: number | string;
      value: number;
      class?: NgCssClass;
      style?: Partial<CSSStyleDeclaration>;
    }
  | string;
```

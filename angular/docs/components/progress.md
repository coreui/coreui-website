# Angular Progress Component

> Documentation and examples for Angular progress bars, with support for stacked bars, animated backgrounds, and text labels.

## Examples

Progress components are built with two HTML elements, some CSS to set the width, and a few attributes. We don't use [the HTML5 `<progress>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/progress), so you can stack progress bars, animate them, and place text labels over them.

<div class="callout callout-info">
  <h5>New markup in CoreUI v5</h5>
  <p>
    We’ve simplified the HTML structure for progress bars to improve accessibility. It stays backward compatible with
    the previous structure.
  </p>
</div>

### Basic usage

### Labels

Add labels to your progress bars by placing text within the `<c-progress>`.

By default, the `overflow: hidden` property limits the `<c-progress>` content, so it doesn't extend beyond the progress bar's boundaries. If the progress bar is shorter than its label, the content may be truncated and hard to read. To change this, use the `.overflow-visible` class from the overflow utilities. Then set an explicit text color for readability. Currently, this approach does not consider color modes.

### Height

We only set a `height` value on the `<c-progress>`. If you change it, the inner `<c-progress-bar>` resizes automatically.

### Backgrounds

Use the `color` prop to change the appearance of individual progress bars.

For labels on progress bars with a custom background color, choose an appropriate text color. This ensures readability and adequate contrast.

### Multiple bars

<div class="callout callout-info">
  <h5>New markup in CoreUI v5</h5>
  <p>
      We added a new stacked component to group multiple progress bars into a single stacked progress bar.
  </p>
</div>

Include multiple progress bars in a `<c-progress-stacked>` component to create a single stacked progress bar.

### Striped

Add `variant="striped"` to any `<c-progress>` to apply a stripe via a CSS gradient over the progress bar's background color.

### Animated stripes

Add the `animated` property to `<c-progress>` to animate the stripes right to left via CSS3 animations.

### Thin

## Styling

Customize the Angular Progress component with CSS classes, variables, and Sass.

### CSS variables
Angular Progress supports CSS variables. They are set via Sass, but you can override them directly in your stylesheets or inline styles.

#### How to use CSS variables

### Sass variables

```scss
$progress-height:                   1rem !default;
$progress-font-size:                $font-size-base * .75 !default;
$progress-bg:                       var(--cui-secondary-bg) !default;
$progress-border-radius:            var(--cui-border-radius) !default;
$progress-box-shadow:               var(--cui-box-shadow-inset) !default;
$progress-bar-color:                $white !default;
$progress-bar-bg:                   var(--cui-primary) !default;
$progress-bar-animation-timing:     1s linear infinite !default;
$progress-bar-transition:           width .6s ease !default;

// TODO: clean-up ???
$progress-group-margin-bottom:         $spacer !default;
$progress-group-header-margin-bottom:  $spacer * .25 !default;
```

## Accessibility
Each progress bar includes the following ARIA attributes:

- `role`: `progressbar`
- `aria-valuemin`: Minimum value
- `aria-valuemax`: Maximum value
- `aria-valuenow`: Current value

## API reference

### Progress Module

```typescript
import { ProgressModule } from '@coreui/angular';

@NgModule({
    imports: [ProgressModule,]
})
export class AppModule { }
```

### Progress Standalone

```typescript
import { Component } from '@angular/core';
import { ProgressBarComponent, ProgressComponent, ProgressStackedComponent } from '@coreui/angular';

@Component({
  template: `<c-progress [value]="25" />`,
  imports: [ProgressComponent, ProgressBarComponent, ProgressStackedComponent]
})
export class CustomAppComponent {}
```

### c-progress
_component_

```jsx
import { ProgressComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animated` | `boolean` | `undefined` | Use to animate the stripes right to left via CSS3 animations. |
| `color` | `string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `height` | `number` | `0` | Sets the height of the component. If you set that value the inner `<c-progress-bar>` will automatically resize accordingly. |
| `max` | `number` | `100` | The max value of the ProgressBar. |
| `role` | `string` | `'progressbar'` | Set default html role attribute. |
| `thin` | `boolean` | `false` | Displays thin progress. |
| `value` | `number` | `0` | The percent value the ProgressBar. |
| `variant` | `'striped'` | `undefined` | Set the progress bar variant to optional striped. |
| `white` | `boolean` | `false` | Change the default color to white. |

### c-progress-bar

- for backward compatibility

```jsx
import { ProgressBarDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `animated` | `boolean` | `undefined` | Use to animate the stripes right to left via CSS3 animations. |
| `color` | `string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `max` | `number` | `100` | The max value of the ProgressBar. |
| `precision` | `number` | `0` | Number of decimal places to round the computed percent value to. |
| `role` | `string` | `'progressbar'` | Set default html role attribute. |
| `value` | `number` | `0` | The percent value the ProgressBar. |
| `variant` | `'striped'` | `undefined` | Set the progress bar variant to optional striped. |

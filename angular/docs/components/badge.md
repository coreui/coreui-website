# Angular Badge Component

> Angular badge component is a small count and labeling component.

## Example

Badges scale to the size of the parent element with relative font sizing and `em` units.

## Contextual variations

Add one of the `color` props below to change the look of a badge.

## Pill badges

Set `shape="rounded-pill"` to make badges rounded.

## Positioned badges

Use the `position` prop to place a `c-badge` component in the corner of a link or button.

## API

### Badge Module

```ts
import { NgModule } from '@angular/core';
import { BadgeModule } from '@coreui/angular';

@NgModule({
  imports: [BadgeModule]
})
export class CustomAppModule {}
```

### Badge Standalone

```ts
import { Component } from '@angular/core';
import { BadgeComponent } from '@coreui/angular';

@Component({
  template: `<c-badge>42</c-badge>`,
  imports: [BadgeComponent],
  standalone: true
})
export class CustomAppComponent {}
```

### c-badge
_component_

```jsx
import { BadgeComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Themed color of the component. |
| `position` | `BadgePositions` | - | Position in a corner of a link or button. |
| `shape` | `string` | - | Shape of the component. |
| `size` | `'sm'` | - | Size of the component. |
| `textBgColor` | `string` | - | Themed color scheme of the component, via `TextBgColorDirective`. Text color contrast meets WCAG 4.5:1. |
| `textColor` | `string` | - | Themed text color of the component, via `TextColorDirective`. |

# Angular Alert Component

> Angular Alert component gives contextual feedback for common user operations, with several adjustable alert messages.

## Examples

### Colors
Angular Alert supports text of any length and an optional close button. For styling, set the contextual `color` input (default `primary`). For inline dismissal, use the [dismissing prop](#dismissing).

### Link color
Use the `cAlertLink` directive for matching colored links within any alert.

### Additional content
Alerts can also contain other HTML elements, like a heading with `cAlertHeading`, a paragraph, and a divider.

### Dismissing
To make an alert dismissible, add the `dismissible` prop. Add `fade` for animation.
The close button is named `Close`. Set `ariaCloseLabel` to name it in the language of the page.
To remove an alert from the DOM, wrap it in an `@if` block.

### Custom template

Use `alertButtonCloseTemplate` to customize the close button. `ariaCloseLabel` names only the default button: set `aria-label` on your own.

### Icons

Use Icons and flexbox utilities to create alerts with icons.

## API reference

### Alert Module

```typescript
import { AlertModule } from '@coreui/angular';

@NgModule({ 
  imports: [AlertModule,]
})
export class AppModule {}
```

### c-alert
_component_

```jsx
import { AlertComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaCloseLabel` | `string` | `'Close'` | Accessible name of the default close button. |
| `color` | `string` | `'primary'` | Sets the color context of the component to one of CoreUI’s themed colors. |
| `dismissible` | `boolean` | `false` | Optionally adds a close button to the alert and allow it to self-dismiss. |
| `fade` | `boolean` | `false` | Fades the alert in when shown and out when dismissed. |
| `role` | `string` | `'alert'` | Default role for alert |
| `variant` | `'solid'` | `undefined` | Set the alert variant to a solid. |
| `visible` | `boolean` | `true` | Toggle the visibility of the alert component. |

### Events

| Name | Description |
| --- | --- |
| `visibleChange` | Event triggered on the alert visibility change. |

### cAlertHeading
_directive_
```jsx
import { AlertHeadingDirective } from '@coreui/angular'
```

### cAlertLink
_directive_
```jsx
import { AlertLinkDirective } from '@coreui/angular'
```

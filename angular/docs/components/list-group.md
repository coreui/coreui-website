# Angular List Group Component

> Angular List Group component displays a series of content. Use it to build complex list structures on your website.

## Examples
### Basic

The default list group is an unordered list with items and the proper CSS classes. Build on it with the options below, or with your own CSS.

### Active item

Add the `active` boolean property to `cListGroupItem` to show the current active selection.

### Disabled item

Add the `disabled` attribute property to `cListGroupItem` to make it appear disabled.

### Links and buttons

Use `a` or `button` for actionable list group items with hover, disabled, and active states. We separate these pseudo-classes, so list groups of non-interactive elements (like `li` or `div`) don't provide a click or tap affordance.

### Flush

Add the `flush` boolean property to remove some borders and rounded corners. List group items then render edge-to-edge in a parent container (e.g., cards).

### Horizontal

Add the `horizontal` prop to lay out list group items horizontally across all breakpoints. Or set a responsive variant, `horizontal="sm|md|lg|xl|xxl"`, to make the list group horizontal from that breakpoint's min-width. Currently, horizontal list groups cannot be combined with flush list groups.

### Contextual classes

Use contextual classes to style list items with a stateful background and color.

### Colors for links and buttons

Contextual classes also work with `a` or `button`. Note the hover styles, absent from the previous example. The active state works too. Apply it to indicate an active selection on a contextual list group item.

> Conveying meaning to assistive technologies  Using color to add meaning only provides a visual indication. It is not conveyed to users of assistive technologies, such as screen readers. Make the information denoted by the color obvious from the content itself (e.g. the visible text). Otherwise, include it through alternative means, such as additional text hidden with the `.visually-hidden` class.

### With badges

Add badges to any list group item to show unread counts, activity, and more.

### Custom content

Add nearly any HTML within, even for linked list groups like the one below, with [flexbox utilities](https://coreui.io/bootstrap/docs/utilities/flex/).

### Checkboxes and radios

Place CoreUI's checkboxes and radios within list group items and customize as needed.

## API reference

### ListGroup Module

```typescript
import { ListGroupModule } from '@coreui/angular';

@NgModule({
    imports: [ListGroupModule,]
})
export class AppModule { }
```

### cListGroup
_directive_

```jsx
import { ListGroupDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `flush` | `boolean` | `false` | Remove some borders and rounded corners to render list group items edge-to-edge in a parent component (e.g., `<CCard>`). |
| `horizontal` | `string \| boolean` | - | Specify horizontal layout type. |

### cListGroupItem
_directive_

```jsx
import { ListGroupItemDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` | Toggle the active state for the component. |
| `color` | `string` | - | Sets the color context of the component to one of CoreUI’s themed colors. |
| `disabled` | `boolean` | `false` | Set disabled attr for the host element |
| `tabindex` | `number` | `undefined` | The tabindex attribute specifies the tab order of an element (when the "tab" button is used for navigating). |

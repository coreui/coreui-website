# Angular Pagination Component

> Angular Pagination shows that a series of related content exists across multiple pages.

## Overview

Pagination is a large block of connected links. They are hard to miss, easily scalable and provide large hit areas. Pagination is built with list HTML elements, so screen readers can announce the number of available links. `c-pagination` has `role="navigation"`, which identifies it as a navigation section to screen readers and other assistive technologies.

Pages likely have more than one such navigation section, so give `c-pagination` a descriptive `aria-label` that reflects its purpose. For example, pagination between search results could use `aria-label="Search results pages"`.

## Working with icons

For pagination links with an icon or symbol in place of text, provide proper screen reader support with `aria` attributes.

## Disabled and active states

Use `disabled` for links that appear un-clickable. Set `[active]="true"` on the `cPageItem` of the current page. It also sets `aria-current="page"`.

The `disabled` prop uses `pointer-events: none` to _try_ to disable the link functionality of `<a>`s. That CSS property is not yet standardized and doesn't account for keyboard navigation. So disabled links always get `tabindex="-1"`, and custom JavaScript fully disables their functionality.

To remove click functionality and prevent keyboard focus while keeping the intended styles, swap active or disabled anchors for `<span>`. For the prev/next arrows, you can omit the anchor.

## Sizing

Add `size="lg"` or `size="sm"` for larger or smaller pagination.

## Alignment

Change the alignment of pagination components with [flexbox utilities](https://coreui.io/bootstrap/docs/utilities/flex/).

## API

### Pagination Module

```typescript
import { PaginationModule } from '@coreui/angular';

@NgModule({
  imports: [PaginationModule,]
})
export class AppModule {}
```

### c-pagination
_component_

```jsx
import { PaginationComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `'' \| 'start' \| 'center' \| 'end'` | `''` | Set the alignment of pagination components. |
| `role` | `string` | `'navigation'` | Default role for pagination |
| `size` | `'' \| 'sm' \| 'lg'` | - | Size the component small or large. |

### c-page-item
_component_

```jsx
import { PageItemComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | - | Toggle the active state for the component. |
| `disabled` | `boolean` | `false` | Toggle the disabled state for the component. |

### cPageItem
_directive_

```jsx
import { PageItemDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | - | Toggle the active state for the component. |
| `disabled` | `boolean` | `false` | Toggle the disabled state for the component. |

### cPageLink
_directive_

```jsx
import { PageLinkDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Toggle the disabled state for the component. |

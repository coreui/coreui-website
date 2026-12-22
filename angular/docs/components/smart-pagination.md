# Angular Smart Pagination Component

> Angular Smart Pagination shows that a series of related content exists across multiple pages.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Overview

The Angular smart pagination component consists of button-like styled links arranged side by side in a horizontal list.

The pagination is a large block of connected links. They are hard to miss, easily scalable and provide large hit
areas. SmartPagination is built with list HTML elements, so screen readers can announce the number of available
links. It also has role="navigation" to identify it as a navigation section to screen readers and other assistive
technologies.

Pages likely have more than one such navigation section, so give SmartPagination a descriptive `aria-label`, for
example `aria-label="Search results pages"`.

## Features

- Determine behavior, style and functionality of pagination
- Smart automatic items generation

## Examples

### Working with icons

SmartPagination provides screen reader support for 'firstButton', 'previousButton', 'nextButton' and 'lastButton'
when they show an icon or symbol in place of text.

### Sizing

Add <code>size="lg"</code> or <code>size="sm"</code> for larger or smaller pagination.

### Alignment

Set <code>align="start"</code>, <code>align="center"</code> or <code>align="end"</code> to align the pagination with [flexbox utilities](https://coreui.io/bootstrap/docs/utilities/flex/).

## API

### SmartPagination Module

```typescript
import { SmartPaginationModule } from '@coreui/angular-pro';

@NgModule({
        imports: [SmartPaginationModule,]
})
export class AppModule { }
```

### c-smart-pagination
_component_

```jsx
import { SmartPaginationComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activePage` | `number` | `1` | Current page number. |
| `align` | `'' \| 'start' \| 'center' \| 'end'` | `'start'` | Alignment of the pagination. |
| `arrows` | `boolean` | `true` | Shows the arrow buttons. |
| `dots` | `boolean` | `true` | Shows the dots. |
| `doubleArrows` | `boolean` | `true` | Shows the double arrow buttons. |
| `firstButton` | `string \| TemplateRef<any>` | `'«'` | Content of the first page button. |
| `lastButton` | `string \| TemplateRef<any>` | `'»'` | Content of the last page button. |
| `limit` | `number` | `5` | Maximum number of items. |
| `nextButton` | `string \| TemplateRef<any>` | `'›'` | Content of the next page button. |
| `pages` | `number` | `1` | Number of pages. |
| `previousButton` | `string \| TemplateRef<any>` | `'‹'` | Content of the previous page button. |
| `role` | `string` | `'navigation'` | Role of the pagination. |
| `size` | `'' \| 'sm' \| 'lg'` | - | Size of the component. |

### Events

| Name | Description |
| --- | --- |
| `activePageChange` | Emits the page the user picks. A bound `activePage` does not emit. |

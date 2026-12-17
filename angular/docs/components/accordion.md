# Angular Accordion Component

> Build vertically collapsing accordions with our Angular Collapse component.

## Examples

Click the accordions below to expand or collapse their content.

### Flush

Add `flush` to render accordions edge-to-edge with their parent container. It removes the default `background-color`,
some borders, and some rounded corners.

### Always open

Make accordion items stay open when another item is opened.

## API

### Accordion Module

```typescript
import { AccordionModule, SharedModule } from '@coreui/angular';

@NgModule({
    imports: [
      AccordionModule,
      SharedModule
    ]
})
export class AppModule {}
```

### c-accordion
_component_

```jsx
import { AccordionComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `alwaysOpen` | `boolean` | `false` | Items stay open when another item opens. |
| `flush` | `boolean` | `false` | Edge-to-edge with the parent container. Removes the default background color, some borders and some rounded corners. |

### c-accordion-item
_component_

```jsx
import { AccordionItemComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | `false` | Visibility of the item, to toggle it programmatically. |

### cAccordionButton
_directive_

```jsx
import { AccordionButtonDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `collapsed` | `boolean` | `undefined` | Collapsed state of the button. Use in `accordionHeaderTemplate`. |
| `type` | `string` | `'button'` | Type of the button. |

### Shared Module

### cTemplateId
_directive_
```jsx
import { TemplateIdDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cTemplateId` | `string` | - | Predefined template id of an optional slot. |

_templates:_

|template id| description|
|---|---|
|`accordionHeader` | header content only|
|`accordionBody` | body content only|
|`accordionHeaderTemplate` | header full template|
|`accordionBodyTemplate` | body full template|

_internals:_

##### AccordionService
_service_

|prop|type|default|description|
|---|---|---|---|
|`items`|`AccordionItemComponent[]`|_[ ]_| array of accordion items|
|`alwaysOpen`|`boolean`|_false_| in sync with `AccordionComponent.alwaysOpen` prop|

# Angular Input Group Component

> Angular Input Group adds text, buttons, or button groups on either side of textual inputs, custom selects, and custom file inputs.

## Basic example

Place one add-on or button on either side of an input, or one on both sides. Place `cLabel` outside the input group.

## Wrapping

Input groups wrap by default via `flex-wrap: wrap` to accommodate custom form field validation within an input group.
Disable this with `.flex-nowrap`.

## Sizing

Add the relative form sizing classes to the `c-input-group` itself. Its contents then resize automatically, with no
need to repeat the form control size classes on each element.

**Sizing on the individual input group elements isn't supported.**

## Checkboxes and radios

Place any checkbox or radio option within an input group's add-on instead of text.

## Multiple inputs

While multiple `input` fields are supported visually, validation styles are only available for input groups with a single `cFormControl`.

## Multiple addons

Multiple add-ons are supported and can be mixed with checkbox and radio input versions.

## Button addons

Button add-ons are also supported.

## Dropdown addons

Dropdown add-ons are supported too.

## Segmented buttons

Split dropdown add-ons are also supported.

## Custom forms

Input groups support custom selects and custom file inputs. Browser default versions of these are not supported.

### Custom select

### Custom file input

## API reference

### Form Module

```typescript
import { FormModule } from '@coreui/angular';

@NgModule({
    imports: [FormModule,]
})
export class AppModule { }
```

### c-input-group
_component_

```jsx
import { InputGroupComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `sizing` | `'' \| 'sm' \| 'lg'` | - | Size the component small or large. |

### cInputGroupText
_directive_

```jsx
import { InputGroupTextDirective } from '@coreui/angular'
```

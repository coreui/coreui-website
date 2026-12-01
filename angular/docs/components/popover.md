# Angular Popover Component

> Documentation and examples for adding Angular Popovers to any element on your site.

Use CoreUI Angular popover directive
to create Angular popovers like those found in iOS, to any element on your site. Tutorials and examples for adding custom CoreUI Angular popovers.

## Examples

### Html content
- Click the button below to see a popover:

### Directions

- Hover over the buttons below to see the four popover directions: top, right, bottom, and left. Directions are
mirrored when using CoreUI in RTL.

### Delay
- Use `cPopoverDelay` to set the delay in milliseconds. `show` runs before the popover appears (150 by default), `hide` runs after its trigger ends (0 by default). A number sets both, an object sets one or both. <span class="badge badge-sm bg-info">~5.7.45</span>
- Hover or focus started again within `hide` keeps the popover; a click there starts `hide` again, like a click on a shown popover. A trigger ended within `show` drops the popover at once.
- `hide` applies to triggers only: <kbd>Escape</kbd>, `cPopoverVisible` set to `false` and a reference element leaving the viewport do not wait.
- `cPopoverVisible` turns `true` as the trigger starts and `false` as the popover starts to hide. Within `hide` it is still `true`, so setting `true` there does not keep the popover.
- Destroyed within `hide`, the popover does not report `false`, as when destroyed while shown: reset a bound `cPopoverVisible` if the element comes back.

### Animation
- Use `[cPopoverAnimation]="false"` to show and hide the popover without fading. <span class="badge badge-sm bg-info">~5.7.45</span>

## Usage
A popover shown on hover or focus, can be dismissed by pressing the <kbd>Escape</kbd> key, helping satisfy the [WCAG 1.4.13 "Content on Hover or Focus"](https://www.w3.org/WAI/WCAG21/Understanding/content-on-hover-or-focus.html) success criterion. Pressed before the popover appears, the key drops it and reaches the page; earlier versions swallowed it. <span class="badge badge-sm bg-info">~5.7.45</span>

## API reference

### Popover Module

```typescript
import { PopoverModule } from '@coreui/angular';

@NgModule({
    imports: [PopoverModule,]
})
export class AppModule() { }
```

### cPopover
_directive_

```jsx
import { PopoverDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cPopover` | `string \| TemplateRef<any>` | `undefined` | Content of popover |
| `cPopoverAnimation` | `boolean` | `true` | Fades the popover in and out. |
| `cPopoverDelay` | `number \| object` | `{ show: 150, hide: 0 }` | Delay in ms: `show` before the popover appears, `hide` after its trigger ends. A number sets both. |
| `cPopoverOptions` | `Partial<Options>` | `{}` | Optional popper Options object, takes precedence over cPopoverPlacement prop |
| `cPopoverPlacement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Describes the placement of your component after Popper.js has applied all the modifiers that may have flipped or altered the originally provided placement property. |
| `cPopoverRef` | `ElementRefDirective` | `undefined` | ElementRefDirective for positioning the popover on reference element |
| `cPopoverTrigger` | `Triggers \| Triggers[]` | `'hover'` | Sets which event handlers you’d like provided to your toggle prop. You can specify one trigger or an array of them. |
| `cPopoverVisible` | `boolean` | `false` | Toggle the visibility of popover component. |

### Events

| Name | Description |
| --- | --- |
| `cPopoverVisibleChange` | Emitted when `cPopoverVisible` changes. |

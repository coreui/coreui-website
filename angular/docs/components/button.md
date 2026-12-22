# Angular Button Component

> Angular button directive for actions in tables, forms, cards, and more, with various styles, states, and sizes.

## Examples

CoreUI includes several predefined button components, each serving its own semantic purpose. Buttons show what action happens when the user clicks or touches them. They initiate operations in the background and foreground of an experience.

> Conveying meaning to assistive technologies  Using color to add meaning only provides a visual indication. It is not conveyed to users of assistive technologies, such as screen readers. Make the information denoted by the color obvious from the content itself (e.g. the visible text). Otherwise, include it through alternative means, such as additional text hidden with the .visually-hidden class.

## Disable text wrapping

To keep the button text from wrapping, add the `.text-nowrap` class to the `<button>`. In Sass, set `$btn-white-space: nowrap` to disable text wrapping for each button.

## Button directive

The `cButton` directive is designed for `<button>`, `<a>` or `<input>` elements. Some browsers may render them slightly differently.

When `cButton` is on an `<a>` that triggers functionality (e.g. collapsing content), give the link `role="button"`. This conveys its meaning to assistive technologies such as screen readers.

## Outline buttons

Set the `variant="outline"` prop to remove all background colors.

## Ghost buttons

Set the `variant="ghost"` prop for a ghost button without background colors.

## Sizes

Add `size="lg"` or `size="sm"` for larger or smaller buttons.

## Shapes

### Pill buttons

### Square buttons

## Disabled state

Add the `disabled` boolean prop to any `<button>` component to make it look inactive. A disabled button gets `pointer-events: none`, so hover and active states don't trigger.

Disabled `<a>` buttons act a little differently:

`<a>`s don't support the `disabled` attribute, so CoreUI adds the `.disabled` class to make them look inactive. CoreUI also adds the `aria-disabled="true"` attribute to show their state to assistive technologies.

> Link functionality caveat The .disabled class uses pointer-events: none to try to disable the link functionality of &#x3C;a>s, but that CSS property is not yet standardized. Even in browsers that support pointer-events: none, keyboard navigation remains unaffected. Sighted keyboard users and users of assistive technologies can still activate these links. To be safe, add tabindex="-1" to these links, in addition to aria-disabled="true", to keep them from receiving keyboard focus. Also use custom JavaScript to disable their functionality altogether.

## Block buttons

Use utilities to create buttons that span the full width of a parent.

This responsive variation stacks the buttons vertically until the `md` breakpoint. There, `.d-md-block` replaces the `.d-grid` class, nullifying the `gap-2` utility. Resize your browser to see them change.

Adjust the width of block buttons with grid column width classes. For a half-width "block button", use `.col-6`. Center it horizontally with `.mx-auto`.

Use additional utilities to align buttons when horizontal. Here, the previous responsive example gets some flex utilities and a margin utility on the button. They right-align the buttons when they're no longer stacked.

## API

### Button Module

```typescript
import { ButtonModule } from '@coreui/angular';

@NgModule({
  imports: [ButtonModule,]
})
export class AppModule {}
```

### cButton
_directive_

```jsx
import { ButtonDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` | Active state of the component. |
| `color` | `string` | `'primary'` | Themed color of the component. |
| `disabled` | `boolean` | `false` | Disables the component. |
| `shape` | `string` | - | Shape of the component. |
| `size` | `'' \| 'sm' \| 'lg'` | `''` | Size of the component. |
| `tabindex` | `number` | `undefined` | Tab order of the element. |
| `type` | `ButtonType` | `'button'` | Type of the button. Always set it on a `<button>` element. Browsers may use different default types. |
| `variant` | `'ghost' \| 'outline'` | - | Button variant. |

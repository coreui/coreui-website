# Angular Tabs Component

> The CoreUI Angular Tabs component creates accessible tabbed navigation. It supports various styles and configurations.

_Added in 5.2.0._

## Examples
The basic Angular tabs example uses `variant="tabs"` for a tabbed interface.

## Available styles
Style the tabs with modifiers and utilities. Mix and match them, or build your own.

### Unstyled
Without the `variant` prop, the component defaults to a basic style.

### Pills
Take that same code, but use `variant="pills"` instead:

### Underline

With the same code, use `variant="underline"`:

### Underline border

Use the same code again, with `variant="underline-border"`:

### Enclosed

_Added in 5.7.25._

Use `variant="enclosed"` to give the tabs a subtle border and rounded styling.

### Enclosed pills

_Added in 5.7.25._

Use `variant="enclosed-pills"` for a pill-style appearance of each tab, with pill-shaped borders and smoother
outlines.

## Tabs layout
### Fill
Extend your tabs content to the full available width with one of the modifier classes. To proportionately fill all available space, use `layout="fill"`. All horizontal space is occupied, but not every tab item has the same width.

### Justify
For equal-width elements, use `layout="justified"`. Tabs occupy all horizontal space, and unlike `layout="fill"`, every tab item has the same width.

## Accessibility

Dynamic tabbed interfaces, as described in the <a href="https://www.w3.org/WAI/ARIA/apg/patterns/tabs/" target="_blank">WAI-ARIA Authoring Practices</a>, require `role="tablist"`, `role="tab"`, `role="tabpanel"`, and additional `aria-` attributes. These convey their structure, functionality and current state to users of assistive technologies (such as screen readers).

### WAI-ARIA Roles
- The container for the set of tabs has the role `tablist`.
- Each tab has the role `tab` and sits inside the element with the role `tablist`.
- Each content panel for a tab has the role `tabpanel`.
- If the tab list has a visible label, the `tablist` element has `aria-labelledby` referring to the labeling element. Otherwise, it has a label from `aria-label`.
- Each element with the role `tab` has `aria-controls` referring to its `tabpanel` element.
- The active tab has `aria-selected` set to `true`. All other tabs have it set to `false`.
- Each element with the role `tabpanel` has `aria-labelledby` referring to its `tab` element.

The CoreUI Angular Tabs component manages all `role="..."` and `aria-` attributes automatically. It handles the selected state by adding `aria-selected="true"` to the active tab.
A tab and a tab panel with the same `itemKey` refer to each other. The tab's `aria-controls` takes the panel's `id`, and the panel's `aria-labelledby` takes the tab's `id`. This includes an `id` you set yourself. Without a matching panel or tab, they use the default ids `{c-tabs id}-panel-{itemKey}` and `{c-tabs id}-tab-{itemKey}`. An `aria-controls` or `aria-labelledby` you set yourself takes precedence.

### Keyboard Interaction

**When focus enters the tabs list:**

- <kbd>Tab</kbd>: Places focus on the active tab element, or on the first enabled tab when no tab is active. When no tab is active and every tab is disabled, the tab list is skipped.

**When focus is on a tab element:**

- <kbd>Tab</kbd>: Moves focus to the next element in the tab sequence, typically the tabpanel unless the first focusable element inside the tabpanel is found earlier.
- <kbd>Left Arrow</kbd>: Moves focus to the previous enabled tab and activates it. If on the first enabled tab, it wraps around to the last enabled tab.
- <kbd>Right Arrow</kbd>: Moves focus to the next enabled tab and activates it. If on the last enabled tab, it wraps around to the first enabled tab.
- <kbd>Home</kbd>: Moves focus to the first enabled tab and activates it.
- <kbd>End</kbd>: Moves focus to the last enabled tab and activates it.
- <kbd>Enter</kbd> or <kbd>Space</kbd>: Activates the focused tab.

Focus alone does not activate a tab. The arrow keys skip disabled tabs and are mirrored in a right-to-left layout. A disabled active tab keeps `aria-selected="true"` and stays in the tab sequence with `aria-disabled="true"` instead of `disabled`, so the tab list keeps its place.

## Customizing
### CSS variables

CoreUI Angular tabs use local CSS variables on `.nav`, `.nav-tabs`, `.nav-pills`, `.nav-underline` and `.nav-underline-border` for real-time customization. Their values are set via Sass, so Sass customization still works.

On the `.nav` base class:

```scss
--cui-nav-link-padding-x: #{$nav-link-padding-x};
--cui-nav-link-padding-y: #{$nav-link-padding-y};
@include rfs($nav-link-font-size, --cui-nav-link-font-size);
--cui-nav-link-font-weight: #{$nav-link-font-weight};
--cui-nav-link-color: #{$nav-link-color};
--cui-nav-link-hover-color: #{$nav-link-hover-color};
--cui-nav-link-disabled-color: #{$nav-link-disabled-color};
```

On the `.nav-tabs` modifier class:

```scss
--cui-nav-tabs-border-width: #{$nav-tabs-border-width};
--cui-nav-tabs-border-color: #{$nav-tabs-border-color};
--cui-nav-tabs-border-radius: #{$nav-tabs-border-radius};
--cui-nav-tabs-link-hover-border-color: #{$nav-tabs-link-hover-border-color};
--cui-nav-tabs-link-active-color: #{$nav-tabs-link-active-color};
--cui-nav-tabs-link-active-bg: #{$nav-tabs-link-active-bg};
--cui-nav-tabs-link-active-border-color: #{$nav-tabs-link-active-border-color};
```

On the `.nav-pills` modifier class:

```scss
--cui-nav-pills-border-radius: #{$nav-pills-border-radius};
--cui-nav-pills-link-active-color: #{$nav-pills-link-active-color};
--cui-nav-pills-link-active-bg: #{$nav-pills-link-active-bg};
```

On the `.nav-underline` modifier class:

```scss
--cui-nav-underline-gap: #{$nav-underline-gap};
--cui-nav-underline-border-width: #{$nav-underline-border-width};
--cui-nav-underline-link-active-color: #{$nav-underline-link-active-color};
```

On the `.nav-underline-border` modifier class:

```scss
--cui-nav-underline-border-gap: #{$nav-underline-border-gap};
--cui-nav-underline-border-border-color: #{$nav-underline-border-border-color};
--cui-nav-underline-border-border-width: #{$nav-underline-border-border-width};
--cui-nav-underline-border-link-padding-x: #{$nav-underline-border-link-padding-x};
--cui-nav-underline-border-link-padding-y: #{$nav-underline-border-link-padding-y};
--cui-nav-underline-border-link-color: #{$nav-underline-border-link-color};
--cui-nav-underline-border-link-active-color: #{$nav-underline-border-link-active-color};
--cui-nav-underline-border-link-disabled-color: #{$nav-underline-border-link-disabled-color};
```

#### How to use CSS variables

```ts
const vars = {
'--my-css-var': 10,
'--my-another-css-var': "red"
}
```

```html
<div [ngStyle]="vars"></div>
```

### Sass variables

```scss
$nav-link-padding-y:                .5rem !default;
$nav-link-padding-x:                1rem !default;
$nav-link-font-size:                null !default;
$nav-link-font-weight:              null !default;
$nav-link-color:                    var(--cui-link-color) !default;
$nav-link-hover-color:              var(--cui-link-hover-color) !default;
$nav-link-transition:               color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out !default;
$nav-link-disabled-color:           var(--cui-secondary-color) !default;
$nav-link-focus-box-shadow:         $focus-ring-box-shadow !default;

$nav-tabs-border-color:             var(--cui-border-color) !default;
$nav-tabs-border-width:             var(--cui-border-width) !default;
$nav-tabs-border-radius:            var(--cui-border-radius) !default;
$nav-tabs-link-hover-border-color:  var(--cui-secondary-bg) var(--cui-secondary-bg) $nav-tabs-border-color !default;
$nav-tabs-link-active-color:        var(--cui-emphasis-color) !default;
$nav-tabs-link-active-bg:           var(--cui-body-bg) !default;
$nav-tabs-link-active-border-color: var(--cui-border-color) var(--cui-border-color) $nav-tabs-link-active-bg !default;

$nav-pills-border-radius:           var(--cui-border-radius) !default;
$nav-pills-link-active-color:       $component-active-color !default;
$nav-pills-link-active-bg:          $component-active-bg !default;

$nav-underline-gap:                 1rem !default;
$nav-underline-border-width:        .125rem !default;
$nav-underline-link-active-color:   var(--cui-emphasis-color) !default;

$nav-underline-border-gap:                  .5rem !default;
$nav-underline-border-border-color:         var(--cui-border-color) !default;
$nav-underline-border-border-width:         .125rem !default;
$nav-underline-border-link-padding-y:       .5rem !default;
$nav-underline-border-link-padding-x:       .5rem !default;
$nav-underline-border-link-color:           var(--cui-secondary-color) !default;
$nav-underline-border-link-active-color:    var(--cui-primary) !default;
$nav-underline-border-link-disabled-color:  var(--cui-tertiary-color) !default;

$nav-enclosed-padding:                   .125rem !default;
$nav-enclosed-bg:                        var(--cui-tertiary-bg) !default;
$nav-enclosed-border-radius:             $border-radius-lg !default;
$nav-enclosed-link-padding-y:            .375rem !default;
$nav-enclosed-link-padding-x:            .875rem !default;
$nav-enclosed-link-color:                var(--cui-body-color) !default;
$nav-enclosed-link-border-width:         1px !default;
$nav-enclosed-link-active-color:         var(--cui-body-color) !default;
$nav-enclosed-link-active-bg:            var(--cui-body-bg) !default;
$nav-enclosed-link-active-border-color:  var(--cui-border-color) !default;
$nav-enclosed-link-hover-box-shadow:     var(--cui-box-shadow-sm) !default;
$nav-enclosed-link-disabled-color:       var(--cui-secondary-color) !default;
```

## API reference

### Tabs2Module

- with standalone components:

```typescript
import { Tabs2Module } from '@coreui/angular';

@Component({
    selector: 'your-component',
    standalone: true,
    imports: [Tabs2Module]
})
export class YourComponent { }
```

- with NgModules:

```typescript
import { Tabs2Module } from '@coreui/angular';

@NgModule({
    imports: [Tabs2Module]
})
export class YourModule { }
```

### c-tabs
_component_
`exportAs: cTabs`

```jsx
import { TabsComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activeItemKey` | `string \| number` | - | The active item key. |
| `id` | `string \| null` | `tabs-{n}` | HTML id attribute. |

### Events

| Name | Description |
| --- | --- |
| `activeItemKeyChange` | Emitted when `activeItemKey` changes. |

### c-tabs-list
_component_
`exportAs: cTabsList`

```jsx
import { TabsListComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `'fill' \| 'justified'` | `undefined` | Specify a layout type for component. |
| `role` | `string` | `'tablist'` | Set the role to tab list. |
| `variant` | `'enclosed' \| 'enclosed-pills' \| 'pills' \| 'tabs' \| 'underline' \| 'underline-border'` | `undefined` | Set the variant to tabs, pills, underline or enclosed. |

### cTab
_directive_
`exportAs: cTab`

```jsx
import { TabDirective } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-controls` | `string \| null` | `{c-tabs id}-panel-{itemKey}` | aria-controls attribute. Follows the `id` of the `c-tab-panel` with the same `itemKey`, a custom one included. |
| `disabled` | `boolean` | `false` | Disables the tab. A disabled tab that is selected or has focus stays focusable with `aria-disabled`. |
| `id` | `string \| null` | `{c-tabs id}-tab-{itemKey}` | Element id attribute |
| `itemKey` | `string \| number` | - | Item key. |

### c-tabs-content
_component_
`exportAs: cTabsContent`

- wrapper for tab panels

```jsx
import { TabsContentComponent } from '@coreui/angular'
```

### c-tab-panel
_component_
`exportAs: cTabPanel`

```jsx
import { TabPanelComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-labelledby` | `string \| null` | `{c-tabs id}-tab-{itemKey}` | aria-labelledby attribute. Follows the `id` of the `cTab` with the same `itemKey`, a custom one included. |
| `id` | `string \| null` | `{c-tabs id}-panel-{itemKey}` | Element id attribute |
| `itemKey` | `string \| number` | - | Item key. |
| `role` | `string` | `'tabpanel'` | Element role. |
| `tabindex` | `number` | `0` | tabindex attribute. |
| `transition` | `boolean` | `true` | Enable fade in transition. |

### Events

| Name | Description |
| --- | --- |
| `visibleChange` | visible change output |

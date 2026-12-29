# Angular Icons Component

> Official Angular component for CoreUI Icons and CoreUI Icons PRO.

Angular `cIcon` directive for [CoreUI Icons SVG set](https://coreui.io/icons/).

## Features
- Loading icons:
  - store icons by name in Angular root service
  - directly pass SVG content
- Reduces icons bundle size when imported as single icons
- Full functionality of `svg` tag
- Lean API

## Installation
To use our icon directive with the CoreUI Icons library, install two additional packages:

- CoreUI Icons library `@coreui/icons`
- CoreUI Angular Icon component `@coreui/icons-angular`

CoreUI v5.x Icons for Angular supports `ng add`, which installs all required dependencies.

```bash
ng add @coreui/icons-angular
```

#### npm

```bash
npm install @coreui/icons@3 @coreui/icons-angular@~5.7
```

## Examples

### Single icon

Import necessary icons only, directly into your component.

### All icons

Not recommended: it can drastically increase your bundle size.

## Usage

### IconSet Service

1. Import IconSet Service at module level, in the root module and/or other modules.

```typescript
// app NgModule (excerpt)

import { IconModule, IconSetService } from '@coreui/icons-angular';

@NgModule({
  imports: [
    IconModule,
...
  providers: [
    IconSetService
...
```

#### Import required icons

2. Upload the required icons into IconSet Service in the app component.

```typescript
// app component (excerpt)

import { IconSetService } from '@coreui/icons-angular';
import { cilListNumbered, cilPaperPlane, brandSet } from '@coreui/icons';

@Component({...})
export class AppComponent {
  constructor(
    public iconSet: IconSetService
  ) {
    iconSet.icons = { cilListNumbered, cilPaperPlane, ...brandSet };
  }
...
```

#### Use icons

3. Use icons by the `name` prop anywhere in your Angular application.

## Accessibility

`cIcon` and `c-icon` show an icon to screen readers only when the icon has a name:

- Without a `title`, `aria-label` or `aria-labelledby`, the svg gets `aria-hidden="true"`. Use this for an icon next to text that already says what it means, such as the label of a button.
- With a `title`, the svg is an image named by it. The title renders as the svg's `<title>`, which the browser shows as a tooltip, and as its `aria-label`, so a button whose only content is the icon gets its name from the icon in Safari with VoiceOver as well.
- `aria-label` or `aria-labelledby` name the icon without a tooltip. On `cIcon` set them on the svg, as attributes or `[attr.*]` bindings; a binding is read when the icon renders and when its `title` changes. On `c-icon` pass them in `attributes`.
- An `aria-hidden` you set on the svg, or in the `attributes` of `c-icon`, always wins.
- An icon next to text that already names the control needs no `title`: with one, the icon is named too and the control's name repeats it.

## API
> Use either the `name` or the `content` prop. Your choice defines how icons are imported.

### cIcon
_directive_

```jsx
import { IconDirective } from '@coreui/icons-angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `cIcon` | `string \| any[] \| string[]` | `undefined` | SVG content of the icon, or a `[viewBox, content]` pair. Use this or `name`: it decides how the icon is imported. |
| `customClasses` | `NgCssClass` | - | Overwrites the default `.icon` classes. |
| `height` | `string` | - | SVG `height` attribute. |
| `name` | `string` | `''` | Name of an SVG icon stored in `IconSetService`. |
| `pointer-events` | `IPointerEvents` | `'none'` | CSS `pointer-events` property of the icon. |
| `role` | `string` | `'img'` | ARIA role of the icon. |
| `size` | `string` | `''` | Size of the icon. |
| `title` | `string` | - | SVG `title` tag, also set as the svg's `aria-label` unless the svg has its own. An svg named by no `title`, `aria-label` or `aria-labelledby` gets `aria-hidden="true"`, checked when the icon renders and when `title` changes; an `aria-hidden` or `aria-label` the page sets on the svg, static or bound, is left as it is. |
| `viewBox` | `string` | `undefined` | SVG `viewBox` attribute. |
| `width` | `string` | - | SVG `width` attribute. |
| `xmlns` | `string` | `'http://www.w3.org/2000/svg'` | SVG `xmlns` attribute. |

### IconSet
_service_

##### Props

| property | type | default | description|
| --- | --- | --- | --- |
| `getIcon()` | `(string): any[] ` | | returns an icon |
| `icons` | `IIconSet` | undefined | IconSet object |
| `iconNames` | `[key: string]: string` | _undefined_ | returns icon name from key |

## Available icons

The CoreUI Icons package has more than 1500 icons in multiple formats: SVG, PNG, and webfonts. They are symbols for
common actions and items. Use them in your web or mobile apps.

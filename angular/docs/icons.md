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
| `cIcon` | `string \| any[] \| string[]` | `undefined` | The icon itself: either its SVG content or a `[viewBox, content]` pair. Use this or `name`, as it decides how the icon is imported. |
| `customClasses` | `NgCssClass` | - | Overwrites the default `.icon` classes. |
| `height` | `string` | - | Sets the SVG `height` attribute. |
| `name` | `string` | `''` | Name of an SVG icon stored in `IconSetService`. |
| `pointer-events` | `IPointerEvents` | `'none'` | Sets the CSS `pointer-events` property of the icon. |
| `role` | `string` | `'img'` | Sets the ARIA role of the icon. |
| `size` | `string` | `''` | Size of the icon. |
| `title` | `string` | - | Sets the SVG `title` tag. |
| `viewBox` | `string` | `undefined` | Sets the SVG `viewBox` attribute. |
| `width` | `string` | - | Sets the SVG `width` attribute. |
| `xmlns` | `string` | `'http://www.w3.org/2000/svg'` | Sets the SVG `xmlns` attribute. |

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

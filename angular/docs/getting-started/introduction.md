# Angular Components Library

> CoreUI for Angular is a UI component library written in TypeScript. Learn how to include CoreUI Angular Components in your project.

## Installation

#### Prerequisites
Make sure your development environment includes `Node.js®` and an `npm` package manager.

###### Node.js
Angular 22 requires `Node.js` LTS version `^22.22.3`, `^24.15.0` or `^26.0.0`.

- To check your version, run `node -v` in a terminal/console window.
- To get `Node.js`, go to [nodejs.org](https://nodejs.org/).

###### Angular CLI

The Angular CLI scaffolds, develops, tests, deploys, and maintains Angular apps from a command shell.

Install the Angular CLI globally using a terminal/console window.

```bash
npm install -g @angular/cli
```

See also: <a href="https://angular.dev/tools/cli/setup-local" target="_blank">Angular setup</a>

#### Angular CLI

**CoreUI v5.7 for Angular 22** supports `ng add`, which installs all required dependencies.

```bash
ng add @coreui/angular
```

#### npm

Or use `npm install` directly.

```bash
npm install @coreui/angular @coreui/coreui @coreui/icons-angular
```

## Using components

```ts
import { AlertModule } from '@coreui/angular';

@NgModule({
  imports: [AlertModule,]
  })
export class AppModule {}
```

## Standalone components

Since version `4.4.x`, CoreUI Angular components are marked as `standalone: true`.

## Animations

Since `5.7.25`, no CoreUI Angular component uses `@angular/animations`. Animations run on CSS transitions. Our
components no longer need `BrowserAnimationsModule` or `provideAnimationsAsync()`. Drop `@angular/animations` from your
dependencies unless your own code uses it.

<div class="api-table" style="width: 30%">

| Component      | retired from |
|----------------|--------------|
| ~~SidebarNav~~ | `5.7.25`
| ~~Alert~~      | `5.7.15`
| ~~Carousel~~   | `5.7.15`
| ~~Collapse~~    | `5.7.15`
| ~~Loading Button~~ | `5.7.15`
| ~~Modal~~      | `5.7.15`
| ~~Offcanvas~~  | `5.7.15`
| ~~Toast~~      | `5.7.4` |

</div>

In earlier versions, the components above needed the animations provider: `BrowserAnimationsModule` with NgModules, or
`provideAnimationsAsync()` with standalone components.

## Providers

For the Sidebar and Dropdown to function correctly, you might need to import the required providers. Depending on your project configuration, do it in `app.module`, `app.config`, or `app.routes`.

```ts
...
importProvidersFrom(SidebarModule, DropdownModule)
...
```

## Stylesheets

Angular components are styled with the `@coreui/coreui` CSS library. You can also use them with the Bootstrap CSS
library, because `@coreui/coreui` is compatible with Bootstrap and extends its functionality. The only exception is
custom CoreUI components, which don't exist in the Bootstrap ecosystem.

### CoreUI CSS files

###### Installation

```bash
npm install @coreui/coreui
```

###### Basic usage

```scss
@use "@coreui/coreui/scss/coreui";
```

See also: <a href="https://coreui.io/bootstrap/docs/customize/sass/" target="_blank">Customize CoreUI CSS</a>

### Bootstrap CSS files

###### Installation (optional)

```bash
npm install bootstrap
```

###### Basic usage

Add the stylesheet to `styles` in `angular.json`:

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css"
]
```

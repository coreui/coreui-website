# Angular Input Mask Installation

> Install CoreUI Input Mask for Angular from npm and add the directive to a component.

## npm

```sh
npm install @coreui/angular-input-mask
```

The package depends on `@coreui/input-mask`, the engine, and npm installs it
with it. `InputMaskDirective` is standalone: add it to the `imports` of the
component that renders the input.

```ts
import { Component } from '@angular/core'
import { InputMaskDirective } from '@coreui/angular-input-mask'

@Component({
  imports: [InputMaskDirective],
  template: `<input type="tel" cInputMask="+48 000 000 000" />`
})
export class PhoneField {}
```

## Requirements

Angular 22. `@angular/core` and `@angular/forms` are peer dependencies;
`@angular/forms` is needed also when the input has no forms directive.

## Server rendering

On the server the directive attaches nothing and renders the written value
formatted, with the mask in force when the page is serialised. Its signals hold
that state, so a template that shows `raw()` renders it on the server too.

# Customize CoreUI Angular Templates

> Theme, customize, and extend CoreUI Angular Templates with Sass and global options.

## Overview

There are multiple ways to customize CoreUI for Angular. The best one depends on your project, the complexity of your
build tools, your version of CoreUI for Angular, browser support, and more.

Our two preferred methods are:

1. Extend our source files.
2. Override CoreUI styles.

<br />

## File structure

Use our source Sass files and their variables, maps, mixins, and functions to build faster and customize your project.

Whenever possible, avoid modifying CoreUI core files. For Sass, create your own stylesheet that imports CoreUI for
Bootstrap, so you can modify and extend it. With a package manager like npm, your file structure looks like this:

```text
your-project/
├── ...
├── node_modules/
│   ├── @coreui/coreui
│   │   ├── scss
│   │   └── ...
│   └── @coreui/angular
│       └── ...
├── src
│   └── scss
│       ├── _custom.scss
│       ├── ...
│       ├── _variables.scss
│       └── styles.scss
└── ...
```

<br />

## Variable defaults

Every Sass variable in CoreUI for Angular includes the `!default` flag. It lets you override the variable's default
value in your own Sass without modifying CoreUI source code. Copy and paste variables as needed, modify their values,
and remove the `!default` flag. A variable that is already assigned won't be re-assigned by the default values in
CoreUI.

The complete list of CoreUI variables is in `node_modules/@coreui/coreui/scss/_variables.scss`. Some variables are
set to `null`. They don't output the property unless you override them in your configuration.

This example changes the `background-color` and `color` of the `body` when importing and compiling CoreUI for Angular via npm:

```scss
// _variables.scss

// Default variable overrides
$body-bg: #000;
$body-color: #111;
```

<br />

## Custom styles and overrides

Put custom code for CoreUI components, or your own styles, in your `custom.scss`.

```scss
// _custom.scss

// Additional custom code here
.custom-component {
  border: 2px solid #222;
}
```

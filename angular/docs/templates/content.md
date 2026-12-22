# CoreUI Angular Template Content

> Discover the project structure of the CoreUI Angular Admin Template source code.

## Project structure

CoreUI follows the [Angular application project file structure](https://angular.dev/reference/configs/file-structure#application-source-files).

Unzip the downloaded folder. You'll see something like this:

```
coreui-angular-admin-template      # project root
├── node_modules/                  # installed* npm packages
├── src/                           # source code
│   ├── app/                       # main app directory
│   │   ├── icons/                 # icon set for the app
│   │   ├── layout/                # layout containers
│   │   │   └── default-layout/    # default layout container
│   │   │       └── _nav.ts        # sidebar navigation config
│   │   ├── views/                 # view components of application
│   │   │   ├── dashboard/         # dashboard component
│   │   │   └── ...                # additional view components
│   │   ├── app.component.ts       # root component of application
│   │   ├── app.config.ts          # app config
│   │   └── app.routes.ts          # app routes
│   ├── assets/                    # images, icons, etc.
│   ├── components/                # components for demo build only
│   ├── scss/                      # CoreUI scss styles for the project
│   ├── declarations.d.ts          # additional typings
│   ├── index.html                 # the main html template
│   └── main.ts                    # entry point of application
│
├── .editorconfig                  # code editors config
├── angular.json                   # Angular CLI config
├── package.json                   # npm package dependencies config
├── README.md
├── tsconfig.app.json              # TypeScript config for the app
├── tsconfig.json                  # TypeScript config
└── tsconfig.spec.json             # TypeScript config for unit tests
```

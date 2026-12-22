# CoreUI Angular Versions

> CoreUI Angular version chart: which Angular versions each CoreUI release supports, and how to update.

##### This topic provides information about updating your CoreUI Angular application to the latest version of Angular.

<br />

See:

- general update procedure for any Angular application: <a href="https://angular.dev/update-guide?v=21.0-22.0" target="_blank">Angular 22 Update Guide</a>
- update Angular to <a href="https://angular.dev/update-guide?v=20.0-21.0" target="_blank">v21</a>
- update Angular to <a href="https://angular.dev/update-guide?v=19.0-20.0" target="_blank">v20</a>
- update Angular to <a href="https://angular.dev/update-guide?v=18.0-19.0" target="_blank">v19</a>
- update Angular to <a href="https://angular.dev/update-guide?v=17.0-18.0" target="_blank">v18</a>
- update Angular to <a href="https://angular.dev/update-guide?v=16.0-17.0" target="_blank">v17</a>
- update Angular to <a href="https://angular.dev/update-guide?v=15.0-16.0" target="_blank">v16</a>
- update Angular to <a href="https://angular.dev/update-guide?v=14.0-15.0" target="_blank">v15</a>

<br />

### CoreUI v5

|`@coreui/angular`|note|Angular|app update
|:---|:---|:---|:---|
|`~5.7.x`|| `^22.3`| `ng update @angular/core@22.3 @angular/cli@22.3 @angular/cdk@22.3 @coreui/angular@~5.7 @coreui/icons-angular@~5.7 @coreui/angular-chartjs@~5.7 @coreui/coreui@^5.9`
|`~5.6.x`|| `^21.x`| `ng update @angular/core@21 @angular/cli@21 @angular/cdk@21 @coreui/angular@~5.6 @coreui/icons-angular@~5.6 @coreui/angular-chartjs@~5.6 @coreui/coreui@~5.4`
|`~5.5.x`|| `^20.x`| `ng update @angular/core@20 @angular/cli@20 @angular/cdk@20 @coreui/angular@~5.5 @coreui/icons-angular@~5.5 @coreui/angular-chartjs@~5.5 @coreui/coreui@~5.4`
|~~`~5.4.x`~~|_deprecated_| `^19.x`| `ng update @angular/core@19 @angular/cli@19 @angular/cdk@19 @coreui/angular@~5.4 @coreui/icons-angular@~5.4 @coreui/angular-chartjs@~5.4 @coreui/coreui@~5.4`
|~~`~5.2.x`~~|_deprecated_| `^18.x`| `ng update @angular/core@18 @angular/cli@18 @angular/cdk@18 @coreui/angular@~5.2 @coreui/icons-angular@~5.2 @coreui/angular-chartjs@~5.2 @coreui/coreui@~5.2`
|~~`~5.1.x`~~|_deprecated_| `^17.3`| `ng update @angular/core@17.3 @angular/cli@17.3 @angular/cdk@17.3 @coreui/angular@~5.1 @coreui/icons-angular@~5.1 @coreui/angular-chartjs@~5.1`
|~~`~5.0.x`~~|_deprecated_| `^17.x`| `ng update @angular/core@17 @angular/cli@17 @angular/cdk@17 @coreui/angular@~5.0 @coreui/icons-angular@~5.0 @coreui/angular-chartjs@~5.0`

Before 5.6.0, `SidebarNavHelper` and `DropdownService` are not provided in root. With `~5.5.x` and older, add
`importProvidersFrom(SidebarModule, DropdownModule)` to the application providers.

### CoreUI v4

|`@coreui/angular`|note|Angular|app update
|:---|:---|:---|:---|
|~~`~4.8.x`~~|_deprecated_|`^18.x`| `ng update @angular/core@18 @angular/cli@18 @angular/cdk@18 @coreui/angular@~4.8 @coreui/icons-angular@~4.8 @coreui/angular-chartjs@~4.8`
|~~`~4.7.x`~~|_deprecated_|`^17.3`| `ng update @angular/core@17 @angular/cli@17 @angular/cdk@17 @coreui/angular@~4.7 @coreui/icons-angular@~4.7 @coreui/angular-chartjs@~4.7`
|~~`~4.5.x`~~|_deprecated_|`^16.x`| `ng update @angular/core@16 @angular/cli@16 @angular/cdk@16 @coreui/angular@~4.5 @coreui/icons-angular@~4.5 @coreui/angular-chartjs@~4.5`
|~~`~4.4.x`~~|_deprecated_|`^15.x`| `ng update @angular/core@15 @angular/cli@15 @angular/cdk@15 @coreui/angular@~4.4 @coreui/icons-angular@~4.4 @coreui/angular-chartjs@~4.4`
|~~`~4.3.x`~~|_deprecated_|`^15.x`|
|~~`~4.2.x`~~|_deprecated_|`^14.x`| `ng update @angular/core@14 @angular/cli@14 @angular/cdk@14 @coreui/angular@~4.2 @coreui/icons-angular@~4.2 @coreui/angular-chartjs@~4.2`

### CoreUI v2

|`@coreui/angular`|Angular|note|
|:---|:---|:---|
|`~2.21.x`| `^21.2`|_standalone components_ |
|`~2.20.x`| `^20.x`|_standalone components_ |
|~~`~2.19.x`~~| `^19.x`|_deprecated_|
|~~`~2.18.x`~~| `^18.x`|_deprecated_|
|~~`~2.17.x`~~| `^17.x`|_deprecated_|
|~~`~2.16.x`~~| `^16.x`|_deprecated_|
|~~`~2.15.x`~~| `^15.x`|_deprecated_|
|~~`~2.14.x`~~| `^14.x`|_deprecated_|
|~~`~2.13.x`~~| `^13.x`|_deprecated_|

# Angular Widgets

> Angular widget components show app statistics.

> See how to import the required [CoreUI Icons](https://coreui.io/angular/docs/icons/).

## Examples

### Widget Stats A

Create custom Widget variants with `cTemplateId`:
- `widgetValueTemplate`
- `widgetActionTemplate`
- `widgetChartTemplate`

### Widget Stats B

### Widget Stats C

- `widgetIconTemplate`
- `widgetProgressTemplate`

### Widget Stats D

### Widget Stats E

### Widget Stats F

- `widgetIconTemplate`
- `widgetFooterTemplate`

## API reference

### Widgets Module

```typescript
import { DropdownModule, ProgressModule, SharedModule, WidgetsModule } from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';
import { ChartjsModule } from '@coreui/angular-chartjs';

@NgModule({
    imports: [
      DropdownModule,
      ProgressModule,
      SharedModule,
      WidgetsModule,
      IconModule,
      ChartjsModule
    ]
})
export class AppModule { }
```

### c-widget-stat-a
_component_

```jsx
import { WidgetStatAComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Themed color of the component. |
| `textBgColor` | `string` | - | Themed color scheme of the component, via `TextBgColorDirective`. Text color contrast meets WCAG 4.5:1. |
| `textColor` | `string` | - | Themed text color of the component, via `TextColorDirective`. |
| `title` | `string` | - | Widget title. |
| `value` | `string` | - | Widget value. |

### c-widget-stat-b
_component_

```jsx
import { WidgetStatBComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Themed color of the component. |
| `inverse` | `boolean` | `false` | Inverts colors from their default dark shade. |
| `text` | `string` | - | Widget helper text. |
| `textBgColor` | `string` | - | Themed color scheme of the component, via `TextBgColorDirective`. Text color contrast meets WCAG 4.5:1. |
| `textColor` | `string` | - | Themed text color of the component, via `TextColorDirective`. |
| `title` | `string` | - | Widget title. |
| `value` | `string` | - | Widget value. |

### c-widget-stat-c
_component_

```jsx
import { WidgetStatCComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Themed color of the component. |
| `icon` | `string` | - | Widget icon. |
| `inverse` | `boolean` | `false` | Inverts colors from their default dark shade. |
| `textBgColor` | `string` | - | Themed color scheme of the component, via `TextBgColorDirective`. Text color contrast meets WCAG 4.5:1. |
| `textColor` | `string` | - | Themed text color of the component, via `TextColorDirective`. |
| `title` | `string` | - | Widget title. |
| `value` | `string \| number` | - | Widget value. |

### c-widget-stat-d
_component_

```jsx
import { WidgetStatDComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Themed color of the component. |
| `textBgColor` | `string` | - | Themed color scheme of the component, via `TextBgColorDirective`. Text color contrast meets WCAG 4.5:1. |
| `textColor` | `string` | - | Themed text color of the component, via `TextColorDirective`. |
| `values` | `WidgetStatDValue[]` | - | Values and subtitles. |

### c-widget-stat-e
_component_

```jsx
import { WidgetStatEComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Themed color of the component. |
| `textBgColor` | `string` | - | Themed color scheme of the component, via `TextBgColorDirective`. Text color contrast meets WCAG 4.5:1. |
| `textColor` | `string` | - | Themed text color of the component, via `TextColorDirective`. |
| `title` | `string` | - | Widget title. |
| `value` | `string \| number` | - | Widget value. |

### c-widget-stat-f
_component_

```jsx
import { WidgetStatFComponent } from '@coreui/angular'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Themed color of the component. |
| `footer` | `string` | - | Widget footer. |
| `icon` | `string` | - | Widget icon. |
| `padding` | `boolean` | `false` | Padding of the component. |
| `textBgColor` | `string` | - | Themed color scheme of the component, via `TextBgColorDirective`. Text color contrast meets WCAG 4.5:1. |
| `textColor` | `string` | - | Themed text color of the component, via `TextColorDirective`. |
| `title` | `string` | - | Widget title. |
| `value` | `string \| number` | - | Widget value. |

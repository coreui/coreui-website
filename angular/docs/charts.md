# Angular Charts Component

> Angular Charts component is the CoreUI wrapper for Chart.js 4.x.

## Installation
To use our Chart.js Angular wrapper, install these additional packages:

- Chart.js v4.x library `chart.js`
- CoreUI Chart.js tooltip plugin and styles `@coreui/chartjs`
- CoreUI Angular Chart.js component `@coreui/angular-chartjs`

### Angular CLI

CoreUI v5.x Chart.js for Angular supports `ng add`, which installs all required dependencies.

```bash
ng add @coreui/angular-chartjs@5.7
```

### npm

Or use `npm install` directly.

```bash
npm install chart.js@4
npm install @coreui/chartjs@4
npm install @coreui/angular-chartjs@5.7
```

### SCSS

Import custom CoreUI tooltip styles for Chart.js:

```scss
@use '@coreui/chartjs/scss/coreui-chartjs' as *;
```

## Chart types

### Line Chart

A line chart plots data points on a line. It often shows trend data or compares two data sets. [Line Chart properties](https://www.chartjs.org/docs/latest/charts/line.html#dataset-properties)

### Bar Chart

A bar chart shows data values as vertical bars. It is sometimes used for trend data and to compare multiple data sets side by side. [Bar Chart properties](https://www.chartjs.org/docs/latest/charts/bar.html#dataset-properties)

### Radar Chart

A radar chart shows multiple data points and the variation between them. It is often useful for comparing the points of two or more data sets. [Radar Chart properties](https://www.chartjs.org/docs/latest/charts/radar.html#dataset-properties)

### Doughnut and Pie Charts

Pie and doughnut charts are probably the most commonly used charts. They are divided into segments. The arc of each segment shows the proportional value of each piece of data. [Doughnut and Pie Charts properties](https://www.chartjs.org/docs/latest/charts/doughnut.html#dataset-properties)

### Polar Area Chart

Polar area charts are similar to pie charts, but each segment has the same angle. The radius of each segment depends on the value. [Polar Area Chart properties](https://www.chartjs.org/docs/latest/charts/polar.html#dataset-properties)

### Bubble Chart

A bubble chart displays three dimensions of data at the same time. The first two dimensions set the location of the bubble on the horizontal and vertical axes. The third sets the size of the bubble. [Bubble Chart properties](https://www.chartjs.org/docs/latest/charts/bubble.html#dataset-properties)

### Scatter Chart

Scatter charts are based on line charts, with the x axis changed to a linear axis. Data must be passed as objects with X and Y properties. The example below creates a scatter chart with two datasets of 4 points each. [Scatter Chart properties](https://www.chartjs.org/docs/latest/charts/scatter.html#dataset-properties)

## API

```typescript
import { ChartjsModule } from '@coreui/angular-chartjs';

@NgModule({
  imports: [
    ChartjsModule,
  ]
})
export class AppModule {}
```

### c-chart
_component_

`exportAs: cChart`

##### Inputs:

|name|description|type|default|
|---|---|---|---|
|`customTooltips`|Enables custom HTML-based tooltips|`boolean`|_true_
|`data`|The data passed to Chart.js chart|[`ChartData`](https://www.chartjs.org/docs/latest/api/interfaces/ChartData.html)|_undefined_
|`options`|The options object that is passed into the Chart.js chart|[`ChartOptions`](https://www.chartjs.org/docs/latest/general/options.html)|`{}`
|`plugins`|The plugins array that is passed into the Chart.js chart|[`Plugin[]`](https://www.chartjs.org/docs/latest/api/interfaces/Plugin.html)|`[]`
|`redraw`|If true, will tear down and redraw chart on all updates|`boolean`|_false_
|`type`|Chart.js chart type.|[`keyof ChartTypeRegistry`](https://www.chartjs.org/docs/latest/api/interfaces/ChartTypeRegistry.html)|_bar_
|`wrapper`|Put the chart into the wrapper with `display: block`.|`boolean`|_true_
|`height`|Height attribute applied to the rendered canvas (px)|`number`|_null_
|`width`|Width attribute applied to the rendered canvas (px)|`number`|_null_
|`id`|HTML id attribute applied to the rendered canvas|`string`|`c-chartjs-<n>` (generated)

##### Outputs:

|name|description|
|---|---|
|`chartRef`|Returns Chart reference when instantiated. Allows direct access to Chart API.
|`getDatasetAtEvent`|Proxy for Chart.js getDatasetAtEvent. Calls with dataset and triggering event.
|`getElementAtEvent`|Proxy for Chart.js getElementAtEvent. Calls with single element array and triggering event.
|`getElementsAtEvent`|Proxy for Chart.js getElementsAtEvent. Calls with element array and triggering event.

## See also

- Chart.js docs [https://www.chartjs.org/docs/](https://www.chartjs.org/docs/)

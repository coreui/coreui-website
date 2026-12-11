# Angular Smart Table Component (DataTable)

> Angular Smart Table (DataTable) displays and manipulates tabular data with sorting, filtering, pagination, and search. It works with large datasets.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Features

- Filter items by one or all columns
- Sort items by column
- Pagination with `c-smart-pagination` (set `pagination`)
- Customize style of specific rows, columns and cells
- Customize display of columns
- Load with initial filters and sorter state
- Loading state visualization
- Default header labels generation based on column names

## Examples

### Basic usage

### Default header
- labels generation based on column names

### Custom headers
- custom table header templates <div class="badge bg-info badge-sm">~4.7.7</div>

To add a custom column header template with a *`labelTemplateName`*:
1. HTML: add `ng-template` with `cTemplateId="columnLabel_`*`labelTemplateName`*`"` and `let-column` template variable
2. TypeScript: define `IColumns[]` config with `_labelTemplateId` and optional `_data`

### Column groups

Group related columns under a shared header to present categorized data or compare different sets. The group header spans the width of its columns.
Column groups can be nested and styled.

### Custom filters

To filter a column with a *`columnName`*:
1. HTML: add `ng-template` with `cTemplateId="columnFilter_`*`columnName`*`"` with _your component_
2. TypeScript: create `filterFunction` and pass it to the `columnFilterValue` prop of the `c-smart-table` component

##### Custom filter with MultiSelect

##### Custom filter with Date Range Picker

### Custom functions

##### Custom filter/sorter functions with nested data column

##### Custom filter/sorter functions with `tableData` template aggregated columns

<div class="badge bg-info badge-sm">~5.2.19</div>

### Selection

- Starting from <div class="badge bg-info badge-sm">~5.7.44</div>, bind `[(selectedItems)]` to follow and set the selection. `selectedItemsChange` carries the objects passed in `items` or `selectedItems`, in the order they were selected. `rowClick`, `filteredItemsChange` and the `tableData` and `tableDetails` templates still pass the copies. Compare them with the selection by the `itemKey` value, or read `item._selected`. A click on a row checkbox reaches `rowClick` before the selection changes. `rowChecked` reports the new state. Setting `selectedItems` does not emit `selectedItemsChange`.
- <span class="badge bg-info badge-sm">~5.7.44</span> `itemKey` names the field that identifies a record. With it, a selected record stays selected and keeps its row when `items` brings a new object for it. `selectedItems` can then hold any object with the same key value, so a saved selection can be restored. A key that `items` does not have stays selected until `selectedItems` leaves it out. Until then, it keeps the select all checkbox mixed. Without `itemKey`, a record is the object itself. An object in `selectedItems` that is not in `items` drops out of the selection: silently when the table has rows, with `selectedItemsChange` when the first rows come.
- <span class="badge bg-info badge-sm">~5.7.45</span> `itemKey` reads own enumerable fields only. A class getter is not a key. The object then identifies the item, also in `selectedItems`. Dev mode warns.
- <span class="badge bg-info badge-sm">~5.7.44</span> `rowChecked` and `selectAllClick` report the click before `selectedItemsChange`.
- <span class="badge bg-info badge-sm">~5.7.44</span> The select all checkbox in the header and the footer toggles the filtered selectable rows on every page. It leaves hidden, `_selectable: false` and outside records as they are. From a partial selection, a click selects them all. Without such rows, it is `aria-disabled` and stays focusable.
- <span class="badge bg-info badge-sm">~5.7.44</span> `_selected` on an item is read once, from the first non-empty items, while `selectedItems` has no array. It does not emit `selectedItemsChange`. Prefer `selectedItems`.

### No items label

- Starting from <div class="badge bg-info badge-sm">~5.7.42</div> `noItemsLabel` takes an `ng-template` as well as a string, rendered when no row is left to show.

### External items per page

- Starting from <div class="badge bg-info badge-sm">~5.7.42</div> `[itemsPerPageSelect]="{ external: true }"` leaves the choice to the page: the selection is only emitted by `itemsPerPageChange`.
- To apply it, bind the value back to `itemsPerPage` right away. Set a two-way bound `[(activePage)]` to 1, then load data. A value the page does not bind back is refused, and the selector keeps showing the bound `itemsPerPage`.

### Summary row

- Starting from <div class="badge bg-info badge-sm">~4.5.26</div>, pass an ng-template with `cTemplateId="tableSummaryRow"` as c-smart-table content.
- Style `tr` and `th` elements as needed. Display any data you want.

### External data

**CoreUI Angular Smart Table** (Angular DataTable) can load data from an external source, such as an API or a server-side script. Use it for large datasets you don't want to load at once, or to let users work with the data without reloading the page.

Use the <a href="https://angular.dev/guide/http" target="_blank">`HttpClient`</a> to communicate with the data source and _get_ the external data from the backend into the table.

Example with external data (**10,000+ records**):

## Bound state

- <span class="badge bg-info badge-sm">~5.7.43</span> Setting `columnFilterValue`, `tableFilterValue`, `sorterValue` or `activePage` does not emit the matching `*Change` event. The events report what the user did in the table, so a two-way binding gets no echo. The one exception is `activePageChange` for the table's own page resets, described next.
- A `columnFilterValue` or `tableFilterValue` binding that changes the filter to a non-empty one moves the table to page 1. <span class="badge bg-info badge-sm">~5.7.43</span> `tableFilter.value` does the same. An `activePage` changed in the same pass wins. With `pagination`, a page past the last one also goes back to 1 once the table has rows. These resets emit `activePageChange` after change detection.
- <span class="badge bg-info badge-sm">~5.7.43</span> `tableFilterValue` takes `null` and `undefined` as no filter. So does the value of a single column in `columnFilterValue`. A column `filter` function is not called with an empty value.
- <span class="badge bg-info badge-sm">~5.7.43</span> Without `pagination` the table renders all items. An `itemsPerPage` that is not a positive integer uses 10.
- <span class="badge bg-info badge-sm">~5.7.43</span> A row is kept while its object stays in `items` and the row stays on the page. Select all and changes to other rows do not recreate it. A new object for the same record gives a new row, <span class="badge bg-info badge-sm">~5.7.44</span> unless `itemKey` is set and the new object has the same key value.
- <span class="badge bg-info badge-sm">~5.7.45</span> The table does not track changes made in place. Pass new objects: `items.map((item) => ({ ...item }))` (with `itemKey` to keep the selection), a new `columns` array or `tableProps` object.

## Accessibility

- <span class="badge bg-info badge-sm">~5.7.44</span> The table filter label is tied to its input. The built-in column filter input is named `Filter <label>`, with the column key in words when the label is missing or empty. `ariaColumnFilterLabel` takes a function of the column that returns another name. A `columnFilter_*` template is named by the page.
- <span class="badge bg-info badge-sm">~5.7.44</span> `ariaSelectAllLabel` names the select all checkbox in the header and the footer (`Select all rows`). `ariaSelectRowLabel` names every row checkbox (`Select row`). `ariaCleanerLabel` names the cleaner (`Clear filters and sorting`). On a non-English page, set them and `ariaColumnFilterLabel`. The pagination keeps its English names (`First page`, `Next page`) and titles (`Go to page 2`). The `loading` spinner keeps its `Loading...` status.
- <span class="badge bg-info badge-sm">~5.7.44</span> Sort and cleaner icons are hidden from assistive technologies.

## API

### SmartTable Module

```ts
import { NgModule } from '@angular/core';
import { SharedModule, SmartTableModule } from '@coreui/angular-pro';

@NgModule({
  imports: [SmartTableModule, SharedModule]
})
export class CustomAppModule {}
```

### SmartTable Standalone

```ts
import { Component } from '@angular/core';
import { SmartTableComponent } from '@coreui/angular-pro';

@Component({
  templateUrl: './custom-app.component.html',
  imports: [SmartTableComponent],
  standalone: true
})
export class CustomAppComponent {}
```

### c-smart-table
_component_

```jsx
import { SmartTableComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `activePage` | `number` | `1` | Sets active page. Bind it two-way, `[(activePage)]`, to follow the page the user moves to. |
| `ariaCleanerLabel` | `string` | `'Clear filters and sorting'` | Accessible name of the cleaner button. |
| `ariaColumnFilterLabel` | `object` | `'Filter ' and the column label, or the key in words when the label is missing or empty` | Function that returns the accessible name of the built-in column filter input. Receives the column object. A `columnFilter_*` template is named by the page. |
| `ariaSelectAllLabel` | `string` | `'Select all rows'` | Accessible name of the select all checkbox, in the header and in the footer. |
| `ariaSelectRowLabel` | `string` | `'Select row'` | Accessible name of the row checkbox. |
| `cleaner` | `boolean` | `false` | When set, displays table cleaner above table, next to the table filter (or in place of table filter if `tableFilter` prop is not set) Cleaner resets `tableFilterValue`, `columnFilterValue`, `sorterValue`. If clean is possible it is clickable (`tabIndex="0"` `role="button"`, `color="danger"`), otherwise it is not clickable and transparent. Cleaner can be customized through the `cleaner` slot. |
| `clickableRows` | `boolean` | `false` | Style table items as clickable. |
| `columnFilter` | `boolean \| IColumnFilter` | - | When set, displays additional filter row between table header and items, allowing filtering by specific column. Column filter can be customized, by passing prop as object with additional options as keys. Available options: - external (Boolean) - Disables automatic filtering inside component. - lazy (Boolean) - Set to true to trigger filter updates only on change event. `external` changed in place counts at the next table refresh, not at the next page change detection. |
| `columnFilterValue` | `IColumnFilterValue \| null` | - | Value of table filter. To set pass object where keys are column names and values are filter strings e.g.: { user: 'John', age: 12 } An empty value (`''`, `null`, `undefined`) does not filter its column; a column `filter` function is not called with it. Bind it two-way, `[(columnFilterValue)]`, to follow what the user types; setting it does not emit. A filter function that reads page state runs again at the next table refresh, not at the next page change detection. |
| `columns` | `IColumn[]` | - | Table columns configuration. Without columns (`null`, `undefined`) the table shows the keys of the first item, omitting those that begin with an underscore (e.g. '_classes'). `items` that change the rows and have keys, set together with a missing value, or the next such ones, settle these columns; later `items` keep them. An empty array shows no columns until `items` change the rows after it. In columns prop each array item represents one column. Item might be specified in two ways: String: each item define column name equal to item value. Object: item is object with following keys available as column configuration: - key (required)(String) - define column name equal to item key. - label (String) - define visible label of column. If not defined, label will be generated automatically based on column name, by converting kebab-case and snake_case to individual words and capitalization of each word. - _classes (String/Array/Object) - adds classes to all cells in a column - _style (String/Array/Object) - adds styles to the column header (useful for defining widths) - sorter (Boolean) - disables sorting of the column when set to false - filter (Boolean) - removes filter from column when set to false. The table copies each column when the array is set, except the leaves of column groups. A leaf changed in place, an object inside `_colProps` or `_colStyle` changed in place, and a `filter` or `sorter` function that reads page state show at the next table refresh, not at the next page change detection; other changes take a new array. The cells of a column, with the state of their templates, are kept while a column with its key stays; a repeated key keeps them by occurrence. |
| `columnSorter` | `boolean \| ISorter` | `false` | Enables table sorting by column value. Sorting will be performed correctly if values in column are one of type: string (case-insensitive) or number. Sorter can be customized, by passing prop as object with additional options as keys. Available options: - external (Boolean) - Disables automatic sorting inside component. - resettable (Boolean) - If set to true clicking on sorter have three states: ascending, descending and null. That means that third click on sorter will reset sorting, and restore table to original order. `external` changed in place counts at the next table refresh, not at the next page change detection. |
| `footer` | `boolean` | `false` | Displays table footer, which mirrors table header. (without column filter). |
| `header` | `boolean` | `false` | Displays table header. |
| `itemKey` | `string` | - | Name of the own enumerable item field that identifies a record, e.g. `'id'`. With it a selected record stays selected when `items` brings a new object for it (reload, server pages) or leaves it out; without it, for an item without such a field or with the value `null`, `undefined` or `''`, a record is the object itself and drops out of the selection when it leaves `items`; dev mode warns about a class getter, a method or an inherited value. The table copies all items when the array set in `items` adds, removes, moves or replaces an object compared to the last copy, and reads item values, this key included, from those copies: a value changed in place shows and counts from the next such array. A template binding sees only a new array, so change the bound array by passing a new one. |
| `items` | `IItem[]` | - | Array of objects, where each object represents one item - row in table. Additionally, you can add style classes to each row by passing them by '_classes' key and to single cell by '_cellClasses'. Example item: { name: 'John' , age: 12, _props: { color: 'success' }, _cellProps: { age: { class: 'fw-bold'}}} For column generation description see columns prop. A row is kept while its object stays in the array and the row stays on the page: select all, sorting and changes to other rows do not recreate it. A new object for the same record gives a new row, unless it has the same value in its own `itemKey` field; coming back from another page or from a filter that hid the row gives a new row too, and an object listed twice keeps only its first row. Pass changes as a new array, or set the changed array again in code; a change made in place to the bound array counts from the next one. The table copies the own enumerable fields of each item, so values from class getters or the prototype reach neither the cells, the filters and sorting, nor `itemKey`. Nested objects changed in place (`_props`, `_class`, `_cellClass`, `_cellProps`, `_cellStyle`) and rows pushed into the list `items` returns show at the next table refresh, not at the next page change detection; pass a new array. |
| `itemsPerPage` | `number` | `10` | Number of items per site, when pagination is enabled. A value that is not a positive integer (`null`, `undefined`, `NaN`, `0`, a fraction) uses 10. |
| `itemsPerPageLabel` | `string` | `'Items per page:'` | Label for items per page selector. |
| `itemsPerPageOptions` | `number[]` | `[5, 10, 20, 50]` | Items per page selector options. |
| `itemsPerPageSelect` | `boolean \| ItemsPerPageSelect` | `undefined` | Adds select element over table, which is used for control items per page in pagination. If you want to customize this element, pass an object with optional values: - external (Boolean) - disables automatic 'itemsPerPage' change: the pick is only emitted by `itemsPerPageChange`. To apply it, bind it back to `itemsPerPage` right away and set a two-way bound `[(activePage)]` to 1, then load data; a value not bound back is refused and the selector keeps showing the bound `itemsPerPage`. |
| `loading` | `boolean` | - | When set, table will have loading style: loading spinner and reduced opacity. When 'small' prop is enabled spinner will be also smaller. |
| `noItemsLabel` | `string \| TemplateRef<any>` | `'No items found'` | String or TemplateRef for passing custom noItemsLabel content. |
| `pagination` | `boolean` | `false` | Enables default pagination. Set to true for default setup or pass an object with additional CPagination props. Default pagination will always have the computed number of pages that cannot be changed. The number of pages is generated based on the number of passed items and 'itemsPerPage' prop. If this restriction is an obstacle, you can make external CPagination instead. Without pagination, all items are rendered. |
| `selectable` | `boolean` | - | Add checkboxes to make table rows selectable. |
| `selectAll` | `boolean` | `true` | Enables select all checkbox displayed in the header of the table. It selects the filtered selectable rows on every page, or clears them when they are all selected; rows hidden by filters, rows with `_selectable: false` and selected records outside `items` keep their state. Without such rows the checkbox is `aria-disabled` and does nothing. |
| `selectedItems` | `IItem[] \| null` | - | Selected items. Bind it two-way, `[(selectedItems)]`, to follow and set the selection; setting it does not emit `selectedItemsChange`. An item may be an object from `items`, a copy the table emitted, or any object that owns the same `itemKey` value as a row, e.g. `{ id: 2 }`; a class getter does not count. An item that is not in `items` drops out of the selection unless it owns an `itemKey` value; while `items` is empty it stays, and drops out with `selectedItemsChange` when the first rows come. `null` or `undefined` after an array clears the selection. `selectedItems()` returns the bound value; the current selection comes with `selectedItemsChange`. |
| `sorterValue` | `ISorterValue` | - | State of the sorter. Name key is column name, direction can be 'asc' or 'desc'. |
| `tableBodyProps` | `ITableSectionProps` | `{}` | Properties to `TableBody` component. An option changed in place shows at the next table refresh, not at the next page change detection; pass a new object. |
| `tableFilter` | `boolean \| ITableFilter` | - | When set, displays table filter above table, allowing filtering by specific column. Column filter can be customized, by passing prop as object with additional options as keys. Available options: - placeholder (String) - Sets custom table filter placeholder. - label (String) - Sets custom table filter label. - external (Boolean) - Disables automatic filtering inside component. - lazy (Boolean) - Set to true to trigger filter updates only on change event. - value (String) - Sets the filter text when it differs from the last `value` given to `tableFilter`, bound or set in code; any `value` but `undefined` counts (`null` releases it, only a string is applied). A rebuilt, hidden or re-shown filter with the same value keeps what the user typed. `external` changed in place counts at the next table refresh, not at the next page change detection. |
| `tableFilterLabel` | `string` | `'Filter:'` | The element represents a caption for a component. |
| `tableFilterPlaceholder` | `string` | `'type string...'` | Specifies a short hint that is visible in the search input. |
| `tableFilterValue` | `string \| null` | - | Value of table filter. Bind it two-way, `[(tableFilterValue)]`, to follow what the user types; setting it does not emit. |
| `tableFootProps` | `ITableSectionProps` | `{}` | Properties to `TableFoot` component. An option changed in place shows at the next table refresh, not at the next page change detection; pass a new object. |
| `tableHeadProps` | `ITableSectionProps` | `{}` | Properties to `CTableHead` component. An option changed in place shows at the next table refresh, not at the next page change detection; pass a new object. |
| `tableProps` | `ITable` | `{}` | Properties to `CTable` component. `stripedColumns` since 5.7.45; it counts cells, so stripes in group headers with `colspan` do not follow the columns. An option changed in place shows at the next table refresh, not at the next page change detection; pass a new object. |

### Events

| Name | Description |
| --- | --- |
| `activePageChange` | Event emitted when the table moves to another page: pagination, filters, the items per page pick (not with `itemsPerPageSelect.external`), the cleaner. Setting `activePage` does not emit, except that with `pagination` and rows the page stays in range: a page past the last one after an `activePage`, `items`, `columns`, `itemsPerPage`, `pagination` or filter binding goes to 1. A `columnFilterValue`, `tableFilterValue` or `tableFilter.value` binding that changes the filter to a non-empty one also resets the page to 1, unless a changed `activePage` is bound in the same pass. The reset emits after change detection. |
| `cleanerClick` | Event emitted on cleaner click. |
| `columnFilterValueChange` | Event emitted when the user filters a column or cleans the table (`{}`). Setting `columnFilterValue` does not emit. |
| `filteredItemsChange` | Event emitted on `filteredItems` change. |
| `itemsPerPageChange` | Event emitted on `itemsPerPage` change. With `itemsPerPageSelect.external`, emitted on the selector pick, which is not applied. |
| `rowChecked` | Event emitted when the user checks or unchecks a row checkbox, before `selectedItemsChange`: the item as passed in `items` and the state the user asks for. |
| `rowClick` | Event emitted on row click. |
| `selectAllClick` | Event emitted when the user clicks the select all checkbox in the header or the footer, before `selectedItemsChange`: `true` selects the filtered selectable rows on every page, `false` clears them. Not emitted while there are no such rows. |
| `selectedItemsChange` | Event emitted when the selection changes: the selected items, as the objects passed in `items` or `selectedItems`, in the order they were selected. The user selecting a row or all rows emits at once. A selected record without an `itemKey` value that is not in the current `items` (a reload, rows left out by a filter outside the table, an `itemKey` change, the first rows after an empty list) drops out and emits after change detection; a record the same `selectedItems` binding brings from outside `items` drops out without emitting. Setting `selectedItems` does not emit. |
| `sorterValueChange` | Event emitted when the user sorts or cleans the table. Setting `sorterValue` does not emit. |
| `tableFilterValueChange` | Event emitted when the user filters or cleans the table. Setting `tableFilterValue` does not emit. |

## Templates

Pass an ng-template with cTemplateId as c-smart-table content.

Available templates with [cTemplateId] names:
- `tableCustomHeader` (<div class="badge bg-info badge-sm">~4.4.5</div> goes to the header row with table filter/cleaner)
- `tableData` (goes to `td` HTML element for specified `columnName`)
- `tableDetails` (goes to a separate details row for every `tr`). The context carries `item` and `index`. Starting from <div class="badge bg-info badge-sm">~5.7.43</div>, `index` is the index in the filtered and sorted list, the same one `rowClick` emits.
- `tableSummaryRow` (<div class="badge bg-info badge-sm">~4.5.26</div> goes to the table footer)
- `columnFilter_*` <small>(see: [Custom Filters](https://coreui.io/angular/docs/components/smart-table/#custom-filters))</small>
- `columnLabel_*` <small>(<div class="badge bg-info badge-sm">~4.7.7</div> see: [Custom Headers](https://coreui.io/angular/docs/components/smart-table/#custom-headers))</small>

All templates are optional.

To use custom templates:
- `import { TemplateIdDirective } from '@coreui/angular-pro'` (or `SharedModule`)
- pass the template name as a string to the `[cTemplateId]` directive

The `tableData` template context provides these variables (read them with `let-…`):
- `column` (column definition object from [columns] array)
- `columnName` ('key' — derived from [columns] definition)
- `item` (current row of [items] data array)
- `tdContent` (default content for every column of the current row)

```html
<ng-template
  cTemplateId="tableData"
  let-column="column"
  let-columnName="columnName"
  let-item="item"
  let-tdContent="tdContent"
>
    ...
</ng-template>
```

With `columnName`, use `@switch` to custom-render specified columns. Put `tdContent` in the `@default` block.

SmartTableComponent has exportAs: `cSmartTable`. Use it as a template variable (#smartTable in the example).

- SharedModule — [cTemplateId]
- ButtonModule — [cButton]
- TableModule — [cTableActive], [cTableColor]
- UtilitiesModule — [cAlign]

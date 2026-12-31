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
| `activePage` | `number` | `1` | Active page. Two-way with `[(activePage)]` to follow the page the user moves to. |
| `ariaCleanerLabel` | `string` | `'Clear filters and sorting'` | Accessible name of the cleaner button. |
| `ariaColumnFilterLabel` | `(column: IColumn) => string` | `'Filter ' and the column label, or the key in words when the label is missing or empty` | Names the built-in column filter input: returns its accessible name from the column object. A `columnFilter_*` template is named by the page. |
| `ariaSelectAllLabel` | `string` | `'Select all rows'` | Accessible name of the select all checkbox, in the header and in the footer. |
| `ariaSelectRowLabel` | `string` | `'Select row'` | Accessible name of the row checkbox. |
| `cleaner` | `boolean` | `false` | Cleaner button above the table, next to the table filter (or in its place without `tableFilter`). Resets `tableFilterValue`, `columnFilterValue` and `sorterValue`. Disabled while no filter is set and `sorterValue` has no column. |
| `clickableRows` | `boolean` | `false` | Styles rows as clickable. |
| `columnFilter` | `boolean \| IColumnFilter` | - | Filter row between the table header and the items, for filtering by specific column. Customizable with an object of options: - external (Boolean) - Disables the built-in filtering. - lazy (Boolean) - `true` triggers filter updates on the change event only. `external` changed in place counts at the next table refresh, not at the next page change detection. |
| `columnFilterValue` | `IColumnFilterValue \| null` | - | Values of the column filters: an object with column names as keys and filter strings as values, e.g. `{ user: 'John', age: 12 }`. An empty value (`''`, `null`, `undefined`) does not filter its column. A column `filter` function is not called with it. Two-way with `[(columnFilterValue)]` to follow what the user types. Setting it does not emit. A filter function that reads page state runs again at the next table refresh, not at the next page change detection. |
| `columns` | `IColumn[]` | - | Table columns configuration. Without columns (`null`, `undefined`), the table shows the keys of the first item, omitting those that begin with an underscore (e.g. '_classes'). `items` that change the rows and have keys, set together with a missing value, or the next such ones, settle these columns. Later `items` keep them. An empty array shows no columns until `items` change the rows after it. Each array item is one column, either: String: the column name. Object: column configuration with the keys: - key (required)(String) - column name. - label (String) - visible label. Without it, generated from the column name: kebab-case and snake_case split into words, each capitalized. - _classes (String/Array/Object) - adds classes to the header cells of the column. `_colClass` adds them to its cells. - _style (Object) - adds styles to the column header, e.g. widths. - sorter (Boolean) - `false` disables sorting of the column. - filter (Boolean) - `false` removes the column filter. The table copies each column when the array is set, except the leaves of column groups. Such a leaf, or an object inside `_colProps` or `_colStyle`, changed in place shows at the next table refresh, not at the next page change detection. So does a `filter` or `sorter` function that reads page state. Other changes take a new array. The cells of a column, with their template state, are kept while a column with its key stays. A repeated key keeps them by occurrence. |
| `columnSorter` | `boolean \| ISorter` | `false` | Table sorting by column value. Correct for string (case-insensitive) or number values. Customizable with an object of options: - external (Boolean) - Disables the built-in sorting. - resettable (Boolean) - the third click on a sorter resets the sorting and restores the original order. On by default. `false` turns it off. `external` changed in place counts at the next table refresh, not at the next page change detection. |
| `footer` | `boolean` | `false` | Displays table footer, mirroring the header without the column filter. |
| `header` | `boolean` | `false` | Displays table header. |
| `itemKey` | `string` | - | Name of the own enumerable item field that identifies a record, e.g. `'id'`. With it, a selected record stays selected when `items` brings a new object for it (reload, server pages) or leaves it out. Without it, or for an item without such a field or with the value `null`, `undefined` or `''`, a record is the object itself. It drops out of the selection when it leaves `items`. Dev mode warns about a class getter, a method or an inherited value. The table copies all items when the array set in `items` adds, removes, moves or replaces an object compared to the last copy. It reads item values, this key included, from those copies. A value changed in place shows and counts from the next such array. A template binding sees only a new array, so change the bound array by passing a new one. |
| `items` | `IItem[]` | - | Array of objects, each one a table row. Classes for all cells of a row go in `_class`, for a single cell in `_cellClass`. Example item: { name: 'John', age: 12, _props: { color: 'success' }, _cellClass: { age: 'fw-bold' } } For column generation, see `columns`. A row is kept while its object stays in the array and the row stays on the page. Select all, sorting and changes to other rows do not recreate it. A new object for the same record gives a new row, unless it has the same value in its own `itemKey` field. Coming back from another page or from a filter that hid the row gives a new row too. An object listed twice keeps only its first row. Pass changes as a new array, or set the changed array again in code. A change made in place to the bound array counts from the next one. The table copies the own enumerable fields of each item, so values from class getters or the prototype reach neither the cells, the filters and sorting, nor `itemKey`. Nested objects changed in place (`_props`, `_class`, `_cellClass`, `_cellProps`, `_cellStyle`) and rows pushed into the list `items` returns show at the next table refresh, not at the next page change detection. Pass a new array. |
| `itemsPerPage` | `number` | `10` | Items per page with `pagination`. A value that is not a positive integer (`null`, `undefined`, `NaN`, `0`, a fraction) uses 10. |
| `itemsPerPageLabel` | `string` | `'Items per page:'` | Label for items per page selector. |
| `itemsPerPageOptions` | `number[]` | `[5, 10, 20, 50]` | Items per page selector options. |
| `itemsPerPageSelect` | `boolean \| ItemsPerPageSelect` | `undefined` | Select below the table that sets the items per page. Customizable with an object of optional values: - external (Boolean) - disables automatic 'itemsPerPage' change: the pick is only emitted by `itemsPerPageChange`. To apply it, bind it back to `itemsPerPage` right away and set a two-way bound `[(activePage)]` to 1, then load data. A value not bound back is refused, and the selector keeps showing the bound `itemsPerPage`. |
| `loading` | `boolean` | - | Loading state: spinner and reduced opacity. |
| `noItemsLabel` | `string \| TemplateRef<any>` | `'No items found'` | Label shown when there are no items. |
| `pagination` | `boolean` | `false` | Default pagination below the table. The number of pages is computed from the filtered items and 'itemsPerPage'. It cannot be changed. If this restriction is an obstacle, use an external CPagination instead. Without pagination, all items are rendered. |
| `selectable` | `boolean` | - | Adds checkboxes to make rows selectable. |
| `selectAll` | `boolean` | `true` | Enables the select all checkbox in the table header and footer. It selects the filtered selectable rows on every page, or clears them when they are all selected. Rows hidden by filters, rows with `_selectable: false` and selected records outside `items` keep their state. Without filtered selectable rows, the checkbox is `aria-disabled` and does nothing. |
| `selectedItems` | `IItem[] \| null` | - | Selected items. Two-way with `[(selectedItems)]` to follow and set the selection. Setting it does not emit `selectedItemsChange`. An item may be an object from `items`, a copy the table emitted, or any object that owns the same `itemKey` value as a row, e.g. `{ id: 2 }`. A class getter does not count. An item that is not in `items` drops out of the selection unless it owns an `itemKey` value. While `items` is empty it stays, and drops out with `selectedItemsChange` when the first rows come. `null` or `undefined` after an array clears the selection. `selectedItems()` returns the bound value. The current selection comes with `selectedItemsChange`. |
| `sorterValue` | `ISorterValue` | - | Sorter state: column name and direction, 'asc', 'desc' or `0` after a reset. |
| `tableBodyProps` | `ITableSectionProps` | `{}` | Props of the `TableBody` component. An option changed in place shows at the next table refresh, not at the next page change detection. Pass a new object. |
| `tableFilter` | `boolean \| ITableFilter` | - | Table filter above the table. Matches the text in any data column. Customizable with an object of options: - placeholder (String) - Custom table filter placeholder. - label (String) - Custom table filter label. - external (Boolean) - Disables the built-in filtering. - lazy (Boolean) - `true` triggers filter updates on the change event only. - value (String) - Sets the filter text when it differs from the last `value` given to `tableFilter`, bound or set in code. Any `value` but `undefined` counts (`null` releases it, only a string is applied). A rebuilt, hidden or re-shown filter with the same value keeps what the user typed. `external` changed in place counts at the next table refresh, not at the next page change detection. |
| `tableFilterLabel` | `string` | `'Filter:'` | Label of the table filter. |
| `tableFilterPlaceholder` | `string` | `'type string...'` | Placeholder of the search input. |
| `tableFilterValue` | `string \| null` | - | Value of table filter. Two-way with `[(tableFilterValue)]` to follow what the user types. Setting it does not emit. |
| `tableFootProps` | `ITableSectionProps` | `{}` | Props of the `TableFoot` component. An option changed in place shows at the next table refresh, not at the next page change detection. Pass a new object. |
| `tableHeadProps` | `ITableSectionProps` | `{}` | Props of the `CTableHead` component. An option changed in place shows at the next table refresh, not at the next page change detection. Pass a new object. |
| `tableProps` | `ITable` | `{}` | Props of the `CTable` component. `stripedColumns` (since 5.7.45) counts cells, so stripes in group headers with `colspan` do not follow the columns. An option changed in place shows at the next table refresh, not at the next page change detection. Pass a new object. |

### Events

| Name | Description |
| --- | --- |
| `activePageChange` | Emits when the table moves to another page: pagination, filters, the items per page pick (not with `itemsPerPageSelect.external`), the cleaner. Setting `activePage` does not emit, except that with `pagination` and rows the page stays in range: a page past the last one goes to 1 after an `activePage`, `items`, `columns`, `itemsPerPage`, `pagination` or filter binding. A `columnFilterValue`, `tableFilterValue` or `tableFilter.value` binding that changes the filter to a non-empty one also resets the page to 1, unless a changed `activePage` is bound in the same pass. The reset emits after change detection. |
| `cleanerClick` | Emits on cleaner click. |
| `columnFilterValueChange` | Emits when the user filters a column or cleans the table (`{}`). Setting `columnFilterValue` does not emit. |
| `filteredItemsChange` | Emits on `filteredItems` change. |
| `itemsPerPageChange` | Emits the items per page the user picks in the selector. With `itemsPerPageSelect.external`, the pick is not applied. |
| `rowChecked` | Emits when the user checks or unchecks a row checkbox, before `selectedItemsChange`, with the item as passed in `items` and the requested state. |
| `rowClick` | Emits on row click. |
| `selectAllClick` | Emits when the user clicks the select all checkbox in the header or the footer, before `selectedItemsChange`. `true` selects the filtered selectable rows on every page, `false` clears them. Not emitted while there are no such rows. |
| `selectedItemsChange` | Emits the selected items when the selection changes: the objects passed in `items` or `selectedItems`, in the order they were selected. The user selecting a row or all rows emits at once. A selected record without an `itemKey` value that is not in the current `items` (a reload, rows left out by a filter outside the table, an `itemKey` change, the first rows after an empty list) drops out and emits after change detection. A record the same `selectedItems` binding brings from outside `items` drops out without emitting. Setting `selectedItems` does not emit. |
| `sorterValueChange` | Emits when the user sorts or cleans the table. Setting `sorterValue` does not emit. |
| `tableFilterValueChange` | Emits when the user filters or cleans the table. Setting `tableFilterValue` does not emit. |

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

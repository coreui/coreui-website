# React Smart Table Component (DataTable) Styling

> Learn how to customize the React Smart Table component with the CSS classes of its stylesheet.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## CSS classes

_Added in 6.0.0._

The parts of the Smart Table import `smart-table.css` and lay themselves out with its classes. Target a class to change that part.

| Class | Element | What it sets |
| --- | --- | --- |
| `.smart-table-toolbar` | the row with the global filter and the cleaner | the block margins |
| `.smart-table-filter` | the global filter | the margin below it |
| `.smart-table-content` | the element around the table | `position: relative`, so the loading cover sits over the table |
| `.smart-table-items-per-page` | the column with the items-per-page select | keeps it at the inline end when the footer wraps |
| `.smart-table-sort-icon` | the sort icon in a header cell | floats it to the inline end of the cell |
| `.smart-table-sort-icon-neutral` | the sort icon of a column that is not sorted | dims it |
| `.smart-table-details-spacer` | the cell of the row above the details | no padding and no bottom border |
| `.smart-table-details` | the cell that holds the details | no padding and no borders |

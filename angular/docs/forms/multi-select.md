# Angular Multi Select Component

> Customize the native select with a powerful CoreUI Multi-Select component that changes initial element appearance and brings some new functionalities.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=angular&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Examples

## Modes

### Allow create options

The `allowCreateOptions` property allows users to create new options in addition to selecting pre-existing ones from a
list.

When this property is set to true, the user can type in a new option in the search input field of the multiselect
component. If the option does not exist in the list, it will be created and added to the list of available options.
This can be useful when the list of available options is not comprehensive or when the user needs to add and select an
option that is not already available.

> It's worth noting that this feature may not always be relevant, depending on the specific use case of the multiselect component. In some cases, it may be preferable to restrict the user to selecting only pre-existing options, while in other cases, allowing for the creation of new options may be essential. It's important to consider the specific requirements of your application when deciding whether to enable this feature.

### Clear search on select

The `clearSearchOnSelect` property is a Boolean attribute that can be used with the MultiSelect component in the CoreUI Angular library.

When `clearSearchOnSelect` is set to `true`, the search input field in the MultiSelect component will be cleared as soon as the user selects an option from the dropdown list. This means that the search query will be reset and the user will be able to start a new search immediately.

By default, `clearSearchOnSelect` is set to `false`, which means that the search input field will retain the user's search query even after an option has been selected. This can be useful in situations where the user needs to select multiple options from the dropdown list that match the same search query.

To use the `clearSearchOnSelect` property with the MultiSelect component in the CoreUI Angular library, you simply need to set it to `true` or `false` as appropriate in your code.

In the following example, the `clearSearchOnSelect` property is set to `true`. The search input field will be cleared as soon as the user selects an option from the dropdown list.

## Selection types

### Counter

### Tags

### Text

## Select all

_Added in 5.7.29._

With `multiple` enabled, a **select all** button is rendered in the dropdown header (turn it off with the `selectAll` property). The button works as a toggle: it selects every option and its label switches to `deselectAllLabel`, then deselects everything on the next click.

With the default `selectAllStyle="checkbox"` the button shows a tri-state indicator that mirrors the overall selection — `none` when nothing is selected, `all` when everything is, and `indeterminate` in between. Set `selectAllStyle="text"` for a plain text toggle instead.

### Acting on filtered options

By default (`selectAllMode="all"`) the button acts on the full list, ignoring the current search. Set `selectAllMode="filtered"` to scope it to the options matched by the search filter. The label and the checkbox then answer "are all *filtered* options selected?". With no active search every option matches, so this behaves exactly like `"all"`.

To avoid a misleading "Select all" while a search is active, the label switches to `selectFilteredLabel` / `deselectFilteredLabel` (default `Select filtered` / `Deselect filtered`) whenever the search actually narrows the list — and falls back to `selectAllLabel` / `deselectAllLabel` when nothing is hidden.

Type into the search box below, then use select all — only the matching options are selected.

Because the scope follows the search, a side effect is worth knowing: select all while a search is active (so the checkbox reads `all`), then clear the search — the checkbox drops to `indeterminate`, since the options that were hidden are back in the list and not selected.

### Hiding select all when search has no results

_Added in 5.7.32._

When `search` is enabled and the user types a query that matches no options, there is nothing left to select — so leaving the select all button visible above the empty "No results found" message is misleading. By default the component hides the whole dropdown header in that case, and brings it back as soon as the search matches at least one option again.

Type a query that matches nothing (for example `xyz`) into the example below — the select all button disappears together with the options, then returns when you clear or change the search.

Set `[hideSelectAllOnSearchNoResults]="false"` to keep the header (and the select all button) visible even when the search returns no results.

This option only affects the built-in select all button. A [custom dropdown header](#custom-dropdown-header) is always rendered, since it may contain controls unrelated to the options list.

## Selection limit

_Added in 5.7.29._

Use the `selectionLimit` property to limit how many options can be selected. Selecting further options is blocked once the limit is reached, while deselecting always works. The select all button stays enabled and selects options up to the limit, then reads as fully selected and toggles to deselect all. The `selectionLimitReached` output fires whenever a user tries to select more options than allowed — use it to show feedback.

## Selectable groups

_Added in 5.7.32._

Enable `optionsGroupsSelectable` to turn each options group label into its own tri-state checkbox that toggles the whole group. Because the indicator is rendered with CSS, it supports a third, `indeterminate` state — shown when only some of a group's options are selected — without any real `<input>` element. Each section's indicator follows its own `*Style` property (`optionsStyle`, `optionsGroupsStyle`, `selectAllStyle`, all defaulting to `'checkbox'`). Selectable groups and the select all button require `multiple`, and a group label is a toggle only with `optionsGroupsStyle="checkbox"` — with `'text'` it stays a plain label.

Disabled options are skipped, and a disabled group label is inert. The toggle covers the enabled options of the group that match the current search, the indicator counts the same options, and the toggle respects `selectionLimit`.

Groups are selectable only when they are written as `c-multi-select-optgroup` content — the `options` input renders a flat list.

A selectable group label is a tab stop with `role="checkbox"` and `aria-checked` set to `false`, `mixed` or `true`. <kbd>Space</kbd> and <kbd>Enter</kbd> toggle the group, <kbd>↓</kbd> and <kbd>Home</kbd> move to its first option, <kbd>↑</kbd> and <kbd>End</kbd> to its last.

Put your own markup inside `c-multi-select-optgroup-label` instead of using the `label` input to render a custom group label — it keeps the checkbox styling and the toggle behaviour.

## Custom dropdown header

_Added in 5.7.32._

Pass an `ng-template` with `cTemplateId="multiSelectHeaderTemplate"` to fully customize the dropdown header — the area above the options list — including rendering several action buttons. It replaces the built-in select all button and renders independently of `selectAll`.

The template context carries a `state` object (`selected`, `total`, `filtered`, `filteredSelected`) and an `actions` object (`selectAll`, `deselectAll`, `selectFiltered`, `deselectFiltered`) with the component's selection methods, so you can wire your own controls. It re-renders on every selection change and search filter, so labels and `disabled` states stay up to date.

Keys pressed in a header control no longer reach the options. <kbd>Escape</kbd> closes the list, <kbd>Enter</kbd> in an `input` does not submit a form, and on a control that is not a field the dropdown still prevents the default action of the arrows, <kbd>Home</kbd>, <kbd>End</kbd>, the page keys and <kbd>Space</kbd>. A clicked field that takes typing or a `select` keeps the focus; any other clicked control, also a radio button checked with an arrow key, hands it back to the search field, without search to the control. A control can close the list by setting `visible` to `false`; the focus returns to the search field or the control. Do not disable or remove the focused field: the list closes or loses the focus. <span class="badge bg-info badge-sm">~5.7.45</span> Earlier versions passed the keys to the options, took the focus from every clicked control and reopened a list closed from the header.

## Single selection

Set the `multiple` boolean property to `false` and allow select only one element.

## Coordinated selection

The selection of Angular select components can be coordinated by dynamically updating city options based on the selected country. To ensure synchronized selections, use the `resetSelectionOnOptionsChange` prop on the city select component to reset the selected city whenever the country changes.

## Validation

Set `valid` to show the validation state. With `search` on, the default, `[valid]="false"` also sets `aria-invalid="true"` on the search input, and `aria-describedby` on `c-multi-select`, as a static attribute or bound with `[aria-describedby]`, is copied to it; `[attr.aria-describedby]` stays on the host. Without `search` no field takes `aria-invalid`; a static or `[attr.aria-describedby]` on `c-multi-select` still ties the feedback to it.

## Disabled

Add the `disabled` boolean property to give it a grayed out appearance, remove pointer events, and prevent focusing.

## Sizing

You may also choose from small and large multi selects to match our similarly sized text inputs.

## External search

Use `(searchValueChange)` to handle external search.

## Custom search

Pass `SearchFn` callback to the `search` prop for search customization.

## Virtual scroller

Display large selection lists in a performant way by only rendering the options in view.

**Virtual scroller with ng-template and external search.**

You can pass an ng-template with `cTemplateId="multiSelectOptionTemplate"` as a c-multi-select content.

To use `multiSelectOptionTemplate` template you have to:
- `import {SharedModule} from '@coreui/angular'`;
- pass it as a string to `[cTemplateId]` directive

Keyboard navigation reads `disabled` from `options`. Set it there and bind it in the template (`[disabled]="option.disabled"`), as below.

## Bound state

- <span class="badge bg-info badge-sm">~5.7.45</span> `valueChange`, `searchValueChange`, `visibleChange` and an option's `selectedChange` report every change. A user change is reported at once. A change made by your code is reported once, after the render and after `afterNextRender` callbacks. This covers inputs, setters, `visible.set()`, `multiple`, `resetSelectionOnOptionsChange`, disabling and form writes. Several writes in one turn give one event. A state that ends where it started gives none. The start selection is reported; an empty start is not.
- <span class="badge bg-info badge-sm">~5.7.45</span> Earlier versions delayed `valueChange` and `visibleChange` by 100 ms and reported an empty start as `[]`. `searchValueChange` from code and `selectedChange` came at once.
- <span class="badge bg-info badge-sm">~5.7.45</span> An option stays silent until it is rendered. The start selection comes through `valueChange`. With `ngModel`, options report the start value too.
- <span class="badge bg-info badge-sm">~5.7.45</span> `searchValue` treats `null` and `undefined` as empty text. `options` ignores them. Bind `[]` to remove the bound options. Options created by the user stay until `removeAllUserOptions()`.
- <span class="badge bg-info badge-sm">~5.7.45</span> Changing `multiple` keeps the selection. Turning it off keeps the first value. A changed value goes to the form control and marks it dirty.
- Under zone.js with `fixture.detectChanges()`, call it once more to render what a handler writes. `fixture.autoDetectChanges()` needs nothing extra.

## Dropdown visibility

Bind `[(visible)]` to open and close the list from code. `visibleChange` reports every change. User actions are reported at once: a click, a key, <kbd>Escape</kbd>, a click outside, a selection in single mode, <kbd>Tab</kbd> out of the control, or focus leaving it (without `virtualScroller`). Changes made by your code are reported after the render: the `visible` input, `visible.set()` and disabling. <span class="badge bg-info badge-sm">~5.7.45</span> Disabling closes the list. While disabled, a bound `true` keeps it closed and emits `visibleChange(false)`.

To refuse an opening, bind `[visible]` one way and call `visible.set(false)` in the `(visibleChange)` handler. Writing `false` back to the bound value does not work, because the binding did not change. With `[(visible)]` the list opens again on the next change detection.

## Forms

CoreUI MultiSelect component works with native html form method as is.

Angular handles user input through reactive and template-driven forms.
CoreUI MultiSelect supports both approaches.

If no `value` prop is included for `c-multi-select-option`, the value defaults to the text contained inside the
element.

<span class="badge bg-info badge-sm">~5.7.45</span> With a form control (`ngModel`, `formControl`, `formControlName`, `formField`), the form sets the selection. Use the form model and `setValue`, `patchValue` or `reset`. The `value` input, an option's `selected` input and `resetSelectionOnOptionsChange` are ignored then. In development mode, setting one of them logs a warning in the console. A form write keeps the control pristine and is reported through `valueChange` after the render. A value without a matching option stays in the form.

### Reactive

### Template-driven

## Accessibility

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| <kbd>Enter</kbd> | Opens the list. Selects or deselects an option or a selectable group. With `allowCreateOptions`, creates an option from the search text. |
| <kbd>Space</kbd> | Opens the list on a control without search. Selects or deselects an option or a selectable group. |
| <kbd>Arrow&nbsp;Down</kbd> | Opens the list or focuses the active option. At the end of the search text, also focuses the first option; with <kbd>Alt</kbd>, only opens. In the list, focuses the next option. |
| <kbd>Arrow&nbsp;Up</kbd> | On a control button, opens the list or focuses the active option. On select all or a control without search, focuses the active option of the open list. In the list, focuses the previous option. |
| <kbd>Home</kbd> / <kbd>End</kbd> | Focuses the first or last option. With `virtualScroller`, the first or last rendered one. |
| <kbd>Page&nbsp;Up</kbd> / <kbd>Page&nbsp;Down</kbd> | Moves focus up to ten options up or down. |
| Letters | In the search field, filters and opens the list. In the list, focuses the next matching option (not with `virtualScroller`). |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move focus through the control and the open list. From an option, <kbd>Tab</kbd> moves to the next selectable group label, or leaves the control and closes the list. |
| <kbd>Backspace</kbd> / <kbd>Delete</kbd> | In an empty search field, deselects the last option. |
| <kbd>Escape</kbd> | Closes the list, clears the search text and focuses the control. |

The options are one Tab stop: the arrow keys move between them. Select all, header controls and selectable group labels are Tab stops of their own. Header controls keep their keys, see [Custom dropdown header](#custom-dropdown-header). <span class="badge bg-info badge-sm">~5.7.45</span> Earlier versions kept <kbd>Tab</kbd> inside the open list. Disabled options and options hidden by the search are skipped. On a selectable group label, arrows, <kbd>Home</kbd> and <kbd>End</kbd> move within the group, see [Selectable groups](#selectable-groups). <kbd>Escape</kbd> is handled before template content and ignores `defaultPrevented`. While the list is open, it calls `preventDefault()`, so a surrounding modal or offcanvas stays open. A held key can still close them after the list closes.

## Customizing

### CSS variables
Angular multi selects use local CSS variables on `.form-multi-select` for enhanced real-time customization. Values for
the CSS variables are set via Sass, so Sass customization is still supported, too.

```scss
--#{$prefix}form-multi-select-zindex: #{$form-multi-select-zindex};
--#{$prefix}form-multi-select-font-family: #{$form-multi-select-font-family};
--#{$prefix}form-multi-select-font-size: #{$form-multi-select-font-size};
--#{$prefix}form-multi-select-font-weight: #{$form-multi-select-font-weight};
--#{$prefix}form-multi-select-line-height: #{$form-multi-select-line-height};
--#{$prefix}form-multi-select-color: #{$form-multi-select-color};
--#{$prefix}form-multi-select-bg: #{$form-multi-select-bg};
--#{$prefix}form-multi-select-box-shadow: #{$form-multi-select-box-shadow};
--#{$prefix}form-multi-select-border-width: #{$form-multi-select-border-width};
--#{$prefix}form-multi-select-border-color: #{$form-multi-select-border-color};
--#{$prefix}form-multi-select-border-radius: #{$form-multi-select-border-radius};
--#{$prefix}form-multi-select-disabled-color: #{$form-multi-select-disabled-color};
--#{$prefix}form-multi-select-disabled-bg: #{$form-multi-select-disabled-bg};
--#{$prefix}form-multi-select-disabled-border-color: #{$form-multi-select-disabled-border-color};
--#{$prefix}form-multi-select-focus-color: #{$form-multi-select-focus-color};
--#{$prefix}form-multi-select-focus-bg: #{$form-multi-select-focus-bg};
--#{$prefix}form-multi-select-focus-border-color: #{$form-multi-select-focus-border-color};
--#{$prefix}form-multi-select-focus-box-shadow: #{$form-multi-select-focus-box-shadow};
--#{$prefix}form-multi-select-placeholder-color: #{$form-multi-select-placeholder-color};
--#{$prefix}form-multi-select-selection-padding-y: #{$form-multi-select-selection-padding-y};
--#{$prefix}form-multi-select-selection-padding-x: #{$form-multi-select-selection-padding-x};
--#{$prefix}form-multi-select-cleaner-width: #{$form-multi-select-cleaner-width};
--#{$prefix}form-multi-select-cleaner-height: #{$form-multi-select-cleaner-height};
--#{$prefix}form-multi-select-cleaner-padding-y: #{$form-multi-select-cleaner-padding-y};
--#{$prefix}form-multi-select-cleaner-padding-x: #{$form-multi-select-cleaner-padding-x};
--#{$prefix}form-multi-select-cleaner-icon: #{escape-svg($form-multi-select-cleaner-icon)};
--#{$prefix}form-multi-select-cleaner-icon-color: #{$form-multi-select-cleaner-icon-color};
--#{$prefix}form-multi-select-cleaner-icon-hover-color: #{$form-multi-select-cleaner-icon-hover-color};
--#{$prefix}form-multi-select-cleaner-icon-size: #{$form-multi-select-cleaner-icon-size};
--#{$prefix}form-multi-select-indicator-width: #{$form-multi-select-indicator-width};
--#{$prefix}form-multi-select-indicator-height: #{$form-multi-select-indicator-height};
--#{$prefix}form-multi-select-indicator-padding-y: #{$form-multi-select-indicator-padding-y};
--#{$prefix}form-multi-select-indicator-padding-x: #{$form-multi-select-indicator-padding-x};
--#{$prefix}form-multi-select-indicator-icon: #{escape-svg($form-multi-select-indicator-icon)};
--#{$prefix}form-multi-select-indicator-icon-color: #{$form-multi-select-indicator-icon-color};
--#{$prefix}form-multi-select-indicator-icon-hover-color: #{$form-multi-select-indicator-icon-hover-color};
--#{$prefix}form-multi-select-indicator-icon-size: #{$form-multi-select-indicator-icon-size};
--#{$prefix}form-multi-select-select-all-padding-y: #{$form-multi-select-select-all-padding-y};
--#{$prefix}form-multi-select-select-all-padding-x: #{$form-multi-select-select-all-padding-x};
--#{$prefix}form-multi-select-select-all-color: #{$form-multi-select-select-all-color};
--#{$prefix}form-multi-select-select-all-bg: #{$form-multi-select-select-all-bg};
--#{$prefix}form-multi-select-select-all-border-width: #{$form-multi-select-select-all-border-width};
--#{$prefix}form-multi-select-select-all-border-color: #{$form-multi-select-select-all-border-color};
--#{$prefix}form-multi-select-select-all-hover-color: #{$form-multi-select-select-all-hover-color};
--#{$prefix}form-multi-select-select-all-hover-bg: #{$form-multi-select-select-all-hover-bg};
--#{$prefix}form-multi-select-dropdown-min-width: #{$form-multi-select-dropdown-min-width};
--#{$prefix}form-multi-select-dropdown-bg: #{$form-multi-select-dropdown-bg};
--#{$prefix}form-multi-select-dropdown-border-width: #{$form-multi-select-dropdown-border-width};
--#{$prefix}form-multi-select-dropdown-border-color: #{$form-multi-select-dropdown-border-color};
--#{$prefix}form-multi-select-dropdown-border-radius: #{$form-multi-select-dropdown-border-radius};
--#{$prefix}form-multi-select-dropdown-box-shadow: #{$form-multi-select-dropdown-box-shadow};
--#{$prefix}form-multi-select-options-padding-y: #{$form-multi-select-options-padding-y};
--#{$prefix}form-multi-select-options-padding-x: #{$form-multi-select-options-padding-x};
--#{$prefix}form-multi-select-options-font-size: #{$form-multi-select-options-font-size};
--#{$prefix}form-multi-select-options-font-weight: #{$form-multi-select-options-font-weight};
--#{$prefix}form-multi-select-options-color: #{$form-multi-select-options-color};
--#{$prefix}form-multi-select-optgroup-label-padding-y: #{$form-multi-select-optgroup-label-padding-y};
--#{$prefix}form-multi-select-optgroup-label-padding-x: #{$form-multi-select-optgroup-label-padding-x};
--#{$prefix}form-multi-select-optgroup-label-font-size: #{$form-multi-select-optgroup-label-font-size};
--#{$prefix}form-multi-select-optgroup-label-font-weight: #{$form-multi-select-optgroup-label-font-weight};
--#{$prefix}form-multi-select-optgroup-label-color: #{$form-multi-select-optgroup-label-color};
--#{$prefix}form-multi-select-optgroup-label-text-transform: #{$form-multi-select-optgroup-label-text-transform};
--#{$prefix}form-multi-select-option-padding-y: #{$form-multi-select-option-padding-y};
--#{$prefix}form-multi-select-option-padding-x: #{$form-multi-select-option-padding-x};
--#{$prefix}form-multi-select-option-margin-y: #{$form-multi-select-option-margin-y};
--#{$prefix}form-multi-select-option-margin-x: #{$form-multi-select-option-margin-x};
--#{$prefix}form-multi-select-option-border-width: #{$form-multi-select-option-border-width};
--#{$prefix}form-multi-select-option-border-color: #{$form-multi-select-option-border-color};
--#{$prefix}form-multi-select-option-border-radius: #{$form-multi-select-option-border-radius};
--#{$prefix}form-multi-select-option-box-shadow: #{$form-multi-select-option-box-shadow};
--#{$prefix}form-multi-select-option-hover-color: #{$form-multi-select-option-hover-color};
--#{$prefix}form-multi-select-option-hover-bg: #{$form-multi-select-option-hover-bg};
--#{$prefix}form-multi-select-option-focus-box-shadow: #{$form-multi-select-option-focus-box-shadow};
--#{$prefix}form-multi-select-option-disabled-color: #{$form-multi-select-option-disabled-color};
--#{$prefix}form-multi-select-option-indicator-width: #{$form-multi-select-option-indicator-width};
--#{$prefix}form-multi-select-option-indicator-bg: #{$form-multi-select-option-indicator-bg};
--#{$prefix}form-multi-select-option-indicator-border: #{$form-multi-select-option-indicator-border};
--#{$prefix}form-multi-select-option-indicator-border-radius: #{$form-multi-select-option-indicator-border-radius};
--#{$prefix}form-multi-select-option-selected-bg: #{$form-multi-select-option-selected-bg};
--#{$prefix}form-multi-select-option-selected-indicator-bg: #{$form-multi-select-option-selected-indicator-bg};
--#{$prefix}form-multi-select-option-selected-indicator-bg-image: #{escape-svg($form-multi-select-option-selected-indicator-bg-image)};
--#{$prefix}form-multi-select-option-selected-indicator-border-color: #{$form-multi-select-option-selected-indicator-border-color};
--#{$prefix}form-multi-select-tag-padding-y: #{$form-multi-select-tag-padding-y};
--#{$prefix}form-multi-select-tag-padding-x: #{$form-multi-select-tag-padding-x};
--#{$prefix}form-multi-select-tag-bg: #{$form-multi-select-tag-bg};
--#{$prefix}form-multi-select-tag-border-width: #{$form-multi-select-tag-border-width};
--#{$prefix}form-multi-select-tag-border-color: #{$form-multi-select-tag-border-color};
--#{$prefix}form-multi-select-tag-border-radius: #{$form-multi-select-tag-border-radius};
--#{$prefix}form-multi-select-tag-delete-width: #{$form-multi-select-tag-delete-width};
--#{$prefix}form-multi-select-tag-delete-height: #{$form-multi-select-tag-delete-height};
--#{$prefix}form-multi-select-tag-delete-icon: #{escape-svg($form-multi-select-tag-delete-icon)};
--#{$prefix}form-multi-select-tag-delete-icon-color: #{$form-multi-select-tag-delete-icon-color};
--#{$prefix}form-multi-select-tag-delete-icon-hover-color: #{$form-multi-select-tag-delete-icon-hover-color};
--#{$prefix}form-multi-select-tag-delete-icon-size: #{$form-multi-select-tag-delete-icon-size};
--#{$prefix}form-multi-select-selection-tags-gap: #{$form-multi-select-selection-tags-gap};
--#{$prefix}form-multi-select-selection-tags-padding-y: #{$form-multi-select-selection-tags-padding-y};
--#{$prefix}form-multi-select-selection-tags-padding-x: #{$form-multi-select-selection-tags-padding-x};
```

#### How to use CSS variables

```ts
const vars = {
'--my-css-var': 10,
'--my-another-css-var': "red"
}
```

```html
&lt;div [ngStyle]="vars"&gt;&lt;/div&gt;
```

### SASS variables

```scss
$form-multi-select-zindex:                    1000;
$form-multi-select-font-family:               $input-font-family;
$form-multi-select-font-size:                 $input-font-size;
$form-multi-select-font-weight:               $input-font-weight;
$form-multi-select-line-height:               $input-line-height;
$form-multi-select-color:                     $input-color;
$form-multi-select-bg:                        $input-bg;
$form-multi-select-box-shadow:                $box-shadow-inset;

$form-multi-select-border-width:              $input-border-width;
$form-multi-select-border-color:              $input-border-color;
$form-multi-select-border-radius:             $input-border-radius;
$form-multi-select-border-radius-sm:          $input-border-radius-sm;
$form-multi-select-border-radius-lg:          $input-border-radius-lg;

$form-multi-select-disabled-color:            $input-disabled-color;
$form-multi-select-disabled-bg:               $input-disabled-bg;
$form-multi-select-disabled-border-color:     $input-disabled-border-color;

$form-multi-select-focus-color:               $input-focus-color;
$form-multi-select-focus-bg:                  $input-focus-bg;
$form-multi-select-focus-border-color:        $input-focus-border-color;
$form-multi-select-focus-box-shadow:          $input-btn-focus-box-shadow;

$form-multi-select-invalid-border-color:      var(--#{$prefix}form-invalid-border-color);
$form-multi-select-valid-border-color:        var(--#{$prefix}form-valid-border-color);

$form-multi-select-placeholder-color:         var(--#{$prefix}secondary-color);

$form-multi-select-selection-padding-y:       $input-padding-y;
$form-multi-select-selection-padding-x:       $input-padding-x;
$form-multi-select-selection-tags-gap:        .25rem;
$form-multi-select-selection-tags-padding-y:  .25rem;
$form-multi-select-selection-tags-padding-x:  .25rem;

$form-multi-select-tag-bg:                    var(--#{$prefix}secondary-bg);
$form-multi-select-tag-border-width:          var(--#{$prefix}border-width);
$form-multi-select-tag-border-color:          var(--#{$prefix}border-color);
$form-multi-select-tag-border-radius:         .25rem;
$form-multi-select-tag-border-radius-sm:      .125rem;
$form-multi-select-tag-border-radius-lg:      .375rem;
$form-multi-select-tag-padding-y:             .0625rem;
$form-multi-select-tag-padding-x:             .5rem;

$form-multi-select-tag-delete-width:             .75rem;
$form-multi-select-tag-delete-height:            .75rem;
$form-multi-select-tag-delete-icon:              url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='#000'><path d='M.293.293a1 1 0 011.414 0L8 6.586 14.293.293a1 1 0 111.414 1.414L9.414 8l6.293 6.293a1 1 0 01-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 01-1.414-1.414L6.586 8 .293 1.707a1 1 0 010-1.414z'/></svg>");
$form-multi-select-tag-delete-icon-color:        var(--#{$prefix}secondary-color);
$form-multi-select-tag-delete-icon-hover-color:  var(--#{$prefix}body-color);
$form-multi-select-tag-delete-icon-size:         .5rem;

$form-multi-select-cleaner-width:             1.5rem;
$form-multi-select-cleaner-height:            1.5rem;
$form-multi-select-cleaner-padding-x:         0;
$form-multi-select-cleaner-padding-y:         0;
$form-multi-select-cleaner-icon:              url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='#000'><path d='M.293.293a1 1 0 011.414 0L8 6.586 14.293.293a1 1 0 111.414 1.414L9.414 8l6.293 6.293a1 1 0 01-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 01-1.414-1.414L6.586 8 .293 1.707a1 1 0 010-1.414z'/></svg>");
$form-multi-select-cleaner-icon-color:        var(--#{$prefix}tertiary-color);
$form-multi-select-cleaner-icon-hover-color:  var(--#{$prefix}body-color);
$form-multi-select-cleaner-icon-size:         .625rem;

$form-multi-select-indicator-width:             1.5rem;
$form-multi-select-indicator-height:            1.5rem;
$form-multi-select-indicator-padding-x:         0;
$form-multi-select-indicator-padding-y:         0;
$form-multi-select-indicator-icon:              url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' fill='#000'><path d='M256.045 416.136.717 160.807l29.579-29.579 225.749 225.748 225.749-225.748 29.579 29.579-255.328 255.329z'/></svg>");
$form-multi-select-indicator-icon-color:        var(--#{$prefix}tertiary-color);
$form-multi-select-indicator-icon-hover-color:  var(--#{$prefix}body-color);
$form-multi-select-indicator-icon-size:         .75rem;

$form-multi-select-dropdown-min-width:        100%;
$form-multi-select-dropdown-bg:               var(--#{$prefix}body-bg);
$form-multi-select-dropdown-border-color:     var(--#{$prefix}border-color);
$form-multi-select-dropdown-border-width:     var(--#{$prefix}border-width);
$form-multi-select-dropdown-border-radius:    var(--#{$prefix}border-radius);
$form-multi-select-dropdown-box-shadow:       var(--#{$prefix}box-shadow);

$form-multi-select-select-all-padding-y:      .5rem;
$form-multi-select-select-all-padding-x:      .75rem;
$form-multi-select-select-all-color:          var(--#{$prefix}body-secondary-color);
$form-multi-select-select-all-bg:             transparent;
$form-multi-select-select-all-hover-color:    var(--#{$prefix}body-color);
$form-multi-select-select-all-hover-bg:       transparent;
$form-multi-select-select-all-border-width:   $input-border-width;
$form-multi-select-select-all-border-color:   $input-border-color;

$form-multi-select-options-padding-y:         .5rem;
$form-multi-select-options-padding-x:         .75rem;
$form-multi-select-options-font-size:         $font-size-base;
$form-multi-select-options-font-weight:       $font-weight-normal;
$form-multi-select-options-color:             var(--#{$prefix}body-color);

$form-multi-select-optgroup-label-padding-y:       .5rem;
$form-multi-select-optgroup-label-padding-x:       .625rem;
$form-multi-select-optgroup-label-font-size:       80%;
$form-multi-select-optgroup-label-font-weight:     $font-weight-bold;
$form-multi-select-optgroup-label-color:           var(--#{$prefix}tertiary-color);
$form-multi-select-optgroup-label-text-transform:  uppercase;

$form-multi-select-option-padding-y:               .5rem;
$form-multi-select-option-padding-x:               1.25rem;
$form-multi-select-option-margin-y:                1px;
$form-multi-select-option-margin-x:                0;
$form-multi-select-option-border-width:            $input-border-width;
$form-multi-select-option-border-color:            transparent;
$form-multi-select-option-border-radius:           var(--#{$prefix}border-radius);
$form-multi-select-option-box-shadow:              $box-shadow-inset;

$form-multi-select-option-hover-color:             var(--#{$prefix}body-color);
$form-multi-select-option-hover-bg:                var(--#{$prefix}tertiary-bg);

$form-multi-select-option-focus-box-shadow:        $input-btn-focus-box-shadow;

$form-multi-select-option-indicator-width:          1em;
$form-multi-select-option-indicator-bg:             $form-check-input-bg;
$form-multi-select-option-indicator-border:         $form-check-input-border;
$form-multi-select-option-indicator-border-radius:  .25em;

$form-multi-select-option-selected-bg:                      var(--#{$prefix}secondary-bg);
$form-multi-select-option-selected-indicator-bg:            $form-check-input-checked-bg-color;
$form-multi-select-option-selected-indicator-bg-image:      $form-check-input-checked-bg-image;
$form-multi-select-option-selected-indicator-border-color:  $form-multi-select-option-selected-indicator-bg;

$form-multi-select-option-disabled-color:        var(--#{$prefix}secondary-color);

$form-multi-select-font-size-lg:                 $input-font-size-lg;
$form-multi-select-selection-padding-y-lg:       $input-padding-y-lg;
$form-multi-select-selection-padding-x-lg:       $input-padding-x-lg;
$form-multi-select-selection-tags-gap-lg:        .25rem;
$form-multi-select-selection-tags-padding-y-lg:  .25rem;
$form-multi-select-selection-tags-padding-x-lg:  .25rem;
$form-multi-select-tag-padding-y-lg:             .175rem;
$form-multi-select-tag-padding-x-lg:             .5rem;

$form-multi-select-font-size-sm:                 $input-font-size-sm;
$form-multi-select-selection-padding-y-sm:       $input-padding-y-sm;
$form-multi-select-selection-padding-x-sm:       $input-padding-x-sm;
$form-multi-select-selection-tags-gap-sm:        .125rem;
$form-multi-select-selection-tags-padding-y-sm:  .0625rem;
$form-multi-select-selection-tags-padding-x-sm:  .125rem;
$form-multi-select-tag-padding-y-sm:             .075rem;
$form-multi-select-tag-padding-x-sm:             .5rem;
```

## API reference

### MultiSelect Module

```typescript
import { MultiSelectModule, SharedModule } from '@coreui/angular';

@NgModule({
    imports: [
      MultiSelectModule,
      SharedModule
    ]
})
export class AppModule(){}
```

### c-multi-select
_component_

```jsx
import { MultiSelectComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `allowCreateOptions` | `boolean` | `false` | Allow users to create options if they are not in the list of options. |
| `aria-describedby` | `string \| null` | `undefined` | Ids of the elements that describe the field, e.g. its validation message; copied to the search input when `search` is on. Set it as a static attribute or bind `[aria-describedby]`; `[attr.aria-describedby]` stays on the host and does not reach the search input. Without `search` the host has the focus: a static attribute or `[attr.aria-describedby]` stays on it, `[aria-describedby]` does not. |
| `ariaCleanerLabel` | `string` | `'Clear all selections'` | Sets the accessible label (`aria-label`) for the button that clears the current selection. This label is read by screen readers. |
| `ariaIndicatorLabel` | `string` | `'Toggle visibility of options menu'` | Sets the accessible label (`aria-label`) for the indicator button that toggles the options menu. This label is read by screen readers. |
| `ariaSearchLabel` | `string` | `'Search options'` | Sets the accessible label (`aria-label`) for the search input. This label is read by screen readers. |
| `ariaTagDeleteLabel` | `string` | `'Remove'` | Sets the prefix of the accessible label (`aria-label`) for a tag delete button. The option label is appended to it. |
| `cleaner` | `boolean \| 'active'` | `true` | Button that clears the selection. Shown when something is selected and the control is enabled. Works while the list is open, with `'active'` also while it is closed. Clearing neither opens nor closes the list. |
| `clearSearchOnSelect` | `boolean` | `false` | Clear current search on selecting an item |
| `deselectAllLabel` | `string` | `'Deselect all'` | Sets the select all button label shown once everything is selected. The button is a toggle: it shows `selectAllLabel` and selects all options, then shows `deselectAllLabel` and deselects them. |
| `deselectFilteredLabel` | `string` | `'Deselect filtered'` | Sets the deselect filtered button label, used with `selectAllMode="filtered"`. |
| `disabled` | `boolean` | `false` | Disables multi-select component |
| `hideSelectAllOnSearchNoResults` | `boolean` | `true` | Hides the select all button when the search yields no results. |
| `itemMinWidth` | `number` | `196` | Min width of the options list (in pixels). |
| `itemSize` | `number` | `40` | The size of the option item in the list (in pixels). |
| `loading` | `boolean` | `false` | Add loading spinner and reduced opacity. |
| `multiple` | `boolean` | `false` | Specifies that multiple options can be selected at once. A change after the start keeps the selection, and switching to a single selection keeps the first selected value. With a selection, the change is reported through `valueChange` after the render (an array when turned on, the first value when turned off) and the value is written to a form control; a `value` bound in the same pass is reported instead. |
| `options` | `IOption[] \| null` | `[]` | List of option elements |
| `optionsGroupsSelectable` | `boolean` | `false` | With `multiple` and `optionsGroupsStyle="checkbox"`, makes each options group label a toggle that selects or deselects the group's enabled options matching the search, with a tri-state checkbox indicator (`none` / `all` / `indeterminate`) reflecting their selection. |
| `optionsGroupsStyle` | `'checkbox' \| 'text'` | `'checkbox'` | Sets the options group label style when `optionsGroupsSelectable` is enabled: `'checkbox'` makes the label a toggle with a tri-state indicator, `'text'` keeps it a plain, non-interactive label. |
| `optionsMaxHeight` | `string \| number` | `'auto'` | Sets maxHeight of options list in px |
| `optionsStyle` | `'checkbox' \| 'text'` | `'checkbox'` | Sets option style |
| `placeholder` | `string` | `'Select...'` | Specifies a short hint that is visible in the search input |
| `popperOptions` | `Partial<Options>` | `defaultPopperOptions` | Optional popper Options object |
| `resetSelectionOnOptionsChange` | `boolean` | `false` | Resets selection when options are changed When set to true, previously selected options will be deselected whenever the options list undergoes a change, and the search text is cleared. This ensures that outdated selections are not retained when new options are provided. Disabled options stay selected, and so does a new `value` bound in the same pass as new `options` or new projected options. Has no effect with `search="external"`, and with a form control on the multi-select (`ngModel`, `formControl`, `formControlName`, `formField`); the form sets the value, and dev mode logs a warning. |
| `search` | `boolean \| SearchFn \| 'external'` | `true` | Enables search input element |
| `searchNoResultsLabel` | `string` | `'No results found'` | Sets the label for no results when filtering |
| `searchValue` | `string \| null` | `''` | Sets the search string. A change of the binding sets the text and is reported through `searchValueChange` after the render. |
| `selectAll` | `boolean` | `true` | Enables select all button |
| `selectAllLabel` | `string` | `'Select all'` | Sets the select all button label |
| `selectAllMode` | `'all' \| 'filtered'` | `'all'` | Determines what the select all button operates on: all options (`'all'`) or only the ones matched by the current search (`'filtered'`). |
| `selectAllStyle` | `'checkbox' \| 'text'` | `'checkbox'` | Sets the select all button style. With `'checkbox'` the button shows a tri-state indicator (none / all / indeterminate). |
| `selectFilteredLabel` | `string` | `'Select filtered'` | Sets the select filtered button label, used with `selectAllMode="filtered"`. |
| `selectionLimit` | `number` | `undefined` | Sets the maximum number of options that can be selected. The select all button stays enabled and selects options up to the limit. Selecting more options is blocked and emits `selectionLimitReached`. Without a numeric value there is no limit. |
| `selectionType` | `'text' \| 'counter' \| 'tags'` | `'tags'` | Selection type |
| `selectionTypeCounterText` | `string` | `'item(s) selected'` | Counter selection label value |
| `selectionTypeCounterTextPluralMap` | `IPluralMap` | `{ '=1': 'item selected', 'other': 'items selected' }` | Counter selection label plural map for I18nPluralPipe |
| `size` | `'' \| 'sm' \| 'lg'` | - | Size the component small or large. |
| `valid` | `boolean` | `undefined` | Validation state: `true` valid, `false` invalid, which also sets `aria-invalid="true"` on the search input when `search` is on, `undefined` none. |
| `value` | `TValue \| TValue[] \| null` | `undefined` | Sets the selected value. A change of the binding selects the new value and is reported through `valueChange` after the render. Has no effect with a form control on the multi-select (`ngModel`, `formControl`, `formControlName`, `formField`); the form sets the value, and dev mode logs a warning. |
| `virtualScroller` | `boolean` | `false` | Enable virtual scroller for options list. |
| `visible` | `boolean` | `false` | Toggle the visibility of the dropdown select component. A change of the binding opens or closes the list and is reported through `visibleChange` after the render; while the multi-select is disabled the list stays closed and a bound `true` is answered with `visibleChange(false)`. |
| `visibleItems` | `number` | `8` | Amount of visible options, if set - overwrites optionsMaxHeight |

### Events

| Name | Description |
| --- | --- |
| `searchValueChange` | Emits the search text when it changes, for external filtering: at once when the user types or clears it, after the render, once, for a change made by the `searchValue` input or setter. |
| `selectionLimitReached` | Emits the active `selectionLimit` when the user tries to select more options than allowed by it. |
| `valueChange` | Emits the selected value when the selection changes: at once for a user action, after the render, once, for any other change (the `value` input or setter, an option's `selected`, `multiple`, `resetSelectionOnOptionsChange`, a form control). A selection set at the start is reported too, an empty start is not. |
| `visibleChange` | Emits the open state of the list when it changes: at once for a user action, after the render, once, for any other change (the `visible` input, `visible.set()`, disabling, a search text set while the control has the focus). A bound `true` refused while disabled is answered with `false`. |

### c-multi-select-option
_component_

```jsx
import { MultiSelectOptionComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Option disabled. |
| `label` | `string` | `undefined` | Option label |
| `optionsStyle` | `'checkbox' \| 'text'` | `undefined` | Option style. When not set, follows the `optionsStyle` of the parent `c-multi-select` (`'checkbox'`). |
| `role` | `string` | `'option'` | Role for the option element. |
| `selected` | `boolean` | `false` | Option selected. After the option is rendered, a change is reported through `selectedChange` after the render. Has no effect with a form control on the multi-select (`ngModel`, `formControl`, `formControlName`, `formField`); the form sets the selection, and dev mode logs a warning. |
| `text` | `string` | `undefined` | Option inner text |
| `value` | `string \| number` | `undefined` | Option value. |

### Events

| Name | Description |
| --- | --- |
| `focusChange` | Emits the option when it gains focus. |
| `selectedChange` | Emits the option selected state when it changes after the option is rendered: at once for a user action, after the render, once, for any other change, its own `selected` input or setter included. |

### c-multi-select-optgroup
_component_

```jsx
import { MultiSelectOptgroupComponent } from '@coreui/angular-pro'
```

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Disables all options in the group. |
| `label` | `string` | - | Options group label. |

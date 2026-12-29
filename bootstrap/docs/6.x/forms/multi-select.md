# Bootstrap 6 Multi Select

> Customize the native `<select>`s with a powerful Bootstrap Multi-Select component that changes the element's initial appearance and brings some new functionalities.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=bootstrap&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Basic example

A straightforward demonstration of how to implement a basic Bootstrap Multi Select dropdown, highlighting essential attributes and configurations.

```html
<select id="ms1" data-coreui-multi-select multiple data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

```html
<select data-coreui-multi-select multiple data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1" disabled>Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4" disabled>Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

## With form field

Wrap the control in [`.form-field`](https://coreui.io/bootstrap/docs/forms/field/) to lay it out with its label and description, and to get validation feedback in the right place.

```html
<div class="form-field">
  <label for="multiSelectField" class="form-label">Technologies</label>
  <select id="multiSelectField" name="stack" data-coreui-multi-select multiple>
    <option value="0">Angular</option>
    <option value="1">Bootstrap</option>
    <option value="2">React.js</option>
    <option value="3">Vue.js</option>
  </select>
  <div class="form-text">Pick every technology you work with.</div>
</div>
```

## Data source

Learn how to populate the multi-select component with data from various sources, including arrays and objects, for dynamic content integration.

### Option elements

If you want to create a multi-select dropdown with predefined options, use the `<option>` elements inside the `<select>` tag.

```html
<select data-coreui-multi-select multiple data-coreui-search="true">
  <option value="0" selected>Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5" selected>Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

### Array data

To dynamically populate a multi-select dropdown with options from an array, start with an empty `<select>` element. Use JavaScript to add options programmatically. This allows for more flexible and dynamic content management.

```html
<select id="multiSelect" name="multiSelect"></select>
```

We use the following JavaScript to set up our multi-select:

```js
const myMultiSelect = document.getElementById('multiSelect')

new coreui.MultiSelect(myMultiSelect, {
  name: 'multiSelect',
  options: [
    {
      label: 'frontend',
      options: [
        {
          value: 0,
          text: 'Angular'
        },
        {
          value: 1,
          text: 'Bootstrap',
          selected: true
        },
        {
          value: 2,
          text: 'React.js',
          selected: true
        },
        {
          value: 3,
          text: 'Vue.js'
        }
      ]
    },
    {
      label: 'backend',
      options: [
        {
          value: 4,
          text: 'Django'
        },
        {
          value: 5,
          text: 'Laravel'
        },
        {
          value: 6,
          text: 'Node.js',
          selected: true
        }
      ]
    }
  ],
  search: true
})
```

`setOptions(options)` swaps the options later without rebuilding the control, and the selection stays as it is.

### Dependent options

Options that depend on another field, such as the cities of the chosen country, are swapped by the page in the `change.coreui.multi-select` listener of that field: `setOptions()` brings the new cities and `setValue([])` empties the selection without an event, so the city of the previous country never travels on with the next one. To start on a city, pass its value to `setValue()` in place of `[]`.

```html
<div class="row g-3">
  <div class="col-md-6">
    <label for="multiSelectCountry" class="form-label">Country</label>
    <select id="multiSelectCountry"></select>
  </div>
  <div class="col-md-6">
    <label for="multiSelectCity" class="form-label">City</label>
    <select id="multiSelectCity"></select>
  </div>
</div>
```

```js
const cities = {
  de: [
    { value: 'berlin', text: 'Berlin' },
    { value: 'hamburg', text: 'Hamburg' },
    { value: 'munich', text: 'Munich' }
  ],
  pl: [
    { value: 'warszawa', text: 'Warszawa' },
    { value: 'krakow', text: 'Kraków' },
    { value: 'wroclaw', text: 'Wrocław' }
  ],
  us: [
    { value: 'new_york', text: 'New York' },
    { value: 'chicago', text: 'Chicago' },
    { value: 'houston', text: 'Houston' }
  ]
}

const countryElement = document.getElementById('multiSelectCountry')
const city = new coreui.MultiSelect(document.getElementById('multiSelectCity'), {
  multiple: false,
  options: [],
  placeholder: 'Select city'
})

new coreui.MultiSelect(countryElement, {
  multiple: false,
  options: [
    { value: 'de', text: 'Germany' },
    { value: 'pl', text: 'Poland' },
    { value: 'us', text: 'United States' }
  ],
  placeholder: 'Select country'
})

countryElement.addEventListener('change.coreui.multi-select', event => {
  city.setOptions(cities[event.value[0]?.value] ?? [])
  city.setValue([])
})
```

## Search

You can configure the search functionality within the component. The `data-coreui-search` option determines how the search input element is enabled and behaves. It accepts multiple types to provide flexibility in configuring search behavior. By default is set to `false`.

```html
<select data-coreui-multi-select multiple>
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

### Standard search

To enable the default search input element with standard behavior, please add `data-coreui-search="true"` like in the example below:

```html
<select data-coreui-multi-select multiple data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

### Where typing goes

Typing reaches the search box from anywhere in the component — the control, the options panel, the select all button — so it never depends on where the focus happens to be. That is how `data-coreui-search="true"` behaves on its own.

```html
<select data-coreui-multi-select multiple data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

Add `data-coreui-global-search="false"` to keep typing local. The search box then filters only while it has the focus, and a keystroke over the options list jumps to the first option starting with it.

```html
<select data-coreui-multi-select multiple data-coreui-search="true" data-coreui-global-search="false">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

### External search

With `search: 'external'` the search box filters nothing. Every change of its text, a paste included, fires `search.coreui.multi-select` with the `query`, and you answer with `setOptions()`: the list shows what you hand it, and the selection stays as it is, so a selected option the new results lack keeps its chip, counts against `selectionLimit` and is still sent with the form. The clear button and `deselectAll()` drop it like any other, while pressing a pressed select all button deselects only the listed options, and a form reset brings the initial selection back even when the current results lack it: the start values from `value`, an answer that delivered them later included, whatever `setValue()` gave meanwhile. A selected option that comes back disabled stays selected and is sent as well. The counter's `{total}` counts the options you handed over, so give the `total` option the number of records your data source holds and update it with `setTotal()` when it changes: the call redraws the counter and leaves the search box, the panel and the focus alone. Debounce the request and put `setLoading()` around it; while it waits the list shows a loading row below the options, and the options it shows can still be picked with a click or from the arrows. <kbd>Enter</kbd> in the search box takes the first option only once `setOptions()` has answered the typed text, so it never picks from the previous results. With `globalSearch: false` a keystroke over the options list does nothing, since the list holds only the last results.

```html
<select id="multiSelectExternalSearch" name="users" multiple></select>
```

```js
const element = document.getElementById('multiSelectExternalSearch')
const multiSelect = new coreui.MultiSelect(element, {
  placeholder: 'Search users',
  search: 'external'
})

let latest = 0

const loadUsers = async (query = '') => {
  latest += 1
  const request = latest
  multiSelect.setLoading(true)

  try {
    const response = await fetch(`https://apitest.coreui.io/demos/users?first_name=${encodeURIComponent(query)}&limit=10`)
    const { records } = await response.json()

    if (request === latest) {
      multiSelect.setOptions(records.map(user => ({
        value: String(user.id),
        text: `${user.first_name} ${user.last_name}`
      })))
    }
  } catch (error) {
    console.error('Error fetching users:', error)

    if (request === latest) {
      multiSelect.setOptions([])
    }
  } finally {
    if (request === latest) {
      multiSelect.setLoading(false)
    }
  }
}

let debounceTimer = null

element.addEventListener('search.coreui.multi-select', event => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => loadUsers(event.query), 200)
})

loadUsers()
```

## Selection types

Explore different selection modes, including single and multiple selections, allowing customization based on user requirements.

### Text

If you want to enable users to select multiple options as text entries, add the `data-coreui-selection-type="text"`. This configuration includes search functionality, making it easier to filter options by typing.

```html
<select id="multiple-select-text" data-coreui-multi-select multiple data-coreui-selection-type="text" data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

### Chips

Selected options render as [Chip](https://coreui.io/bootstrap/docs/components/chip/) components by default (`data-coreui-selection-type="chips"`). Each selection is a real chip with the standard chip styling and a remove button named by `ariaChipRemoveLabel`, which keeps the selected items grouped and easy to drop. `tags`, the v5 name of this mode, renders the same and is deprecated.

```html
<select id="multiple-select-chips" data-coreui-multi-select multiple data-coreui-selection-type="chips" data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

### Counter

If you prefer to show a counter indicating the number of selected options, add the `data-coreui-selection-type="counter"`. This helps users keep track of their selections and includes search functionality for filtering options.

```html
<select id="multiple-select-counter" data-coreui-multi-select multiple data-coreui-selection-type="counter" data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

## Select all

_Added in 5.26.0._

When `multiple` is enabled, a **select all** button is rendered in the dropdown header (toggle it with the `selectAll` option, on by default). The button works as a toggle: it selects every option and its label switches to `deselectAllLabel`, then deselects everything on the next click.

With the default `indicator: 'checkbox'` the button shows the same tri-state indicator as the options and mirrors the overall selection — `none` when nothing is selected, `all` when everything is, and `indeterminate` in between; `aria-pressed` carries the same three states. With `indicator: 'none'` the button is a plain text toggle. It sits in the panel header, outside the options list, so <kbd>Tab</kbd> reaches it — the arrows stay on the options.

```html
<select id="multiSelectSelectAll" data-coreui-multi-select multiple data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

### How it interacts with other features

- **[Selection limit](#selection-limit):** with `selectionLimit` set, select all selects options only up to the limit (firing the `selectionLimit` event) and then toggles to deselect all.
- **[Selectable groups](#selectable-groups):** with `optionsGroupsSelectable`, each group label becomes its own tri-state checkbox that toggles just that group, while the header select all reflects the whole list.
- **Search:** by default (`selectAllMode: 'all'`) the header button acts on the full list, ignoring the current filter. Set `selectAllMode: 'filtered'` to make it act on the search-filtered options instead (see below).

### Acting on filtered options

Set `selectAllMode: 'filtered'` to scope the built-in select all button to the options currently matched by the search filter. The button's label and checkbox then answer "are all *filtered* options selected?". With no active filter, every option matches, so this behaves exactly like `'all'`.

To avoid a misleading "Select all" while a filter is active, the label switches to `selectFilteredLabel` / `deselectFilteredLabel` (default `Select filtered` / `Deselect filtered`) whenever the filter actually narrows the list — and falls back to `selectAllLabel` / `deselectAllLabel` when nothing is hidden.

Type into the search box below, then use select all — only the matching options are selected.

```html
<select id="multiSelectSelectAllMode" data-coreui-multi-select multiple data-coreui-search="true" data-coreui-select-all-mode="filtered">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

Because the scope follows the filter, a side effect is worth knowing: if you select all options while a filter is active (so the checkbox shows `all`) and then clear the search, the checkbox drops to `indeterminate` — the previously hidden, unselected options are now back in the list, so not everything in view is selected anymore.

The same scoping is available programmatically through `selectFiltered` / `deselectFiltered`, regardless of `selectAllMode`:

```js
const multiSelect = coreui.MultiSelect.getInstance(document.getElementById('myMultiSelect'))

multiSelect.selectFiltered() // select only the search-filtered options
multiSelect.deselectFiltered() // deselect only the search-filtered options
```

To surface these as buttons inside the dropdown, render them through the [custom dropdown header](#custom-dropdown-header) `actions`.

### Hiding select all when search has no results

_Added in 5.27.0._

When `search` is enabled and the user types a query that matches no options, there is nothing left to select — so leaving the **select all** button visible above the empty "No results found" message is misleading. By default (`hideSelectAllOnSearchNoResults: true`) the component hides the whole dropdown header in that case, and brings it back as soon as the search matches at least one option again.

Type a query that matches nothing (for example `xyz`) into the example below — the select all button disappears together with the options, then returns when you clear or change the search.

```html
<select id="multiSelectHideSelectAll" data-coreui-multi-select multiple data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

Set `hideSelectAllOnSearchNoResults: false` to keep the header (and the select all button) visible even when the search returns no results.

```html
<select id="multiSelectKeepSelectAll" data-coreui-multi-select multiple data-coreui-search="true" data-coreui-hide-select-all-on-search-no-results="false">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

This option only affects the built-in select all button. A [custom dropdown header](#custom-dropdown-header) is always rendered, since it may contain controls unrelated to the options list.

## Selection limit

_Added in 5.26.0._

Use `data-coreui-selection-limit` to limit how many options can be selected. The select all button stays enabled and selects options up to the limit, then toggles to deselect all once the limit is reached. The `selectionLimit.coreui.multi-select` event can be used to show feedback when a user tries to select more options than allowed.

```html
<select id="multiSelectSelectionLimit" data-coreui-multi-select multiple data-coreui-search="true" data-coreui-selection-limit="3">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

We use the following JavaScript to show a toast when the selection limit is reached. The toast container is created on demand and appended to `<body>`, so it floats above the page instead of being constrained by the example:

```js
const getMultiSelectSelectionLimitToastContainer = () => {
  let container = document.getElementById('multiSelectSelectionLimitToastContainer')

  if (!container) {
    container = document.createElement('div')
    container.id = 'multiSelectSelectionLimitToastContainer'
    container.className = 'toast-container position-fixed bottom-0 end-0 p-4'
    container.setAttribute('aria-live', 'polite')
    container.setAttribute('aria-atomic', 'true')
    document.body.append(container)
  }

  return container
}

const showMultiSelectSelectionLimitToast = message => {
  const toast = document.createElement('div')
  toast.classList.add('toast')
  toast.setAttribute('role', 'alert')
  toast.setAttribute('aria-live', 'assertive')
  toast.setAttribute('aria-atomic', 'true')
  toast.innerHTML = [
    '<div class="toast-header">',
    '  <strong class="me-auto">Selection limit</strong>',
    '  <button type="button" class="btn-close" data-coreui-dismiss="toast" aria-label="Close"></button>',
    '</div>',
    `<div class="toast-body">${message}</div>`
  ].join('')

  getMultiSelectSelectionLimitToastContainer().append(toast)

  toast.addEventListener('hidden.coreui.toast', () => {
    toast.remove()
  })

  coreui.Toast.getOrCreateInstance(toast).show()
}

document.addEventListener('selectionLimit.coreui.multi-select', event => {
  if (event.target.id !== 'multiSelectSelectionLimit') {
    return
  }

  showMultiSelectSelectionLimitToast(`You can select up to ${event.selectionLimit} options.`)
})
```

## Single Select

Add the `data-coreui-multiple="false"` boolean attribute to implement single-selection mode, enabling users to select only one option from the dropdown at a time.

```html
<select id="single-select-example" data-coreui-multi-select data-coreui-multiple="false">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

## Validation

The control shows its validation state on the frame and on the element that takes the focus, and links the message that follows it, the way the [form plugin](https://coreui.io/bootstrap/docs/forms/validation/) does for a native field.

```html
<form class="row g-4" data-coreui-validate novalidate>
  <div class="col-12">
    <select id="ms-validation" data-coreui-multi-select multiple data-coreui-required="true" aria-label="Frameworks">
      <option value="0">Angular</option>
      <option value="1">Bootstrap</option>
      <option value="2">React.js</option>
      <option value="3">Vue.js</option>
    </select>
    <div class="invalid-feedback">Pick at least one framework.</div>
  </div>
  <div class="col-12">
    <button class="btn-solid theme-primary" type="submit">Submit</button>
  </div>
</form>
```

The state comes from three places, in this order:

- The `validationState` option: `'valid'`, `'invalid'` or a state you added to `$validation-states`. In the markup, for example from a server that has already checked the value, set it with `data-coreui-validation-state` on the select. The `invalid` and `valid` options still work as aliases; `invalid` wins when both are set, and both are ignored once `validationState` is set.
- A validation that reports the select invalid: a submit, `checkValidity()` or `reportValidity()`, which the form plugin calls as well. From then on the control shows it invalid whenever its selection is invalid, until a native reset of the form. This holds in a form with `data-coreui-validate`, in a form the form plugin validated, and outside a form; in any other form the control shows what a native field shows after a blocked submit, the browser's message and the focus, see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components).
- In a form with `data-coreui-validate`, the `:user-invalid` state of the select, and with `data-coreui-validate="valid"` also its `:user-valid` state.

A state you give stays until you change it: the user's changes of the selection, a native form reset and a change your own code makes, with the selection methods or `setValue()`, keep it. Every change of the selection the user makes fires `change.coreui.multi-select`: a pick in the list, a removed chip, the cleaner, select all, <kbd>Backspace</kbd> that removes a value, or an action of a [custom header](#custom-dropdown-header). To clear the state then, call `setValidationState(null)` in a `change.coreui.multi-select` listener. A listener there also clears the state on a native form reset and on `selectAll()`, `deselectAll()`, `selectFiltered()` and `deselectFiltered()`, which fire `change.coreui.multi-select` when they change the selection; `setValue()` fires nothing. To change it, there or after a server response, call `setValidationState()`. It updates the state without rebuilding the control. A `.is-invalid` or `.is-valid` class or an `aria-invalid` written on the select is not read. A class the select carries when the component starts is copied to the frame with the select's other classes and stays there, yours: it paints the frame without giving the control `aria-invalid` or a linked message, and the component does not take it off; see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components). A given state does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the select, `form.elements[name]`, which the component leaves as it is, see [Form components](https://coreui.io/bootstrap/docs/forms/validation/#form-components). A native reset of the form puts back the selection the control started with and keeps the state.

```html
<select id="ms-validation-server" data-coreui-multi-select data-coreui-validation-state="invalid" multiple aria-label="Frameworks">
  <option value="0" selected>Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
</select>
<div class="invalid-feedback">Angular is not available in this plan.</div>
```

## Disabled

Add the `data-coreui-disabled="true"` boolean attribute to give it a grayed out appearance, remove pointer events, and prevent focusing.

A disabled option can be selected, with `selected disabled` in the markup or in `options`. In a multiple select the user cannot remove it: its chip has no remove button and the cleaner keeps it. The control shows it as selected, so it is sent with the form, although a native `<select>` leaves such an option out. To keep the value out of the form, take it out of the selection. In the markup of a single select, a disabled option with an empty `value`, or without one, is a prompt and is not sent.

Inside a `<fieldset disabled>` the multi select is disabled with the fieldset and follows it when the fieldset is enabled or disabled later, or when the multi select moves into or out of one; an open panel closes. To follow the fieldset the component adds a hidden `<coreui-fieldset-watch>` element after the native `<select>`. It is listed in `form.elements` and `fieldset.elements`, where it shifts the index of the controls after it, and adds nothing to the submitted data.

```html
<select id="ms1-disabled" data-coreui-multi-select multiple data-coreui-search="true"  data-coreui-disabled="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

## Custom templates

The CoreUI Bootstrap Multi Select Component provides the flexibility to personalize options and group labels by utilizing custom templates. You can easily customize the options using the `optionsTemplate`, and for groups, you can use `optionsGroupsTemplate`, as demonstrated in the examples below:

```html
<div class="row">
  <div class="col-md-6">
    <select id="myMultiSelectCountries" data-coreui-multi-select></select>
  </div>
  <div class="col-md-6">
    <select id="myMultiSelectCountriesAndCities" data-coreui-multi-select></select>
  </div>
</div>
```

We use the following JavaScript to set up our multi-select:

```js
const myMultiSelectCountries = document.getElementById('myMultiSelectCountries')
const myMultiSelectCountriesAndCities = document.getElementById('myMultiSelectCountriesAndCities')

const countries = [
  {
    value: 'pl',
    text: 'Poland',
    flag: '🇵🇱'
  },
  {
    value: 'de',
    text: 'Germany',
    flag: '🇩🇪'
  },
  {
    value: 'us',
    text: 'United States',
    flag: '🇺🇸'
  },
  {
    value: 'es',
    text: 'Spain',
    flag: '🇪🇸'
  },
  {
    value: 'gb',
    text: 'United Kingdom',
    flag: '🇬🇧'
  }
]

const cities = [
  {
    label: 'United States',
    code: 'us',
    flag: '🇺🇸',
    options: [
      {
        value: 'au',
        text: 'Austin'
      },
      {
        value: 'ch',
        text: 'Chicago'
      },
      {
        value: 'la',
        text: 'Los Angeles'
      },
      {
        value: 'ny',
        text: 'New York'
      },
      {
        value: 'sa',
        text: 'San Jose'
      }
    ]
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    flag: '🇬🇧',
    options: [
      {
        value: 'li',
        text: 'Liverpool'
      },
      {
        value: 'lo',
        text: 'London'
      },
      {
        value: 'ma',
        text: 'Manchester'
      }
    ]
  }
]

new coreui.MultiSelect(myMultiSelectCountries, {
  cleaner: true,
  multiple: true,
  options: countries,
  optionsTemplate(option) {
    return `<div class="d-flex align-items-center gap-3"><span class="fs-5">${option.flag}</span><span>${option.text}</span></div>`
  },
  placeholder: 'Select countries',
  search: true,
  selectAllLabel: 'Select all countries',
  deselectAllLabel: 'Deselect all countries',
  selectionType: 'chips'
})

new coreui.MultiSelect(myMultiSelectCountriesAndCities, {
  cleaner: true,
  multiple: true,
  options: cities,
  optionsGroupsTemplate(optionGroup) {
    return `<div class="d-flex align-items-center gap-3"><span class="fg-body fs-5">${optionGroup.flag}</span><span>${optionGroup.label}</span></div>`
  },
  placeholder: 'Select cities',
  search: true,
  selectAllLabel: 'Select all cities',
  deselectAllLabel: 'Deselect all cities',
  selectionType: 'chips'
})
```

## Custom dropdown header

_Added in 5.26.0._

Use the `headerTemplate` option to fully customize the dropdown header — the area above the options list — including rendering several action buttons. It replaces the built-in select all button and renders independently of `selectAll`. The template function receives a `state` object (`{ selected, total, filtered, filteredSelected }`) and an `actions` object (`selectAll`, `selectFiltered`, `deselectFiltered`, `deselectAll`) whose functions change the selection for the user, so a call fires `change.coreui.multi-select` like a pick in the list and keeps a given [validation state](#validation). Return an `HTMLElement` and wire your own listeners to the `actions`, or return an HTML string for simple custom content. A string goes through the sanitizer, which drops interactive elements such as `<button>`, and nothing wires the `actions` to it, so controls belong on the `HTMLElement` path. The header re-renders on every selection change and search filter, so labels and `disabled` states stay up to date.

```html
<select id="myMultiSelectHeader" data-coreui-multi-select></select>
```

We use the following JavaScript to set up our multi-select:

```js
const myMultiSelectHeader = document.getElementById('myMultiSelectHeader')

new coreui.MultiSelect(myMultiSelectHeader, {
  multiple: true,
  options: [
    { value: 'angular', text: 'Angular' },
    { value: 'bootstrap', text: 'Bootstrap' },
    { value: 'react', text: 'React.js' },
    { value: 'vue', text: 'Vue.js' },
    { value: 'django', text: 'Django' },
    { value: 'laravel', text: 'Laravel' },
    { value: 'node', text: 'Node.js' }
  ],
  placeholder: 'Select frameworks',
  search: true,
  selectionType: 'chips',
  headerTemplate(state, actions) {
    const wrapper = document.createElement('div')
    wrapper.className = 'd-flex flex-wrap gap-3'

    const selectAll = document.createElement('button')
    selectAll.type = 'button'
    selectAll.className = 'btn-solid theme-primary btn-sm'
    selectAll.textContent = `Select all (${state.total})`
    selectAll.disabled = state.selected >= state.total
    selectAll.addEventListener('click', () => actions.selectAll())

    const selectFiltered = document.createElement('button')
    selectFiltered.type = 'button'
    selectFiltered.className = 'btn-solid theme-secondary btn-sm'
    selectFiltered.textContent = `Select filtered (${state.filtered})`
    selectFiltered.disabled = state.filtered === state.filteredSelected
    selectFiltered.addEventListener('click', () => actions.selectFiltered())

    const deselectFiltered = document.createElement('button')
    deselectFiltered.type = 'button'
    deselectFiltered.className = 'btn-outline theme-secondary btn-sm'
    deselectFiltered.textContent = `Deselect filtered (${state.filteredSelected})`
    deselectFiltered.disabled = state.filteredSelected === 0
    deselectFiltered.addEventListener('click', () => actions.deselectFiltered())

    const deselectAll = document.createElement('button')
    deselectAll.type = 'button'
    deselectAll.className = 'btn-outline theme-danger btn-sm'
    deselectAll.textContent = `Deselect all (${state.selected})`
    deselectAll.disabled = state.selected === 0
    deselectAll.addEventListener('click', () => actions.deselectAll())

    wrapper.append(selectAll, selectFiltered, deselectFiltered, deselectAll)
    return wrapper
  }
})
```

## Selectable groups

_Added in 5.26.0._

Enable `optionsGroupsSelectable` to turn each group label into its own tri-state button (`aria-pressed` `false` / `mixed` / `true`) that toggles the group's visible options. Because the indicator is rendered with CSS, it supports a third, `indeterminate` state — shown when only some of a group's options are selected — without any real `<input />` element. The same tri-state logic drives the header [select all](#select-all) button. Group labels join the arrow-key order, and the indicator on options, groups and select all follows the one `indicator` option; the whole feature requires `multiple`.

```html
<select id="myMultiSelectIndeterminate" data-coreui-multi-select></select>
```

We use the following JavaScript to set up our multi-select:

```js
const myMultiSelectIndeterminate = document.getElementById('myMultiSelectIndeterminate')

new coreui.MultiSelect(myMultiSelectIndeterminate, {
  multiple: true,
  optionsGroupsSelectable: true,
  options: [
    {
      label: 'Frontend',
      options: [
        { value: 'angular', text: 'Angular' },
        { value: 'react', text: 'React.js' },
        { value: 'vue', text: 'Vue.js' }
      ]
    },
    {
      label: 'Backend',
      options: [
        { value: 'django', text: 'Django' },
        { value: 'laravel', text: 'Laravel' },
        { value: 'node', text: 'Node.js' }
      ]
    }
  ],
  placeholder: 'Select frameworks',
  search: true,
  selectionType: 'counter'
})
```

## Floating labels

Multi Select supports [floating labels](https://coreui.io/bootstrap/docs/forms/floating-labels/). Wrap the component in `.form-floating` and put a `<label>` beside it. It has no input to report emptiness, so the label floats on focus and on the first selection, and the component's `placeholder` is hidden while the label rests inside the field.

```html
<div class="form-floating">
  <label for="floatingMultiSelect">Frameworks</label>
  <select id="floatingMultiSelect" data-coreui-multi-select multiple>
    <option value="0">Angular</option>
    <option value="1">Bootstrap</option>
    <option value="2">React.js</option>
    <option value="3">Vue.js</option>
  </select>
</div>
```

Add `.form-floating-always` to the wrapper, or to any ancestor, to keep the label [always floating](https://coreui.io/bootstrap/docs/forms/floating-labels/#always-floating) with the placeholder showing.

## Sizing

The frame carries the size. Add `.form-control-sm` or `.form-control-lg` to the `<select>` — the component copies the element's classes onto the `.form-control-group` it builds, so the field matches our similarly sized text inputs. The whole selection follows: the chips, the counter text and the cleaner and toggle icons all scale with the frame.

```html
<div class="row">
  <div class="col-md-6">
    <select id="multiple-select-counter-lg" class="form-control-lg mb-4" data-coreui-multi-select data-coreui-selection-type="counter" data-coreui-search="true">
      <option value="0">Angular</option>
      <option value="1">Bootstrap</option>
      <option value="2">React.js</option>
      <option value="3">Vue.js</option>
      <optgroup label="backend">
        <option value="4">Django</option>
        <option value="5">Laravel</option>
        <option value="6">Node.js</option>
      </optgroup>
    </select>
    <select id="multiple-select-counter-sm" class="form-control-sm" data-coreui-multi-select data-coreui-selection-type="counter" data-coreui-search="true">
      <option value="0">Angular</option>
      <option value="1">Bootstrap</option>
      <option value="2">React.js</option>
      <option value="3">Vue.js</option>
      <optgroup label="backend">
        <option value="4">Django</option>
        <option value="5">Laravel</option>
        <option value="6">Node.js</option>
      </optgroup>
    </select>
  </div>
  <div class="col-md-6">
    <select id="multiple-select-chips-lg" class="form-control-lg mb-4" data-coreui-multi-select data-coreui-selection-type="chips" data-coreui-search="true">
      <option value="0">Angular</option>
      <option value="1">Bootstrap</option>
      <option value="2">React.js</option>
      <option value="3">Vue.js</option>
      <optgroup label="backend">
        <option value="4">Django</option>
        <option value="5">Laravel</option>
        <option value="6">Node.js</option>
      </optgroup>
    </select>
    <select id="multiple-select-chips-sm" class="form-control-sm" data-coreui-multi-select data-coreui-selection-type="chips" data-coreui-search="true">
      <option value="0">Angular</option>
      <option value="1">Bootstrap</option>
      <option value="2">React.js</option>
      <option value="3">Vue.js</option>
      <optgroup label="backend">
        <option value="4">Django</option>
        <option value="5">Laravel</option>
        <option value="6">Node.js</option>
      </optgroup>
    </select>
  </div>
</div>
```

## Usage

### Via data attributes

Add the `data-coreui-multi-select` attribute to a `select` element.

```html
<select id="ms1" name="stack" multiple data-coreui-multi-select data-coreui-search="true">
  <option value="0">Angular</option>
  <option value="1">Bootstrap</option>
  <option value="2">React.js</option>
  <option value="3">Vue.js</option>
  <optgroup label="backend">
    <option value="4">Django</option>
    <option value="5">Laravel</option>
    <option value="6">Node.js</option>
  </optgroup>
</select>
```

### Via JavaScript

Call the multi select via JavaScript:

```html
<select data-coreui-multi-select></select>
```

```js
const mulitSelectElementList = Array.prototype.slice.call(document.querySelectorAll('[data-coreui-multi-select]'))
const mulitSelectList = mulitSelectElementList.map(mulitSelectEl => {
  return new coreui.MultiSelect(mulitSelectEl, {
    // options
  })
})
```

### Options

Options can be passed using data attributes or JavaScript. To do this, append an option name to `data-coreui-`, such as `data-coreui-animation="{value}"`. Remember to convert the case of the option name from "_camelCase_" to "_kebab-case_" when using data attributes. For instance, you should write `data-coreui-custom-class="beautifier"` rather than `data-coreui-customClass="beautifier"`.

Starting with CoreUI 4.2.6, all components support an **experimental** reserved data attribute named `data-coreui-config`, which can contain simple component configurations as a JSON string. If an element has attributes `data-coreui-config='{"delay":50, "title":689}'` and `data-coreui-title="Custom Title"`, then the final value for `title` will be `Custom Title`, as the standard data attributes will take precedence over values specified in `data-coreui-config`. Moreover, existing data attributes can also hold JSON values like `data-coreui-delay='{"show":50, "hide":250}'`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `allowList` | object | `DefaultAllowlist` | Object containing allowed tags and attributes for HTML sanitization when using custom templates. |
| `ariaAddedAnnouncement` | string, function | `'added'` | Announced after a pick that leaves the focus in the search input: <kbd>Enter</kbd> on the typed text, or a pick with `clearSearchOnSelect`, when `multiple` is on. A string follows the added labels (`Angular added`); a function receives them and returns the whole message. A pick that leaves the focus on the option is not announced, since the option says it is selected. |
| `ariaChipRemoveLabel` | string, function | `'Remove'` | Names a chip's remove button with the selected option's text: a string has `{label}` replaced by it, or gets it appended when there is no `{label}` ("Remove Angular"); a function receives the text and returns the whole name. |
| `ariaCleanerLabel`| string | `Clear all selections` | A string that provides an accessible label for the cleaner button. This label is read by screen readers to describe the action associated with the button. |
| `ariaPickerLabel` | string | `'Toggle options list'` | Accessible label of the picker button. |
| `ariaRemovedAnnouncement` | string, function | `'removed'` | Announced after a value is removed through its chip, <kbd>Backspace</kbd> or the cleaner, or deselected in the list with the focus left in the search input. A string follows the removed labels (`Angular removed`); a function receives them and returns the whole message. |
| `ariaSearchLabel`| string | `Search` | Second part of the accessible name of the search input, after the name of the control (when `search` is enabled). |
| `ariaTagDeleteLabel` | string, null | `null` | Deprecated, use `ariaChipRemoveLabel`. While it is set, it takes precedence over `ariaChipRemoveLabel`. |
| `cleaner`| boolean | `true` | Enables selection cleaner element. |
| `clearSearchOnSelect`| boolean | `false` | Clear current search on selecting an item. |
| `container` | string, element, false | `false` | Appends the dropdown to a specific element. Example: `container: 'body'`. Inside a modal dialog it goes into the dialog instead, because the rest of the page is inert. |
| `deselectAllLabel` | string | `'Deselect all'` | Sets the select all button label shown once everything is selected. See `selectAllLabel`. |
| `deselectFilteredLabel` | string | `'Deselect filtered'` | Label shown instead of `deselectAllLabel` when `selectAllMode: 'filtered'` and a search filter narrows the list. See `selectFilteredLabel`. |
| `disabled` | boolean | `false` | Toggle the disabled state for the component. |
| `globalSearch` | boolean | `true` | Routes typing to the search box from anywhere in the component, so a keystroke never depends on where the focus sits. Set to `false` to keep it local: the search box then filters only while it has the focus, and typing over the options list jumps to the first option that starts with what was typed, except with `search: 'external'`, where the list holds only the last results. Needs `search`. |
| `headerTemplate` | function, null | `null` | Custom template function for rendering the dropdown header (the area above the options list). Replaces the built-in select all button and renders independently of `selectAll`. Receives a `state` object (`{ selected, total, filtered, filteredSelected }`), where `selected` counts every selected value, disabled ones and ones the current options lack included, and the other three count options in the list, and an `actions` object (`{ selectAll, deselectAll, selectFiltered, deselectFiltered }`) whose functions act for the user and fire `change.coreui.multi-select`; a given validation state stays. Return an `HTMLElement` (wire your own listeners using `actions`, supports multiple controls) or an HTML string (sanitized, no actions wired). Re-renders on every selection change and search filter. |
| `hideSelectAllOnSearchNoResults` | boolean | `true` | Hides the dropdown header with the built-in select all button when a search filter leaves no matching options. Set to `false` to keep the select all button visible even when there are no results. |
| `id` | string, null | `null` | Id of the native select and the base of the ids the component builds (`-listbox`, `-label`, `search-`). Without it the select keeps its own `id`, or gets a generated one. |
| `indicator` | string | `'checkbox'` | Sets the marker used by the options, the selectable group labels and the select all button: `'checkbox'` or `'none'`. |
| `invalid` | boolean | `false` | Deprecated alias of `validationState: 'invalid'`, ignored once `validationState` is set. |
| `loading` | boolean | `false` | Marks the list busy while you fetch the options, as `setLoading()` does. An open without a search box, or an arrow from it, enters the list on the selected option once that option is listed. |
| `loadingLabel` | string | `'Loading…'` | Text of the row below the options while the list loads, announced to screen readers when the open panel starts waiting or opens on a wait. |
| `multiple` | boolean | `true` | It specifies that multiple options can be selected at once. |
| `name` | string, null | `null` | Name of the native select the selection is submitted under. A `name` written on the `<select>` itself is honoured too, and this option wins over it. With neither the selection is not submitted with the form. |
| `options` | boolean, array | `false` | List of option elements. A group with `disabled: true` disables every option in it. A selected disabled option stays selected and is sent with the form, see [Disabled](#disabled). |
| `optionsGroupsSelectable` | boolean | `false` | When enabled (with `multiple`), each option group label becomes a tri-state button: clicking it toggles the group's visible options, and it reflects `none` / `all` / `indeterminate` based on the group's selected options. |
| `optionsGroupsTemplate` | function, null | `null` | Custom template function for rendering option group labels. Receives the group object as parameter. |
| `optionsMaxHeight` | number, string | `'auto'` | Sets `max-height` of options list.	 |
| `optionsTemplate` | function, null | `null` | Custom template function for rendering individual options. Receives the option object as parameter. |
| `pickerIcon` | string, boolean | `true` | The button that toggles the options list: `true` for the built-in icon, an inline SVG string for your own (sanitized), `false` for no button. Clicking the control only opens the list, so without the button a pointer closes it by clicking away. |
| `placeholder` | string | `'Select...'` | Specifies a short hint that is visible in the input. |
| `required` | boolean | `false` | Makes the input field required for form validation. The option decides: a `required` attribute on the `<select>` is overwritten, so set this option or `data-coreui-required`. |
| `sanitize` | boolean | `true` | Enables HTML sanitization for custom templates to prevent XSS attacks. |
| `sanitizeFn` | function, null | `null` | Custom sanitization function. If provided, it will be used instead of the built-in sanitizer. |
| `search` | boolean, string | `false` | Renders a search box in the control. `true` filters the options as the user types; `'external'` filters nothing and fires `search.coreui.multi-select`, which you answer with `setOptions()`. Any other string throws a `TypeError`. The box takes the focus when the panel opens, and typing anywhere in the component reaches it unless `globalSearch` is off. |
| `searchNoResultsLabel` | string | `'No results found'` | Text of the row shown when no option is left to pick, announced to screen readers once the open list has been empty for half a second. |
| `selectAll` | boolean | `true` | Enables select all button.|
| `selectAllLabel` | string | `'Select all'` | Sets the select all button label shown until everything is selected. The button is a toggle: it shows `selectAllLabel` (and selects all) until everything is selected, then shows `deselectAllLabel` (and deselects all). |
| `selectAllMode` | string | `'all'` | Scope of the built-in select all button: `'all'` toggles every option (ignoring the search filter), `'filtered'` toggles only the search-filtered options. With no active filter both behave the same. |
| `selectedLabel` | string, function | `` (count) => `${count} item(s) selected` `` | The counter selection label. A function `(count, total) => string`, or a string in which `{count}` and `{total}` are replaced; `total` is the number of options in the list, disabled ones and the ones inside a group included, so a disabled option shows that not everything is selected, plus any selected value the current options lack, so it never falls below `count`, unless the `total` option gives a number of its own. |
| `selectFilteredLabel` | string | `'Select filtered'` | Label shown instead of `selectAllLabel` when `selectAllMode: 'filtered'` and a search filter narrows the list, so the button reads as acting on the filtered options rather than the whole list. |
| `selectionLimit` | number, null | `null` | Sets the maximum number of selectable options. The select all button stays enabled and selects up to the limit (firing the `selectionLimit` event), then toggles to deselect all once the limit is reached. |
| `selectionType` | string | `'chips'` | Sets the selection style: `'chips'`, `'counter'` or `'text'`. `'chips'` renders the selection as [Chip](https://coreui.io/bootstrap/docs/components/chip/) components. `'tags'` is a deprecated name for `'chips'`. |
| `total` | number, null | `null` | The `{total}` of `selectedLabel`. Leave it `null` to count the options in the list; with `search: 'external'` give the number of records your data source holds, which the component cannot see. |
| `valid` | boolean | `false` | Deprecated alias of `validationState: 'valid'`, ignored once `validationState` is set. |
| `validationState` | string, null | `null` | The validation state the control shows: `'valid'`, `'invalid'` or a state of `$validation-states`. `'invalid'` does not block the submit. It stays until you change it, see [Validation](#validation). |
| `value` | string, number, array, null | `null` | Sets the initially selected values for the multi-select component; a string may list several values separated by commas. Given values win over options marked `selected`, in the markup or in `options`, and apply when the component starts or when `setValue()` gives them; `[]` selects nothing, and a value the options lack waits for them: options that `setOptions()` brings later for the first time are selected when the last given value lists them. Options shown before keep their state. A single select whose selection is empty holds its `value=""` placeholder option, or no option. |

### Methods

| Method | Description |
| --- | --- |
| `deselectAll` | Deselects every selected option that is not disabled, including selected values the current options lack. Pass an array of options to deselect only those. |
| `deselectFiltered` | Deselect only the currently filtered (search-matched) options. |
| `dispose` | Destroys an element's multi select, removes the wrapper and panel it built, and gives the native select back the options it had before the component started, when the component replaced them. The native select stays hidden with the attributes the component wrote; a new instance writes them again from its options. (Removes stored data on the DOM element) |
| `getInstance` | Static method which allows you to get the multi select instance associated with a DOM element. |
| `getValue` | Returns the array with selected elements. |
| `hide` | Hides the multi select's options. |
| `selectAll` | Select all options. |
| `selectFiltered` | Select only the currently filtered (search-matched) options. |
| `setLoading` | Sets `loading` on a live multi select: while you wait for options, for example with `search: 'external'`, a row with `loadingLabel` shows below the options and is announced, and the options it shows can still be picked. |
| `setOptions` | Replaces the options without rebuilding the control: the selection, an open panel and the search box keep their state, and the focus stays where it was unless the element holding it goes. A selected option the new list lacks stays selected and is still sent with the form; `selected` flags in the new options are ignored. |
| `disable()` | Disables the select. |
| `enable()` | Enables the select. |
| `setTotal(total)` | Sets the number of all results an external search has, for the counter. |
| `setValidationState(state)` | Gives the select a validation state (`'valid'`, `'invalid'` or a state added to `$validation-states`), or drops it with `null`. The value stays. See [Validation](#validation). |
| `setValue(value)` | Selects the options with the given values without firing a change event. |
| `show` | Shows the multi select's options. |

### Events

Multi Select component exposes a few events for hooking into multi select functionality.

| Event | Description |
| --- | --- |
| `change.coreui.multi-select` | Fires, with the native `input` and `change` of the select, once for every change of the selection the user or the component makes: a pick, `selectAll()`, `deselectAll()` and a native reset of the form that brings the initial selection back. It fires after the native select holds the new value; `event.value` is the selection. An action that selects or deselects several options sends one event, and an action that changes nothing sends none. The start, `setValue()` and `setOptions()` send nothing, a given `value` that options from `setOptions()` bring later included. |
| `clear.coreui.multi-select` | Fires after `change.coreui.multi-select` when the cleaner removes the selection, apart from disabled options, which stay. `preventDefault()` has no effect. |
| `hidden.coreui.multi-select` | Fired when the multi select options have finished being hidden from the user and CSS transitions have completed. |
| `hide.coreui.multi-select` | Fires immediately when the hide instance method has been called. Call `event.preventDefault()` to keep the menu open. |
| `search.coreui.multi-select` | Fires when the text of the search box changes, a paste included, and when `search()` gets a different text; `event.query` is the text. A key that leaves the text alone and opening or closing the panel over an empty box send nothing; closing the panel clears a filled box, which reports an empty `query`. With `search: 'external'` nothing is filtered, so answer with `setOptions()`. |
| `selectionLimit.coreui.multi-select` | Fires when selecting an option is blocked because the selection limit has been reached. |
| `show.coreui.multi-select` | Fires immediately when the show instance method is called. Call `event.preventDefault()` to keep the menu closed. |
| `shown.coreui.multi-select` | Fired when the multi select options have been made visible to the user and CSS transitions have completed. |

```js
const myMutliSelect = document.getElementById('myMutliSelect')
myMutliSelect.addEventListener('change.coreui.multi-select', event => {
  // Get the list of selected options.
  const selected = event.value
})
```

## Accessibility

The control takes its name from the select's `aria-labelledby`, then its `aria-label`, then a `<label>` pointing at the select. A `<label>` that wraps the select is left out, because its text would take in the control's own content and selection, so point the label at the select's `id` instead. Without `search`, the combobox is a `.multi-select-value` element at the end of the selection, after the chips, and its text is what a screen reader reads as the value: the placeholder, the selected labels separated by commas, or the count in the `counter` selection. With chips, that text is there for assistive technology only. With `search` on, the search box is the combobox and takes that name followed by `ariaSearchLabel`, such as “Fruits Search”. When `required` is set, the control that takes the focus, the search box when `search` is on, carries `aria-required`; an `aria-required` on the select does not mark it. The native select itself is hidden from assistive technology.

The options panel is a dialog named like the control. Opening it without `search` moves the focus into the list, onto the first selected option it can take, in the order of the list, or onto the first option. With `search` on, a click, <kbd>Enter</kbd> or a typed character leaves the focus in the search box, while an arrow moves it into the list like on the control, or leaves it in the search box when no option can take it. An arrow that opens the panel focuses the first selected option it can take, or without one the first option for <kbd>Arrow Down</kbd> and the last one for <kbd>Arrow Up</kbd>. On the control, no key opens the panel with <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> held or while an input method composes text; <kbd>Alt</kbd> and <kbd>Shift</kbd> do not change what a key does. In the search box, an arrow with <kbd>Ctrl</kbd>, <kbd>Cmd</kbd> or <kbd>Shift</kbd>, or during a composition, stays with the text. Without `search`, a typed character on the control opens the panel on the next option whose label starts with it, and characters typed right after it continue the search. Keys on a chip, the clear button or the picker button stay with them. The options are focusable one at a time: the arrows move the focus itself rather than a highlight read through `aria-activedescendant`. The chips, their remove buttons and the picker button are not <kbd>Tab</kbd> stops: the combobox is the control's stop, and the arrows and <kbd>Backspace</kbd> lead from it to the chips. The keys that open the panel make the picker button redundant from the keyboard; the clear button stays a stop. <kbd>Tab</kbd> and <kbd>Shift</kbd> + <kbd>Tab</kbd> cycle through what the panel offers and, when `search` is on, the search box in the control, and reach nothing outside them until the panel closes, which <kbd>Escape</kbd> does, returning the focus to the control. A click, a tap or a script still moves the focus wherever it points.

The select stays in the page as an invisible overlay for form validation and is hidden from screen readers, so the control speaks for it. The `aria-describedby` the select has when the component starts goes on the control, the search box when `search` is on, and while the state is invalid the control carries `aria-invalid` and is described by the message that follows it as well. Focus that reaches the select, from validation or from its label, goes on to the control. A change of selection fires `input` and `change` on the select, as a native list does, so a script that clears a field's error on input sees it.

While the focus is on an option, the option says whether it is selected. With `multiple`, a change made in the list that leaves the focus in the search box, as <kbd>Enter</kbd> on the typed text does, or a pick with `clearSearchOnSelect`, is announced: `React added` or `React removed`. A pick in a single select is not, since the field shows it. Removing a value through its chip, <kbd>Backspace</kbd> or the clear button is announced as well. Set the wording with `ariaAddedAnnouncement` and `ariaRemovedAnnouncement`. A change made by a button of a `headerTemplate` is not announced, so let the button's label or state show the result, as the counts in the [example](#custom-dropdown-header) do.

### Keyboard support

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Move between the select all button and the options list, and with `search` on also the search box; the focus stays in the open panel. The chips and the picker button are not stops |
| <kbd>Enter</kbd>/<kbd>Space</kbd> | Open the panel from the control unless <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> is held, or select the focused option; in the search box <kbd>Enter</kbd> opens the panel, or, once it is open, selects or deselects the option the list points at, the first match after you type, and keeps the focus in the box, and <kbd>Space</kbd> types. In the list, during a typed search, `Space` continues the search when an option starts with the typed text and a space. |
| <kbd>Arrow Up</kbd>/<kbd>Arrow Down</kbd> | Open the panel from the control (also with <kbd>Alt</kbd> or <kbd>Shift</kbd>) or the search box (also with <kbd>Alt</kbd>) and focus the selected option, or the last/first option; once it is open, move through the options (and the selectable group labels), or enter the list from the search box |
| <kbd>F4</kbd> | Open the panel from the control or the search box; with a modifier held, the key stays with the browser |
| <kbd>A</kbd> – <kbd>Z</kbd> | Without `search`, open the panel from the control on the next option whose label starts with what you typed, or move the focus there in the open list; with `search` on, type in the search box |
| <kbd>Shift</kbd> + <kbd>Arrow Up</kbd>/<kbd>Arrow Down</kbd> | Extend the selection while moving (multiple selection) |
| <kbd>Home</kbd>/<kbd>End</kbd> | In the open panel, focus the first/last option (not while typing in the search box), or the first/last chip from a chip |
| <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>A</kbd> | Select every option the list shows, from the options list (multiple selection) |
| <kbd>Escape</kbd> | Close the panel and return the focus to the control |
| <kbd>Backspace</kbd>/<kbd>Delete</kbd> | In the empty search box, or on the combobox without `search`, focus the last chip; on a chip, remove it and move the focus to the next chip, else the previous one, else the search box, or the field when there is none. Entering the chips closes an open panel. In the empty search box, a single select and the `counter` and `text` selections remove the last selected item at once |
| <kbd>Arrow Left</kbd>/<kbd>Arrow Right</kbd> | From the start of the search box, or from the combobox without `search`, focus the last chip; between the chips, move the focus; past the last chip, return to the search box or the combobox (mirrored in right-to-left) |

## Customizing

### CSS variables

The field is a [`.form-control-group`](https://coreui.io/bootstrap/docs/forms/form-control-group/#css-variables), so its frame, the cleaner and the toggle read the `--cui-control-*` and `--cui-control-group-*` tokens. The plugin renders that frame as a `.multi-select` element around your `<select>`: set the tokens with a rule on `.multi-select`, because a `style` attribute on the `<select>` does not reach the frame. The selected chips add two of their own:

```scss
$multi-select-tokens: defaults(
  (
    --cui-multi-select-selection-chips-gap: .25rem,
    --cui-multi-select-selection-chips-padding-y: .25rem,
  ),
  $multi-select-tokens
);
```

The options panel is the shared combobox surface, which only sizes itself:

```scss
$combobox-tokens: defaults(
  (
    --cui-combobox-popup-min-width: var(--cui-anchor-width, 100%),
  ),
  $combobox-tokens
);
```

While the panel is open, the plugin writes the width of the field on it as `--cui-anchor-width`, so the panel is never narrower than its field. That property is not a token and keeps its `--cui-` name under a custom `$prefix`; a panel without it, such as one you render statically, takes `100%` of its containing block. A value you set on the token replaces the field width as the floor, so keep `--cui-anchor-width` in it. For example, to make the panel at least `20rem` wide on a screen that has room for it, and never narrower than the field:

```css
.combobox-popup {
  --cui-combobox-popup-min-width: max(var(--cui-anchor-width, 100%), min(20rem, 100vw - 2rem));
}
```

Its surface, border, shadow, stacking and fade come from the `.popup` tokens it shares with the pickers. `.popup` declares them itself, so set them on `.combobox-popup` or on `.popup`; a value set on an ancestor or on `:root` does not reach it.

```scss
$popup-tokens: () !default;
$popup-tokens: defaults(
  (
    --cui-popup-zindex: var(--cui-z-dropdown),
    --cui-popup-bg: var(--cui-bg-body),
    --cui-popup-border-width: var(--cui-border-width),
    --cui-popup-border-color: var(--cui-border-color),
    --cui-popup-border-radius: var(--cui-radius-7),
    --cui-popup-box-shadow: var(--cui-box-shadow),
    --cui-popup-transition-duration: .15s,
    --cui-popup-transition-timing: var(--cui-transition-timing-overlay),
  ),
  $popup-tokens
);
```

Everything inside it — options, section labels, checkbox indicators and the select all button — is a [List box](https://coreui.io/bootstrap/docs/components/list-box/) and takes its `--cui-list-box-*` variables. `.list-box` declares them itself, so a value set on `.combobox-popup` or on `:root` does not reach it: set them with a rule on `.combobox-popup .list-box`, which covers the panels of Combobox, Autocomplete and Multi Select alike.

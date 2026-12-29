# Vue Chip Filter Component

> Vue Chip Filter component for CoreUI lets users choose one or more values from a fixed list of filter chips, with keyboard support and form integration.

## Overview

The CoreUI **Vue Chip Filter component** lets users choose from a fixed list of filter chips. Each selected chip shows a check icon. Use it for filter chips and choice chips, in a page or in a form.

To display labels use a [Chip Set](https://coreui.io/vue/docs/components/chip-set/), and to let users type values use a [Chip Input](https://coreui.io/vue/docs/forms/chip-input/).

## Basic example

Pass a `chips` array and bind the selected values with `v-model`. Each item is a string or an object with a `value`, an optional `label`, and any `CChip` props.

```html
<template>
  <CChipFilter v-model="selected" aria-label="Departments" :chips="chips" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipFilter } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const selected = ref(['Development', 'Sales'])
</script>
```

You can also place `CChip` in the default slot, each with a `value`:

```vue
<CChipFilter v-model="selected">
  <CChip value="design">Design</CChip>
  <CChip value="sales">Sales</CChip>
</CChipFilter>
```

## Single selection

Use `selection-mode="single"` to allow one selected chip at a time. Selecting a chip deselects its siblings, and clicking the selected chip clears it.

```html
<template>
  <CChipFilter v-model="selected" aria-label="Size" selection-mode="single" :chips="chips" />
</template>

<script setup>
import { ref } from 'vue'
import { CChipFilter } from '@coreui/vue'

const chips = ['Small', 'Medium', 'Large']
const selected = ref(['Small'])
</script>
```

## Check icon

A selected chip always shows a check, so the state does not depend on color alone. Replace it with the `selected-icon` prop.

## Form integration

The selected values travel in a hidden `<select multiple>`, one entry per selected chip as a native `<select multiple>` posts them, which takes part in standard form submission once `name` is provided; read them with `formData.getAll(name)` or as a list on the server. With nothing selected nothing is posted under the name. `required` blocks the submit while nothing is selected, and a form reset restores the selection the component started with. Use `validation-state` and the feedback props as on any other field. An error a validation reports for the hidden field shows in the forms where the [other form fields](https://coreui.io/vue/docs/forms/chip-input/#validation) show it. A given state stays until you change it; to clear it when the user changes the selection, set it to `undefined` in the `update:modelValue` handler. A native reset that changes the selection emits `update:modelValue` too, so a handler that clears the state there also clears it on a native reset.

```html
<template>
  <CForm
    novalidate
    validate
    @submit.prevent="submitted = new FormData($event.target).get('departments')"
  >
    <CChipFilter
      label="Departments"
      name="departments"
      required
      feedback-invalid="Choose at least one department."
      :chips="chips"
    />
    <CButton class="mt-3" color="primary" type="submit">Submit</CButton>
    <p class="fg-2 small mt-2">Submitted: {{ submitted || 'Nothing yet' }}</p>
  </CForm>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CChipFilter, CForm } from '@coreui/vue'

const chips = ['Design', 'Development', 'Marketing', 'Sales']
const submitted = ref('')
</script>
```

A value that is no longer on the list is not submitted and leaves the selection with the next change.

Set `disabled` to disable the filter; the selection stays. Inside a disabled [`<CFieldset>`](https://coreui.io/vue/docs/forms/fieldset/) the filter is disabled with it and follows it when it is enabled or disabled later. Inside a plain `<fieldset disabled>` the chips keep their place in the tab order, and the filter reads the fieldset when a chip takes the focus, announces itself as disabled and does not change the selection. Use `<CFieldset>` to have it disabled from the first render.

## Events

`@change` fires once per change with the selected values, including when a whole range or every chip is selected at once.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CChipFilter /&gt;](./api/#cchipfilter)
- [&lt;CChip /&gt;](https://coreui.io/vue/docs/components/chip/api/#cchip)

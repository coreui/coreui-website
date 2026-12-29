# Vue Fieldset

> A native fieldset that passes its disabled state to the CoreUI form components inside it, including those rendered in a teleport, while controls in its legend stay enabled.

`<CFieldset>` renders a native `<fieldset>` and tells the CoreUI form components inside it whether it is disabled, so date fields, pickers and multi selects are disabled with the native inputs around them.

```html
<template>
  <CFieldset disabled legend="Delivery">
    <CFormField class="mb-3">
      <CFormInput id="fieldsetAddress" label="Address" />
    </CFormField>
    <CFormField class="mb-3">
      <CDatePicker label="Delivery date" />
    </CFormField>
    <CFormField>
      <CMultiSelect label="Extras" :options="options" />
    </CFormField>
  </CFieldset>
</template>

<script setup>
import { CFieldset, CFormField, CFormInput } from '@coreui/vue'
import { CDatePicker, CMultiSelect } from '@coreui/vue-pro'

const options = [
  { label: 'Gift wrap', value: 'gift' },
  { label: 'Signature on delivery', value: 'signature' },
]
</script>
```

## How it works

- **Components that follow it**: `<CAutocomplete>`, `<CCheckbox>`, `<CChipFilter>`, `<CChipInput>`, `<CCombobox>`, `<CDateInput>`, `<CDatePicker>`, `<CDateRangeInput>`, `<CDateRangePicker>`, `<CFormCheck>`, `<CFormInput>`, `<CFormRange>`, `<CFormSelect>`, `<CFormSwitch>`, `<CFormTextarea>`, `<CMultiSelect>`, `<CNumberInput>`, `<COneTimePassword>`, `<CPasswordInput>`, `<CRadio>`, `<CRangeSlider>`, `<CRating>`, `<CSwitch>`, `<CTimeInput>` and `<CTimePicker>`. `<CListBox>` and `<CTransfer>` do not follow it yet.
- **Native controls** inside the fieldset are disabled by the browser, as in any `<fieldset disabled>`, and leave the submitted data.
- **CoreUI form components** read the fieldset's state while rendering: a date field, or a multi select whose combobox is not a native control, leaves the tab order, announces itself as disabled and refuses input, a picker closes its popup, and toggling `disabled` later updates them.
- **Teleports**: a CoreUI form component rendered in a teleport, for example in a modal opened from the fieldset, still reads the fieldset it is declared in. A plain `<input>` in that teleport is not inside the `<fieldset>` element, so the browser does not disable it; give it `disabled` yourself.
- **Nested fieldsets**: a disabled outer `<CFieldset>` disables everything in an inner one, its legend included.

A plain `<fieldset disabled>` disables only native controls. The date fields, a multi select without `search`, and the chips of a chip input or a chip filter find out when they take the focus or receive input, so they stay in the tab order, and a panel that is already open, or that the page opens with `show`, is not closed. Use `<CFieldset>` when the form holds CoreUI form components.

## Legend

The `legend` prop, or the `legend` slot for markup, renders a `<legend>` as the first child of the fieldset. Controls in it stay enabled when the fieldset is disabled, as the browser does for native controls, so a switch in the legend can turn the fieldset on and off. A `<legend>` written in the default slot is still the fieldset's first legend for the browser, but CoreUI components in it read the fieldset as disabled; use the prop or the slot instead.

```html
<template>
  <CFieldset :disabled="!scheduled">
    <template #legend>
      <CSwitch id="fieldsetScheduled" v-model="scheduled" label="Schedule the delivery" />
    </template>
    <CFormField class="mb-3">
      <CDatePicker label="Date" />
    </CFormField>
    <CFormField>
      <CTimePicker label="Time" />
    </CFormField>
  </CFieldset>
</template>

<script setup>
import { ref } from 'vue'
import { CFieldset, CFormField, CSwitch } from '@coreui/vue'
import { CDatePicker, CTimePicker } from '@coreui/vue-pro'

const scheduled = ref(false)
</script>
```

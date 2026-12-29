# React Fieldset

> A native fieldset that passes its disabled state to the CoreUI form components inside it, including those rendered in a portal, while controls in its legend stay enabled.

`<CFieldset>` renders a native `<fieldset>` and tells the CoreUI form components inside it whether it is disabled, so date fields, pickers and multi selects are disabled with the native inputs around them.

```html
import React from 'react'
import { CFieldset, CFormField, CFormInput } from '@coreui/react'
import { CDatePicker, CMultiSelect } from '@coreui/react-pro'

export const FieldsetExample = () => {
  return (
    <CFieldset disabled legend="Delivery">
      <CFormField className="mb-3">
        <CFormInput id="fieldsetAddress" label="Address" />
      </CFormField>
      <CFormField className="mb-3">
        <CDatePicker label="Delivery date" />
      </CFormField>
      <CFormField>
        <CMultiSelect
          label="Extras"
          options={[
            { label: 'Gift wrap', value: 'gift' },
            { label: 'Signature on delivery', value: 'signature' },
          ]}
        />
      </CFormField>
    </CFieldset>
  )
}
```

## How it works

- **Components that follow it**: `<CAutocomplete>`, `<CCheckbox>`, `<CChipFilter>`, `<CChipInput>`, `<CCombobox>`, `<CDateInput>`, `<CDatePicker>`, `<CDateRangeInput>`, `<CDateRangePicker>`, `<CFormCheck>`, `<CFormInput>`, `<CFormRange>`, `<CFormSelect>`, `<CFormSwitch>`, `<CFormTextarea>`, `<CMultiSelect>`, `<CNumberInput>`, `<COneTimePassword>`, `<CPasswordInput>`, `<CRadio>`, `<CRangeSlider>`, `<CRating>`, `<CSwitch>`, `<CTimeInput>` and `<CTimePicker>`. `<CListBox>` and `<CTransfer>` do not follow it yet.
- **Native controls** inside the fieldset are disabled by the browser, as in any `<fieldset disabled>`, and leave the submitted data.
- **CoreUI form components** read the fieldset's state while rendering: a date field, or a multi select whose combobox is not a native control, leaves the tab order, announces itself as disabled and refuses input, a picker closes its popup, and toggling `disabled` later updates them.
- **Portals**: a CoreUI form component rendered in a portal, for example in a modal opened from the fieldset, still reads the fieldset it is declared in. A plain `<input>` in that portal is not inside the `<fieldset>` element, so the browser does not disable it; give it `disabled` yourself.
- **Nested fieldsets**: a disabled outer `<CFieldset>` disables everything in an inner one, its legend included.

A plain `<fieldset disabled>` disables only native controls. The date fields, a multi select without `search`, and the chips of a chip input or a chip filter find out when they take the focus or receive input, so they stay in the tab order, and a panel that is already open, or that the page opens with `defaultShow`, is not closed. Use `<CFieldset>` when the form holds CoreUI form components.

## Legend

The `legend` prop renders a `<legend>` as the first child of the fieldset. Controls in it stay enabled when the fieldset is disabled, as the browser does for native controls, so a switch in the legend can turn the fieldset on and off. A `<legend>` written as a child is still the fieldset's first legend for the browser, but CoreUI components in it read the fieldset as disabled; use the prop instead.

```html
import React, { useState } from 'react'
import { CFieldset, CFormField, CSwitch } from '@coreui/react'
import { CDatePicker, CTimePicker } from '@coreui/react-pro'

export const FieldsetLegendExample = () => {
  const [scheduled, setScheduled] = useState(false)

  return (
    <CFieldset
      disabled={!scheduled}
      legend={
        <CSwitch
          checked={scheduled}
          id="fieldsetScheduled"
          label="Schedule the delivery"
          onChange={(event) => setScheduled(event.target.checked)}
        />
      }
    >
      <CFormField className="mb-3">
        <CDatePicker label="Date" />
      </CFormField>
      <CFormField>
        <CTimePicker label="Time" />
      </CFormField>
    </CFieldset>
  )
}
```

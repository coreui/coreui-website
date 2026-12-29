# React Chip Filter Component

> React Chip Filter component lets people choose one or many values from a list of chips, as an accessible list box and a form field.

## Overview

The CoreUI **React Chip Filter component** presents a defined list of options as chips and lets people choose one or many of them. Each selected chip shows a check icon. Use it for filter chips and choice chips.

- Single or multiple selection through `selectionMode`.
- Arrow-key navigation with `Home`/`End`, `Shift` + arrow and `Ctrl`/`Cmd` + `A` to extend the selection.
- Form integration through a hidden field the browser validates, submitted when `name` is provided.

A filter chip cannot be removed. For chips people remove, use [`CChipSet`](https://coreui.io/react/docs/components/chip-set/); for values people type, use [`CChipInput`](https://coreui.io/react/docs/forms/chip-input/).

## Basic example

Pass the options as `chips` or as `CChip` children, and the starting selection as `defaultValue`.

```html
import React from 'react'
import { CChipFilter } from '@coreui/react-pro'

export const ChipFilterExample = () => {
  return (
    <CChipFilter
      aria-label="Departments"
      chips={['Design', 'Development', 'Marketing', 'Sales']}
      defaultValue={['Development', 'Sales']}
    />
  )
}
```

## Single selection

Use `selectionMode="single"` to allow one selected chip at a time. Clicking the selected chip clears it.

```html
import React from 'react'
import { CChipFilter } from '@coreui/react-pro'

export const ChipFilterSingleExample = () => {
  return (
    <CChipFilter
      aria-label="Size"
      chips={['Small', 'Medium', 'Large']}
      defaultValue={['Small']}
      selectionMode="single"
    />
  )
}
```

## Selected icon

Selected chips always show a check icon, so the selection does not rely on color alone. Replace it with the `selectedIcon` prop.

## Controlled and uncontrolled

Pass `value` and `onChange` to control the selection, or `defaultValue` to let the component own it. `onChange` fires once per change, also for `Ctrl`/`Cmd` + `A` and a range, and not at all when the selection stays the same. A value that is no longer in the list is left out of the next change and of the submitted field.

```html
import React, { useState } from 'react'
import { CChipFilter } from '@coreui/react-pro'

export const ChipFilterControlledExample = () => {
  const [value, setValue] = useState(['Apple'])

  return (
    <>
      <CChipFilter
        aria-label="Fruit"
        chips={['Apple', 'Banana', 'Cherry']}
        value={value}
        onChange={setValue}
      />
      <p className="form-text mt-3 mb-0">Selected: {value.join(', ') || 'None'}</p>
    </>
  )
}
```

## With form field

Give the component a `name` to submit the selected values, one entry per selected chip as a native `<select multiple>` posts them; read them with `formData.getAll(name)` or as a list on the server. With nothing selected nothing is posted under the name. Use `required`, `validationState` and the feedback props as on any other field. An error a validation reports for the hidden field shows in the forms where the [other form fields](https://coreui.io/react/docs/forms/chip-input/#validation) show it. A given state stays until you change it; to clear it when the user changes the selection, set it to `undefined` in `onChange`. A form reset returns to the starting selection, without the options that are no longer in the list.

Set `disabled` to disable the filter; the selection stays. Inside a disabled [`<CFieldset>`](https://coreui.io/react/docs/forms/fieldset/) the filter is disabled with it and follows it when it is enabled or disabled later. Inside a plain `<fieldset disabled>` the chips keep their place in the tab order, and the filter reads the fieldset when a chip takes the focus, announces itself as disabled and does not change the selection. Use `<CFieldset>` to have it disabled from the first render.

```html
import React from 'react'
import { CButton, CChipFilter, CForm } from '@coreui/react-pro'

export const ChipFilterFormExample = () => {
  return (
    <CForm className="row g-4" noValidate validate>
      <div className="col-12">
        <CChipFilter
          chips={['Email', 'Phone', 'Chat']}
          feedbackInvalid="Choose at least one way to reach you."
          id="contactChannels"
          label="Contact channels"
          name="channels"
          required
        />
      </div>
      <div className="col-12 d-flex gap-2">
        <CButton theme="primary" type="submit">
          Submit
        </CButton>
        <CButton theme="primary" type="reset" variant="outline">
          Reset
        </CButton>
      </div>
    </CForm>
  )
}
```

## Accessibility

- The component is a horizontal `role="listbox"` of `role="option"` chips with `aria-selected`, and `aria-multiselectable` in multiple mode.
- Name the list with `label`, `aria-label` or `aria-labelledby`.
- `required` and an invalid state appear on the list as `aria-required` and `aria-invalid`, and the feedback is tied to it through `aria-describedby`. A failed submit moves focus to the chip that is the list's tab stop, or to the list when no chip can take focus.
- While the state is invalid, every chip that is not disabled ties the feedback through its own `aria-describedby` too, next to any description it has, so a screen reader reads the error with the chip focus lands on. A `validationState` you give stays on the chips until you change it, so the message is read on every chip the user moves to.

The full treatment is on the [accessibility](./accessibility/) page.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CChipFilter /&gt;](./api/#cchipfilter)
- [&lt;CChip /&gt;](https://coreui.io/react/docs/components/chip/api/#cchip)

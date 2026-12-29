# React Form Libraries

> Use CoreUI for React form components with React Hook Form: pass the value, show the error and let the library focus the first invalid field.

## React Hook Form

Install [React Hook Form](https://react-hook-form.com/) first.

```bash tab={"label":"Npm"}
npm install react-hook-form
```

```bash tab={"label":"Yarn"}
yarn add react-hook-form
```

Pass `register()` to a component that renders one native field, such as `CFormInput`, and wrap the others in a `Controller`. The library keeps the value and the rules: set `noValidate` on the form, so the browser does not refuse the submit first, and give each component the verdict with `validationState` and the message with `feedbackInvalid`. `CFormRange` has neither prop, and `CFormSwitch`, `CRating` and `CRangeSlider` have no `feedbackInvalid`. `required` tells a screen reader that the field has to be filled.

A date or time component passes a date it refuses, outside `minDate` and `maxDate` or among `disabledDates`, to its change callback as well, with the reason as the third argument, so a `required` rule lets it through. Give the library a rule that reads that argument, or check `form.checkValidity()`, which is `false` while a component holds such a date.

React Hook Form moves the focus to the first invalid field after the function passed second to `handleSubmit()`, which runs when the library refuses the submit. When the focus is already in that field, it does not move and a screen reader does not read the error, so the example announces the error with `announce()`. Submit the empty form to see the focus move to it.

```html
import React from 'react'
import { Controller, type FieldErrors, useForm } from 'react-hook-form'
import { announce, CButton, CDatePicker, CFormInput, CMultiSelect } from '@coreui/react-pro'

const skills = [
  { value: 'css', label: 'CSS' },
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
]

interface Values {
  name: string
  skills: (string | number)[]
  start: Date | null
}

export const ReactHookFormExample = () => {
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<Values>({ defaultValues: { name: '', skills: [], start: null } })

  const onInvalid = (invalid: FieldErrors<Values>) => {
    const first = (['name', 'skills', 'start'] as const).find((name) => invalid[name])
    const focused = document.activeElement

    setTimeout(() => {
      if (first && document.activeElement === focused) {
        announce(invalid[first]?.message ?? '')
      }
    })
  }

  return (
    <form
      className="vstack gap-3"
      noValidate
      onSubmit={handleSubmit((values) => alert(JSON.stringify(values)), onInvalid)}
    >
      <CFormInput
        {...register('name', { required: 'Enter your name.' })}
        feedbackInvalid={errors.name?.message}
        id="hookFormName"
        label="Name"
        required
        validationState={errors.name && 'invalid'}
      />
      <Controller
        control={control}
        name="skills"
        rules={{ validate: (value) => value.length > 0 || 'Choose at least one skill.' }}
        render={({ field, fieldState }) => (
          <CMultiSelect
            feedbackInvalid={fieldState.error?.message}
            label="Skills"
            onChange={(selected) => field.onChange(selected.map(({ value }) => value))}
            options={skills}
            ref={field.ref}
            required
            validationState={fieldState.error && 'invalid'}
            value={field.value}
          />
        )}
      />
      <Controller
        control={control}
        name="start"
        rules={{ required: 'Choose a start date.' }}
        render={({ field, fieldState }) => (
          <CDatePicker
            date={field.value}
            feedbackInvalid={fieldState.error?.message}
            label="Start date"
            onDateChange={field.onChange}
            ref={field.ref}
            required
            validationState={fieldState.error && 'invalid'}
          />
        )}
      />
      <div>
        <CButton theme="primary" type="submit">
          Send
        </CButton>
      </div>
    </form>
  )
}
```

## Focus

React Hook Form calls `focus()` on the `ref` of the first invalid field. Where the `ref` of a component is its outer element, `focus()` on it moves the focus to the element the user works in:

- the text field of `CAutocomplete`, `CChipInput` and `CMultiSelect`, or the whole `CMultiSelect` with `search={false}`,
- the first empty section of `CDateInput`, `CTimeInput`, `CDatePicker`, `CTimePicker`, `CDateRangeInput` and `CDateRangePicker`, or the first section when none is empty; in a range, those of the first date that is invalid, such as a required date that is missing or an end before the start, else of the first date that is missing,
- the chip `Tab` reaches in `CChipFilter`,
- the checked item of `CRating`, or the first one,
- the first handle of `CRangeSlider`.

A disabled component does not take the focus, and a component that already holds it keeps it where it is. The open panel of a date or time picker is not part of the field: `focus()` moves the focus from the panel to the field.

With a library that does not move the focus, call `focus()` yourself when it refuses the submit:

```jsx
const dateRef = useRef(null)

const handleSubmit = (event) => {
  event.preventDefault()

  if (!event.currentTarget.checkValidity()) {
    dateRef.current.focus()
  }
}

return (
  <form noValidate onSubmit={handleSubmit}>
    <CDatePicker date={date} onDateChange={setDate} ref={dateRef} required />
  </form>
)
```

## Validation on blur

React Hook Form validates on submit by default. With `mode: 'onBlur'` or `'onTouched'` pass `field.onBlur` to the component. In `CAutocomplete`, `CChipFilter`, `CChipInput`, `CCombobox`, `CDateInput`, `CDateRangeInput`, `CMultiSelect`, `CTimeInput` and the pickers it fires once, when the user leaves the whole field, and not while the focus moves between its parts or into its open calendar or list.

With a calendar or list open, a click on an empty part of the page does not fire it, except in `CAutocomplete`. The error then shows when the user comes back to the field and leaves it, or on submit.

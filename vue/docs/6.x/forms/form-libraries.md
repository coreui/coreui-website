# Vue Form Libraries

> Use CoreUI for Vue form components with VeeValidate: bind the value, show the error and move the focus to the first invalid field.

## VeeValidate

Install [VeeValidate](https://vee-validate.logaretm.com/) first.

```bash tab={"label":"Npm"}
npm install vee-validate
```

```bash tab={"label":"Yarn"}
yarn add vee-validate
```

Bind each component to a field from `defineField()`: the value with `v-model` (`v-model:date` on `CDateInput` and `CDatePicker`, `v-model:start-date` and `v-model:end-date` on the range fields, `v-model:time` on `CTimeInput` and `CTimePicker`) and the props it returns with `v-bind`. The library keeps the value and the rules: set `novalidate` on the form, so the browser does not refuse the submit first, and give each component the verdict with `validation-state` and the message with `feedback-invalid`. `CFormRange` has neither prop, and `CFormSwitch`, `CRating` and `CRangeSlider` have no `feedback-invalid`. `required` tells a screen reader that the field has to be filled.

A date or time component passes a date it refuses, outside `min-date` and `max-date` or among `disabled-dates`, to `v-model` and to its change event as well, with the reason as the third argument of the change event, so a `required` rule lets it through. Give the library a rule that reads that argument, or check `form.checkValidity()`, which is `false` while a component holds such a date.

VeeValidate does not move the focus. Pass a second function to `handleSubmit()`, which runs when the library refuses the submit, and call `focus()` on the template ref of the first invalid field there. When the focus is already in that field, it does not move and a screen reader does not read the error, so the example announces the error with `announce()`. Submit the empty form to see the focus move to it.

```html
<template>
  <form class="vstack gap-3" novalidate @submit="onSubmit">
    <CFormInput
      id="veeValidateName"
      ref="nameField"
      v-model="name"
      v-bind="nameProps"
      :feedback-invalid="errors.name"
      label="Name"
      required
      :validation-state="errors.name && 'invalid'"
    />
    <CAutocomplete
      ref="countryField"
      v-model="country"
      v-bind="countryProps"
      :feedback-invalid="errors.country"
      label="Country"
      :options="countries"
      required
      :validation-state="errors.country && 'invalid'"
    />
    <CMultiSelect
      ref="skillsField"
      v-model="skills"
      v-bind="skillsProps"
      :feedback-invalid="errors.skills"
      label="Skills"
      :options="skillOptions"
      required
      :validation-state="errors.skills && 'invalid'"
    />
    <CDatePicker
      ref="startField"
      v-model:date="start"
      v-bind="startProps"
      :feedback-invalid="errors.start"
      label="Start date"
      required
      :validation-state="errors.start && 'invalid'"
    />
    <div>
      <CButton theme="primary" type="submit">Send</CButton>
    </div>
  </form>
</template>

<script setup>
import { nextTick, ref } from 'vue'
import { useForm } from 'vee-validate'
import { CButton } from '@coreui/vue'
import { announce, CAutocomplete, CDatePicker, CFormInput, CMultiSelect } from '@coreui/vue-pro'

const countries = [
  { value: 'de', label: 'Germany' },
  { value: 'pl', label: 'Poland' },
  { value: 'us', label: 'United States' },
]
const skillOptions = [
  { value: 'css', label: 'CSS' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'vue', label: 'Vue' },
]

const { defineField, errors, handleSubmit } = useForm({
  initialValues: { name: '', country: null, skills: [], start: null },
  validationSchema: {
    name: (value) => Boolean(value) || 'Enter your name.',
    country: (value) => Boolean(value) || 'Choose a country.',
    skills: (value) => value.length > 0 || 'Choose at least one skill.',
    start: (value) => Boolean(value) || 'Choose a start date.',
  },
})

const [name, nameProps] = defineField('name')
const [country, countryProps] = defineField('country')
const [skills, skillsProps] = defineField('skills')
const [start, startProps] = defineField('start')

const nameField = ref(null)
const countryField = ref(null)
const skillsField = ref(null)
const startField = ref(null)

const onSubmit = handleSubmit(
  (values) => alert(JSON.stringify(values)),
  async ({ errors }) => {
    const fields = {
      name: nameField,
      country: countryField,
      skills: skillsField,
      start: startField,
    }
    const first = Object.keys(fields).find((name) => errors[name])
    const focused = document.activeElement

    await nextTick()
    fields[first]?.value?.focus()

    if (document.activeElement === focused) {
      announce(errors[first])
    }
  }
)
</script>
```

## Focus

The form components have a `focus()` method on their template ref. It moves the focus to the element the user works in:

- the field itself in `CFormInput`, `CFormTextarea`, `CFormSelect`, `CFormCheck`, `CFormSwitch`, `CFormRange`, `CNumberInput`, `CPasswordInput` and `COneTimePassword`, and the combobox of `CCombobox`,
- the text field of `CAutocomplete`, `CChipInput` and `CMultiSelect`, or the whole `CMultiSelect` with `:search="false"`,
- the first empty section of `CDateInput`, `CTimeInput`, `CDatePicker`, `CTimePicker`, `CDateRangeInput` and `CDateRangePicker`, or the first section when none is empty; in a range, those of the first date that is invalid, such as a required date that is missing or an end before the start, else of the first date that is missing,
- the chip `Tab` reaches in `CChipFilter`,
- the checked item of `CRating`, or the first one,
- the first handle of `CRangeSlider`.

A disabled component does not take the focus. When the focus is already inside one of the components from the second item on, it stays where it is. The open panel of a date or time picker is not part of the field: `focus()` moves the focus from the panel to the field. In TypeScript, type the template ref with `FocusableField`:

```vue
<template>
  <form novalidate @submit.prevent="handleSubmit">
    <CDatePicker ref="dateField" v-model:date="date" required />
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CDatePicker, type FocusableField } from '@coreui/vue-pro'

const date = ref<Date | null>(null)
const dateField = ref<FocusableField | null>(null)

const handleSubmit = (event: Event) => {
  if (!(event.currentTarget as HTMLFormElement).checkValidity()) {
    dateField.value?.focus()
  }
}
</script>
```

## Validation on blur

VeeValidate validates a field when its value changes and when the field emits `blur`, as long as the props from `defineField()` are bound with `v-bind`. `CAutocomplete`, `CChipFilter`, `CChipInput`, `CCombobox`, `CDateInput`, `CDateRangeInput`, `CMultiSelect`, `CTimeInput` and the pickers emit `blur` once, when the user leaves the whole field, and not while the focus moves between its parts or into its open calendar or list.

With a calendar or list open, a click on an empty part of the page does not emit it, except in `CAutocomplete`. The error then shows when the user comes back to the field and leaves it, or on submit.

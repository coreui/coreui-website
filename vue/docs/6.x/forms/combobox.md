# Vue Combobox Component

> A select-like control written as components: a form-control toggle next to a popup list box. CCombobox runs the open state, the selection, the keyboard and form submission, and leaves the content of every option to you.

## Overview

_Added in 6.0.0._

A combobox is a `.form-control` toggle button followed by a popup holding a [List box](https://coreui.io/vue/docs/components/list-box/). The toggle shows the current value and the list holds the choices; `<CCombobox>` keeps the two in step — it opens and closes the panel, positions it against the toggle, tracks the selection, runs the keyboard through `aria-activedescendant`, and submits the value through a hidden `<select>` the browser validates.

Everything inside the panel is List box markup, so an option is whatever you put in it: plain text, an icon, a two-line label with a description. The component never rewrites an option's content.

```html
<template>
  <CCombobox aria-label="Item" name="option" placeholder="Select an item…" style="max-width: 20rem">
    <CListBoxOption value="1">Option one</CListBoxOption>
    <CListBoxOption value="2">Option two</CListBoxOption>
    <CListBoxOption value="3">Option three</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

### When to use

<div class="table-responsive">

| Component | Use it for |
| --- | --- |
| Combobox | Picking from a list you wrote as components, with full control over what an option looks like. |
| [Autocomplete](https://coreui.io/vue/docs/forms/autocomplete/) | Typing to narrow a list, with hints and a free-text value. |
| [Multi Select](https://coreui.io/vue/docs/forms/multi-select/) | A native `<select>` enhanced in place, with chips, select-all and groups. |
| [List box](https://coreui.io/vue/docs/components/list-box/) | The list on its own, without a toggle or a panel. |

</div>

## Example

The options are `<CListBoxOption>` children, exactly as in a List box; every option carries its value in `value` and an option without one is worth its text. The component fills in the parts around them: the `.combobox-value` text, the caret, `type="button"`, `aria-haspopup` and `aria-expanded`.

### Placeholders

`placeholder` is the text the toggle shows while nothing is selected. It carries `.combobox-placeholder` while it stands for an empty value, so it can be dimmed without being confused for a choice.

```html
<template>
  <CCombobox
    aria-label="Country"
    name="country"
    placeholder="Pick a country…"
    style="max-width: 20rem"
  >
    <CListBoxOption value="us">United States</CListBoxOption>
    <CListBoxOption value="uk">United Kingdom</CListBoxOption>
    <CListBoxOption value="ca">Canada</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

### Pre-selected value

`value` sets the selection — the toggle reads its label from the first render — and the combobox manages it from there; a new value you pass later takes over again. Bind `v-model` instead to keep the selection yours: the component then renders what you pass and asks for every pick. Both take an array in `multiple` mode.

```html
<template>
  <CCombobox
    aria-label="Role"
    value="editor"
    name="role"
    placeholder="Choose a role…"
    style="max-width: 20rem"
  >
    <CListBoxOption value="admin">Admin</CListBoxOption>
    <CListBoxOption value="editor">Editor</CListBoxOption>
    <CListBoxOption value="viewer">Viewer</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

### Options from data

Pass `options` instead of children and every entry renders as a `<CListBoxOption>` showing its `label`. The `options` slot then replaces the content of each option, called with `option` and `index`; the option itself stays the combobox's.

```html
<template>
  <CCombobox
    aria-label="Country"
    :options="options"
    placeholder="Pick a country…"
    style="max-width: 20rem"
  />
</template>

<script setup>
import { CCombobox } from '@coreui/vue-pro'

const options = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
]
</script>
```

### Label and help text

`label` renders a `<label>` above the toggle and names it, and `text` puts help text below, which screen readers read as the description of the toggle.

```html
<template>
  <div style="max-width: 20rem">
    <CCombobox
      label="Country"
      name="country"
      :options="options"
      placeholder="Pick a country…"
      text="We ship to these three for now."
    />
  </div>
</template>

<script setup>
import { CCombobox } from '@coreui/vue-pro'

const options = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
]
</script>
```

### Floating label

Set `floating-label` to put the label inside the field. It stays floated above the value or the placeholder, as over a native `<select>`, and names the toggle too.

```html
<template>
  <CCombobox floating-label="Country" :options="options" placeholder="Pick a country…" />
</template>

<script setup>
import { CCombobox } from '@coreui/vue-pro'

const options = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
]
</script>
```

### With form field

Wrap the control in [`<CFormField>`](https://coreui.io/vue/docs/forms/field/) to lay it out with its label and description.

```html
<template>
  <CFormField style="max-width: 20rem">
    <CFormLabel for="exampleCombobox">Country</CFormLabel>
    <CCombobox id="exampleCombobox" name="country" placeholder="Pick a country…">
      <CListBoxOption value="us">United States</CListBoxOption>
      <CListBoxOption value="uk">United Kingdom</CListBoxOption>
      <CListBoxOption value="ca">Canada</CListBoxOption>
    </CCombobox>
    <CFormText>We ship to these three for now.</CFormText>
  </CFormField>
</template>

<script setup>
import { CCombobox, CFormField, CFormLabel, CFormText, CListBoxOption } from '@coreui/vue-pro'
</script>
```

## Custom content

An option is an ordinary element, so it takes whatever markup belongs there. The toggle shows its text: the `.list-box-option-label` when there is one, the option's own text otherwise — so an option with an icon and a description still reads as one word in the closed control.

### Icons

```html
<template>
  <CCombobox
    aria-label="Language"
    name="language"
    placeholder="Choose a language…"
    style="max-width: 20rem"
  >
    <CListBoxOption v-for="language in languages" :key="language.value" :value="language.value">
      <CIcon :icon="language.icon" />
      <span class="list-box-option-label">{{ language.label }}</span>
    </CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { cibJavascript, cibPython, cibRuby } from '@coreui/icons-pro'
import { CIcon } from '@coreui/icons-vue'
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'

const languages = [
  { icon: cibJavascript, label: 'JavaScript', value: 'js' },
  { icon: cibPython, label: 'Python', value: 'python' },
  { icon: cibRuby, label: 'Ruby', value: 'ruby' },
]
</script>
```

### Descriptions

`description` puts a second line under the label. The toggle shows the label alone.

```html
<template>
  <CCombobox aria-label="Plan" name="plan" placeholder="Choose a plan…" style="max-width: 20rem">
    <CListBoxOption description="Everything you need to start" value="starter">
      Starter
    </CListBoxOption>
    <CListBoxOption description="For growing teams" value="team">Team</CListBoxOption>
    <CListBoxOption description="Dedicated support and SLA" value="enterprise">
      Enterprise
    </CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

### Checkbox indicator

`indicator="checkbox"` draws a decorative checkbox in front of every option, so a multiple selection reads as a list of checkboxes.

```html
<template>
  <CCombobox
    aria-label="Skills"
    indicator="checkbox"
    multiple
    name="skills"
    placeholder="Select skills…"
    style="max-width: 20rem"
  >
    <CListBoxOption value="html">HTML</CListBoxOption>
    <CListBoxOption value="css">CSS</CListBoxOption>
    <CListBoxOption value="js">JavaScript</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

### All together

```html
<template>
  <CCombobox
    aria-label="Teammates"
    indicator="checkbox"
    multiple
    name="teammates"
    placeholder="Invite teammates…"
    style="max-width: 20rem"
  >
    <CListBoxOption
      v-for="member in members"
      :key="member.value"
      :description="member.description"
      :value="member.value"
    >
      <CIcon :icon="cilUser" />
      {{ member.label }}
    </CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { cilUser } from '@coreui/icons-pro'
import { CIcon } from '@coreui/icons-vue'
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'

const members = [
  { description: 'Design', label: 'Ada Lovelace', value: 'ada' },
  { description: 'Engineering', label: 'Alan Turing', value: 'alan' },
  { description: 'Support', label: 'Grace Hopper', value: 'grace' },
]
</script>
```

## Search

`search` puts the List box's own search field at the top of the panel and hides what does not match. Because a hidden option leaves the navigation, everything downstream follows: the arrows skip it and the empty state appears when nothing is left. The focus moves into the field when the panel opens, and `aria-activedescendant` moves there with it, so typing and choosing happen in one place. Changing the text shows the list from the top and clears the highlight, so `↓` starts from the first match and `Enter` picks nothing until an arrow highlights an option. `Enter` in the field never submits the form.

`searchPlaceholder` fills the field's placeholder and `ariaSearchLabel` its accessible name. When nothing matches, the list shows a row: `emptyLabel` sets its text (`'No results found'` by default), and an empty string leaves it out. The text is announced to screen readers once the open list has been empty for half a second.

```html
<template>
  <CCombobox
    aria-label="Country"
    name="country"
    placeholder="Select a country…"
    search
    style="max-width: 20rem"
  >
    <CListBoxOption value="us">United States</CListBoxOption>
    <CListBoxOption value="uk">United Kingdom</CListBoxOption>
    <CListBoxOption value="ca">Canada</CListBoxOption>
    <CListBoxOption value="au">Australia</CListBoxOption>
    <CListBoxOption value="de">Germany</CListBoxOption>
    <CListBoxOption value="fr">France</CListBoxOption>
    <CListBoxOption value="jp">Japan</CListBoxOption>
    <CListBoxOption value="br">Brazil</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

### Matching past the accents

`searchNormalize` compares both sides without their diacritics, so `zoe` finds `Zoë` and `oe` finds both. It normalizes to `NFD` and drops the combining diacritics, which leaves the labels themselves untouched — only the comparison changes.

```html
<template>
  <CCombobox
    aria-label="Name"
    placeholder="Find a name…"
    search
    search-normalize
    style="max-width: 20rem"
  >
    <CListBoxOption value="zoe">Zoë</CListBoxOption>
    <CListBoxOption value="renee">Renée</CListBoxOption>
    <CListBoxOption value="joao">João</CListBoxOption>
    <CListBoxOption value="ana">Ana</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

### External search

`search="external"` builds the same field and filters nothing. Every keystroke fires `search` with the query, and you answer with a new `options` array — the list shows what you hand it, so the query is yours to interpret. When the answer takes a request, set `loading` until it is in: an empty list then shows and announces the loading text instead of "No results found".

```html
<template>
  <CCombobox
    aria-label="Users"
    :loading="loading"
    :options="options"
    placeholder="Search users…"
    search="external"
    search-placeholder="Search users"
    style="max-width: 20rem"
    @search="onSearch"
  />
</template>

<script setup>
import { ref } from 'vue'
import { CCombobox } from '@coreui/vue-pro'

const loading = ref(false)
const options = ref([])

let timer

const loadUsers = async (query) => {
  loading.value = true

  try {
    const response = await fetch(
      `https://apitest.coreui.io/demos/users?first_name=${query}&limit=10`
    )
    const users = await response.json()

    options.value = users.records.map((user) => ({
      label: `${user.first_name} ${user.last_name}`,
      value: String(user.id),
    }))
  } finally {
    loading.value = false
  }
}

const onSearch = (query) => {
  clearTimeout(timer)
  timer = setTimeout(() => loadUsers(query), 300)
}

loadUsers('')
</script>
```

## Loading options

Set `loading` while you fetch the options, for example from the `show` event. The panel shows a row with a spinner and `loadingLabel` below the options and announces it, and the options it already shows can still be picked. The panel opens on the selected option, or on the option the opening key points at, as soon as that option is listed, so options that arrive after the panel opened still start on the value. An arrow, a letter, a click on an option or a query the user gives before that keeps what they did.

```html
<template>
  <CCombobox
    aria-label="Country"
    :loading="loading"
    :options="options"
    placeholder="Select a country…"
    style="max-width: 20rem"
    @show="loadCountries"
  />
</template>

<script setup>
import { ref } from 'vue'
import { CCombobox } from '@coreui/vue-pro'

const countries = [
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
  { label: 'Australia', value: 'au' },
  { label: 'Germany', value: 'de' },
]

const loading = ref(false)
const options = ref([])

const loadCountries = () => {
  loading.value = true
  setTimeout(() => {
    options.value = countries
    loading.value = false
  }, 1000)
}
</script>
```

## Groups

Group options in a `<CListBoxSection>` and name it with `label`. The section carries `role="group"` and is announced with its name. A section whose options are all filtered out is hidden with its label.

```html
<template>
  <CCombobox
    aria-label="Language"
    name="language"
    placeholder="Select a language…"
    style="max-width: 20rem"
  >
    <CListBoxSection label="Frontend">
      <CListBoxOption value="html">HTML</CListBoxOption>
      <CListBoxOption value="css">CSS</CListBoxOption>
      <CListBoxOption value="js">JavaScript</CListBoxOption>
    </CListBoxSection>
    <CListBoxSection label="Backend">
      <CListBoxOption value="python">Python</CListBoxOption>
      <CListBoxOption value="ruby">Ruby</CListBoxOption>
      <CListBoxOption value="go">Go</CListBoxOption>
    </CListBoxSection>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption, CListBoxSection } from '@coreui/vue-pro'
</script>
```

## Multiple select

`multiple` toggles options instead of replacing the selection, and the panel stays open so several picks cost one opening. The toggle shows the one label while a single option is selected and `selectedLabel` past that — a function of the count and the number of options, or a string in which `{count}` and `{total}` are replaced. `selectionLimit` caps how many can be taken at once, and the `selectionLimit` event reports the limit together with the value it turned down.

```html
<template>
  <CCombobox
    aria-label="Skills"
    indicator="checkbox"
    multiple
    name="skills"
    placeholder="Select skills…"
    selected-label="{count} selected"
    style="max-width: 20rem"
  >
    <CListBoxOption value="html">HTML</CListBoxOption>
    <CListBoxOption value="css">CSS</CListBoxOption>
    <CListBoxOption value="js">JavaScript</CListBoxOption>
    <CListBoxOption value="python">Python</CListBoxOption>
    <CListBoxOption value="ruby">Ruby</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

## Sizing

The toggle carries `.form-control`, so `size` reaches it unchanged and it stands exactly as tall as a text input of the same size.

```html
<template>
  <CCombobox
    aria-label="Small"
    class="mb-4"
    placeholder="Small select…"
    size="sm"
    style="max-width: 20rem"
  >
    <CListBoxOption value="1">Option one</CListBoxOption>
    <CListBoxOption value="2">Option two</CListBoxOption>
  </CCombobox>
  <CCombobox
    aria-label="Default"
    class="mb-4"
    placeholder="Default select…"
    style="max-width: 20rem"
  >
    <CListBoxOption value="1">Option one</CListBoxOption>
    <CListBoxOption value="2">Option two</CListBoxOption>
  </CCombobox>
  <CCombobox aria-label="Large" placeholder="Large select…" size="lg" style="max-width: 20rem">
    <CListBoxOption value="1">Option one</CListBoxOption>
    <CListBoxOption value="2">Option two</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

## Disabled

`disabled` turns the whole control off — the panel never opens and the list box is disabled with it. A single option opts out with `disabled` on `<CListBoxOption>`, which takes it out of the keyboard order and out of every selection the user makes, and `disabled` on `<CListBoxSection>` does that for every option in it. A `value` or `v-model` naming a disabled option still selects it, as a native select does.

```html
<template>
  <CCombobox
    aria-label="Disabled"
    class="mb-4"
    disabled
    placeholder="Cannot interact…"
    style="max-width: 20rem"
  >
    <CListBoxOption value="1">Option one</CListBoxOption>
    <CListBoxOption value="2">Option two</CListBoxOption>
  </CCombobox>
  <CCombobox aria-label="Availability" placeholder="Select an option…" style="max-width: 20rem">
    <CListBoxOption value="1">Available</CListBoxOption>
    <CListBoxOption disabled value="2">Unavailable</CListBoxOption>
    <CListBoxOption value="3">Available</CListBoxOption>
  </CCombobox>
</template>

<script setup>
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'
</script>
```

## Controlled value

`v-model` hands the selection to you: the component renders what you pass and asks for every pick through `update:modelValue`, with `change` alongside. `v-model:show` does the same for the panel. A native reset of the form puts back the value the combobox started with; a bound one asks for it and keeps showing your value until you take it.

```html
<template>
  <CCombobox
    v-model="value"
    aria-label="Country"
    placeholder="Pick a country…"
    style="max-width: 20rem"
  >
    <CListBoxOption value="us">United States</CListBoxOption>
    <CListBoxOption value="uk">United Kingdom</CListBoxOption>
    <CListBoxOption value="ca">Canada</CListBoxOption>
  </CCombobox>
  <div class="mt-4">Selected: {{ value ?? 'nothing' }}</div>
</template>

<script setup>
import { ref } from 'vue'
import { CCombobox, CListBoxOption } from '@coreui/vue-pro'

const value = ref(null)
</script>
```

## Form submission

The component renders a hidden `<select class="combobox-select">` right after the toggle and keeps its selected options in step with the selection, so a combobox posts like a `<select>`, and like a `<select multiple>` in `multiple` mode: one key per value, `country=us&country=ca`. Set `name` to submit it; without a name the combobox is not submitted with the form. With nothing selected a single combobox posts `country=` and a `multiple` one posts nothing, as the native selects do. The select carries `.input-group-ignore`, so a toggle in an input group keeps its corners. A disabled combobox is not submitted, like any disabled field.

```html
<!-- What you write -->
<CCombobox name="country">…</CCombobox>

<!-- What the component renders after the toggle -->
<select class="combobox-select input-group-ignore" name="country" tabindex="-1" aria-hidden="true">
  <option value="us" selected>us</option>
</select>
```

## Validation

The hidden `<select>` takes part in the browser's validation, so `required` blocks the submit while nothing is selected. When a validation reports it, the component lays it along the start of the toggle, so the browser shows its message under the combobox, and the focus it gets goes to the toggle. The state shows on the toggle as the `.is-*` class, and the message after it is added to the toggle's `aria-describedby`. The messages come from the `feedback`, `feedback-invalid` and `feedback-valid` props, and the last two also from the slots of the same names.

```html
<template>
  <CForm class="row g-4" novalidate validate>
    <div class="col-md-6">
      <CFormLabel for="validationCountry">Country (required)</CFormLabel>
      <CCombobox
        id="validationCountry"
        feedback-invalid="Pick a country."
        name="country"
        placeholder="Pick a country…"
        required
      >
        <CListBoxOption value="us">United States</CListBoxOption>
        <CListBoxOption value="uk">United Kingdom</CListBoxOption>
        <CListBoxOption value="ca">Canada</CListBoxOption>
      </CCombobox>
    </div>
    <div class="col-md-6">
      <CFormLabel for="validationRole">Role</CFormLabel>
      <CCombobox
        id="validationRole"
        :validation-state="roleState"
        value="admin"
        feedback="This project already has an admin."
        name="role"
        @update:model-value="roleState = undefined"
      >
        <CListBoxOption value="admin">Admin</CListBoxOption>
        <CListBoxOption value="editor">Editor</CListBoxOption>
      </CCombobox>
    </div>
    <div class="col-12">
      <CButton theme="primary" type="submit">Submit</CButton>
    </div>
  </CForm>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CCombobox, CForm, CFormLabel, CListBoxOption } from '@coreui/vue-pro'

const roleState = ref('invalid')
</script>
```

The state comes from three places, in this order:

- `validationState`: `'valid'`, `'invalid'` or a state you added to `$validation-states`. While it is set, the component draws it instead of what the browser reports. A given state does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the hidden select that carries the value, `form.elements[name]`, as [Form components](https://coreui.io/vue/docs/forms/validation/#form-components) shows.
- A validation that reports the hidden select invalid: a submit, `checkValidity()` or `reportValidity()`, which [`CForm`](https://coreui.io/vue/docs/forms/validation/) calls as well. From then on the toggle shows it invalid whenever the value is invalid, until the form is reset, and the message after the toggle shows. This holds in a `<CForm validate>` or another form with `data-coreui-validate`, and outside a form; in any other form the combobox shows what a native field shows after a blocked submit, the browser's message and the focus, see [Form components](https://coreui.io/vue/docs/forms/validation/#form-components).
- In a form with `validate`, the `:user-invalid` state of the hidden select, and with `validate="valid"` also its `:user-valid` state.

A state you give stays until you change it: the user's picks, a native form reset and a change your code makes through `v-model` or `value` keep it. Every pick of a different value emits `update:modelValue`; to clear the state then, set it to `undefined` in that handler, as the second field above does, and clear a validity you set with `setCustomValidity()` in the same handler. A native reset of the form puts back the value the combobox started with, and asks a bound `v-model` for it. A native reset that changes the value emits `update:modelValue` too, so a handler that clears the state there also clears it on a native reset.

The toggle carries `aria-invalid="true"` while the state is `'invalid'`, and `aria-required="true"` when `required` is set, so a screen reader announces both together with the message in its description.

## Accessibility

The toggle is a `<button>` with `role="combobox"`, `aria-haspopup="listbox"` and `aria-expanded`, so a screen reader announces it as a combobox and reads what the toggle shows as its value: the selected option, the count in `multiple` mode, or the placeholder while nothing is selected. A combobox does not take its name from its text, so name it with `label` or `floating-label`, a `<CFormLabel for>`, an `aria-label` or an `aria-labelledby`; without one it has no name. Tests that find the toggle by the `button` role find it by the `combobox` role. The panel is a [List box](https://coreui.io/vue/docs/components/list-box/), so `role="listbox"` sits on the options element and `role="option"` on every option, with `aria-selected` kept in step with the selection.

The focus never enters the list. It stays on the toggle, or on the search field when there is one, and the highlighted option is reported through `aria-activedescendant` on whichever of the two holds it. However the panel opens, from a key, a click or the `show` prop, the highlight starts on the selected option, or in `multiple` mode on the first selected option in the order of the list. A selected option that is disabled or hidden is skipped. Without a selection, an arrow, `Enter` or `Space` that opens the panel starts the highlight on the first option, or on the last one for `↑`, and a click starts it on none. A typed character opens the panel on the next option whose label starts with it; a character that matches nothing leaves the highlight where a click would. Characters typed right after it continue the search. With `Ctrl` or `Meta` held, none of these keys opens the panel. Opening the panel never changes the value. When the highlighted option is outside the visible part of the list, the list scrolls to it; the page does not.

| Key | Action |
| --- | --- |
| `↓` / `↑` | Open the panel; once it is open, move the highlight to the next/previous option |
| `Enter` / `Space` | Open the panel; once it is open, select the highlighted option. During a typed search, `Space` continues the search when an option starts with the typed text and a space. |
| `F4` | Open the panel; with a modifier held, the key stays with the browser |
| `Home` / `End` | Once the panel is open, move the highlight to the first/last option; the search field keeps them for the caret |
| `A` – `Z` | Open the panel on, or move the highlight to, the next option whose label starts with what you typed; with a search field, type in the field once the panel is open. Repeating a letter moves through the options that start with it, unless an option starts with the repeated letters. A letter without an accent also finds a label whose accent can be removed, so `e` finds "Éric"; a letter like `ł` matches only as typed. |
| `Escape` | Close the panel and return the focus to the toggle |
| `Tab` | Close the panel and move on |

## Customizing

### CSS variables

The toggle declares its own properties on `.combobox-toggle`:

```css
--cui-combobox-toggle-caret-color
--cui-combobox-toggle-caret-size
--cui-combobox-toggle-caret-transition-duration
--cui-combobox-toggle-caret-transition-timing
--cui-combobox-toggle-gap
--cui-combobox-toggle-placeholder-color
--cui-combobox-toggle-show-bg
```

The panel is the shared combobox surface, which only sizes itself:

```css
--cui-combobox-popup-min-width
```

While the panel is open, the component writes the width of the field on it as `--cui-anchor-width`, so the panel is never narrower than its field. That property is not a token and keeps its `--cui-` name under a custom `$prefix`; a panel without it, such as one you render statically, takes `100%` of its containing block. A value you set on the token replaces the field width as the floor, so keep `--cui-anchor-width` in it. For example, to make the panel at least `20rem` wide on a screen that has room for it, and never narrower than the field:

```css
.combobox-popup {
  --cui-combobox-popup-min-width: max(var(--cui-anchor-width, 100%), min(20rem, 100vw - 2rem));
}
```

Everything inside it — options, section labels and the checkbox indicator — is a [List box](https://coreui.io/vue/docs/components/list-box/) and takes its `--cui-list-box-*` variables. `.list-box` declares them itself, so a value set on `.combobox-popup` or on `:root` does not reach it: set them with a rule on `.combobox-popup .list-box`, which covers the panels of Combobox, Autocomplete and Multi Select alike. The frame of the toggle is a [`.form-control`](https://coreui.io/vue/docs/forms/input/) and takes the `--cui-control-*` properties.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CCombobox /&gt;](./api/#ccombobox)
- [&lt;CListBoxOption /&gt;](https://coreui.io/vue/docs/components/list-box/api/#clistboxoption)
- [&lt;CListBoxSection /&gt;](https://coreui.io/vue/docs/components/list-box/api/#clistboxsection)

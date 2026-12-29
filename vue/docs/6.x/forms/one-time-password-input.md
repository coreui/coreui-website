# Vue One-Time Password (OTP) Input Component

> Collect one-time passwords, PIN codes and verification codes in Vue with a single accessible input drawn as separate character slots, with paste, autofill, masking and validation.

## Example

The Vue one-time password input is one real text field drawn as separate character slots. `<COneTimePassword>` renders the `<input>`, lays it transparently over the slots and draws one slot per character. Give the input a name with `label`, `aria-label` or `aria-labelledby`.

```html
<template>
  <COneTimePassword label="Verification code" name="code" />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

- **One control**: assistive technology announces one text field with one name and one value, not a field per character.
- **Autofill**: `autocomplete="one-time-code"` lets the browser fill a code from an SMS or a password manager.
- **Paste and insert**: a full code pasted, autofilled or inserted at once replaces the field, even a formatted one such as `123-456` or `123 456`; characters the type does not accept and whitespace are dropped, and full-width digits from an input method become digits.
- **Click to edit**: click a slot to select it; the next character replaces it.
- **Keyboard editing**: arrow keys, selection, delete and undo work as in a text field.

## With form field

Wrap the control in [`<CFormField>`](https://coreui.io/vue/docs/forms/field/) to lay it out with its label and description, and to get validation feedback in the right place.

```html
<template>
  <CFormField>
    <COneTimePassword
      label="Verification code"
      name="code"
      text="We sent it to your phone a moment ago."
    />
  </CFormField>
</template>

<script setup>
import { CFormField } from '@coreui/vue'
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Connected slots

Add `connected` to join the slots into one field with shared borders.

```html
<template>
  <COneTimePassword connected label="Verification code" />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Code length

`length` sets the number of slots and the `maxlength` of the input, for example four for a PIN. It is six by default.

```html
<template>
  <COneTimePassword connected label="PIN" :length="4" />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Groups and separator

Use `groups` to split a code such as `123-456` into groups, and `separator` to change the character between them. The separator is drawn only; the value has no separator. Assistive technology reads the code as one string.

```html
<template>
  <div class="mb-4">
    <COneTimePassword connected :groups="[3, 3]" label="Verification code" />
  </div>
  <COneTimePassword
    connected
    :groups="[3, 3, 3]"
    label="Licence key"
    :length="9"
    separator="-"
    type="alphanumeric"
  />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Types

The input accepts digits by default. Set `type="alphanumeric"` to accept letters and digits, or `type="alpha"` to accept letters only. The type sets the default `inputmode` and `pattern` of the input. Any other value is reported with `console.error` in development, and the input accepts digits.

```html
<template>
  <COneTimePassword connected label="Code" type="alphanumeric" />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Masking

Set `mask` to draw a dot for each character. The input becomes a password field, so the code cannot be copied and assistive technology does not read it out.

```html
<template>
  <COneTimePassword connected label="PIN" :length="4" mask />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Placeholders

`placeholder` is drawn in the empty slots: one character repeats in every slot, a longer text gives one character per slot.

```html
<template>
  <div class="mb-4">
    <COneTimePassword label="Single character placeholder" placeholder="0" />
  </div>
  <COneTimePassword label="Placeholder per slot" placeholder="123456" />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Pre-filled values

Pass `model-value` or `value` one-way to seed the code; the input manages it from there. Characters the type does not accept are dropped.

```html
<template>
  <COneTimePassword label="Verification code" model-value="123456" />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Paste transformer

`pasteTransformer` turns pasted, autofilled or inserted text before the type filter runs, for example to drop a prefix your messages add.

```html
<template>
  <COneTimePassword
    label="Code"
    :paste-transformer="dropPrefix"
    text="Paste “Code: AB12CD” to see the prefix dropped."
    type="alphanumeric"
  />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'

const dropPrefix = (text) => text.replace(/^Code:\s*/i, '')
</script>
```

## Auto-submit

With `autoSubmit` the form is submitted when the user completes a new code, once per code, after `complete`. A code your page turns down is neither completed nor submitted. Take the code in the `update:modelValue` handler: a page that takes it later, after a timer, a transition or an `await`, gets neither the completion nor the submit. Disable or remove the field in the `complete` handler rather than in the change that takes the code: the submit follows `complete` at once, and a field that is disabled or gone submits nothing.

```html
<template>
  <CForm @submit="handleSubmit">
    <COneTimePassword auto-submit label="Verification code" name="code" />
    <CButton class="mt-3" theme="primary" type="submit">Verify</CButton>
  </CForm>
</template>

<script setup>
import { CButton, CForm } from '@coreui/vue'
import { COneTimePassword } from '@coreui/vue-pro'

const handleSubmit = (event) => {
  event.preventDefault()
  alert('Form submitted')
}
</script>
```

## Sizing

Use `size="sm"` or `size="lg"` to match the small or large form controls.

```html
<template>
  <div class="mb-4">
    <COneTimePassword label="Large" size="lg" />
  </div>
  <div class="mb-4">
    <COneTimePassword label="Default" />
  </div>
  <COneTimePassword label="Small" size="sm" />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Disabled

Add the `disabled` prop to disable the input.

```html
<template>
  <COneTimePassword connected disabled label="Verification code" model-value="123456" />
</template>

<script setup>
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

## Password manager badge

Add the `otp-badge-space` class when a password manager draws its badge over the last slot. The class reserves space at the end of the input.

```vue
<COneTimePassword class="otp-badge-space" label="Verification code" />
```

## Usage with v-model

Bind `v-model` and the code follows your state: the user's changes emit `update:modelValue` and `change` with the code, and `complete` fires once the user completes a new code you hold. A code you set through the binding emits nothing. Passed one-way, `model-value` or `value` seeds the code, and the input manages it from there. A native reset of the form puts back the code the input started with and emits `update:modelValue` and `change` when that changes the code; a bound input asks for its start code through `update:modelValue` and shows yours until you take it. A composition from an input method shows while it lasts and is offered through `update:modelValue` when it ends.

```html
<template>
  <COneTimePassword v-model="code" label="Verification code" />
  <div class="d-flex align-items-center gap-3 mt-3">
    <CButton size="sm" theme="secondary" @click="code = ''">Clear</CButton>
    <span class="small fg-2">Current code: {{ code || '-' }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CButton } from '@coreui/vue'
import { COneTimePassword } from '@coreui/vue-pro'

const code = ref('')
</script>
```

## Validation

The code is validated as the value of the input. The input gets a `pattern` for the full length, so an incomplete code blocks the submit even when the field is not `required`, and with `required` an empty code blocks it as well; pass your own `pattern` to replace it. The browser, or [`CForm`](https://coreui.io/vue/docs/forms/validation/) with `validate`, puts focus on the input. The state shows on the `.otp` container as `.is-{state}`, which colors every slot and shows the message after the container, and while it is `'invalid'` the input carries `aria-invalid="true"` and is described by that message: the `feedback-invalid` text, the `feedback` text while you give a state, or an `.invalid-feedback` you render after the field yourself. A message placed where the stylesheet does not show it for the container can be named in `data-coreui-invalid-feedback` on `COneTimePassword`, which puts it on the `.otp` container.

```html
<template>
  <CForm class="row g-4" novalidate validate>
    <div class="col-12">
      <COneTimePassword
        feedback-invalid="Enter the six digits we sent you."
        label="Verification code"
        name="code"
        required
      />
    </div>
    <div class="col-12">
      <CButton theme="primary" type="submit">Verify</CButton>
    </div>
  </CForm>
</template>

<script setup>
import { CButton, CForm } from '@coreui/vue'
import { COneTimePassword } from '@coreui/vue-pro'
</script>
```

The state comes from three places, in this order:

- `validation-state`: `'valid'`, `'invalid'` or a state you added to `$validation-states`; `invalid` and `valid` still work as aliases. It does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the input, as [form components](https://coreui.io/vue/docs/forms/validation/#form-components) shows.
- A validation that reports the code invalid: a submit, `checkValidity()` or `reportValidity()`, which [`CForm`](https://coreui.io/vue/docs/forms/validation/) calls as well. From then on the container shows it invalid whenever the code is invalid, until a native reset of the form. This holds in a `<CForm validate>` or another form with `data-coreui-validate`, and outside a form; in any other form the field shows what a native field shows after a blocked submit, the browser's message and the focus, see [Form components](https://coreui.io/vue/docs/forms/validation/#form-components).
- In a form with `validate`, the `:user-invalid` state of the input, and with `validate="valid"` also its `:user-valid` state.

A state you give stays until you change it: the user's changes of the code, a native form reset and a change your code makes through the binding keep it. To clear it when the user changes the code, set it to `undefined` on `change` or `update:modelValue`, as the example below does; a native reset that changes the code emits them as well. An `aria-invalid` passed to the component is not read; set the state with `validation-state`.

```html
<template>
  <COneTimePassword
    feedback="This code has expired. Request a new one."
    label="Verification code"
    name="code"
    :validation-state="state"
    value="482910"
    @change="state = undefined"
  />
</template>

<script setup>
import { ref } from 'vue'
import { COneTimePassword } from '@coreui/vue-pro'

const state = ref('invalid')
</script>
```

## Accessibility

The control is one text input, so assistive technology announces one field with one name, role and value. The slots are drawn only and hidden with `aria-hidden`.

- **Name**: name the input with `label`, `aria-label` or `aria-labelledby`, and add context with `text` or `aria-describedby`.
- **Autofill and keyboard**: the input gets `autocomplete="one-time-code"`, the `inputmode` of the type and turns off autocorrect and autocapitalize, unless you pass them.
- **Groups**: the separator is drawn only; assistive technology reads the code as one string.
- **Masking**: with `mask` the input is a password field, so the characters are not read out and the code cannot be copied.
- **Server rendering**: the HTML from the server is a plain input; the slots are drawn once the component runs in the browser.
- **Verification flow**: give codes a generous expiry ([WCAG 2.2.1 Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)) and do not make users enter a code again that they already gave in the same process ([WCAG 3.3.7 Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)).

### Keyboard support

| Key | Action |
| --- | --- |
| <kbd>Arrow Right</kbd> / <kbd>Arrow Left</kbd> | Move to the next or the previous slot. In a right-to-left layout they follow the drawn slots. |
| <kbd>Backspace</kbd> | Delete the character before the caret, or the selected slot |
| <kbd>Delete</kbd> | Delete the character after the caret, or the selected slot |
| <kbd>Tab</kbd> | Enter the field on the first empty slot, or leave it |
| <kbd>Ctrl</kbd> + <kbd>V</kbd> / <kbd>Cmd</kbd> + <kbd>V</kbd> | Paste a code; a complete code replaces the field |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> / <kbd>Cmd</kbd> + <kbd>Z</kbd> | Undo typing or a paste |

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;COneTimePassword /&gt;](./api/#conetimepassword)

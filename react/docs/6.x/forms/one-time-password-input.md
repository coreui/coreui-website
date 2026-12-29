# React One Time Password (OTP) Input Component

> Collect one-time passwords, PIN codes and verification codes in React with a single accessible input drawn as separate character slots, with paste, autofill, masking and validation.

## Example

The React one-time password input is one real text field drawn as separate character slots. `` renders the `<input>`, lays it transparently over the slots and draws one slot per character. Give the input a name with `label`, `aria-label` or `aria-labelledby`.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordExample = () => {
  return <COneTimePassword label="Verification code" name="code" />
}
```

- **One control**: assistive technology announces one text field with one name and one value, not a field per character.
- **Autofill**: `autoComplete="one-time-code"` lets the browser fill a code from an SMS or a password manager.
- **Paste and insert**: a full code pasted, autofilled or inserted at once replaces the field, even a formatted one such as `123-456` or `123 456`; characters the type does not accept and whitespace are dropped, and full-width digits from an input method become digits.
- **Click to edit**: click a slot to select it; the next character replaces it.
- **Keyboard editing**: arrow keys, selection, delete and undo work as in a text field.

## With form field

Wrap the control in [`<CFormField>`](https://coreui.io/react/docs/forms/field/) to lay it out with its label and description, and to get validation feedback in the right place.

```html
import React from 'react'
import { CFormField } from '@coreui/react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordFormFieldExample = () => {
  return (
    <CFormField>
      <COneTimePassword
        label="Verification code"
        name="code"
        text="We sent it to your phone a moment ago."
      />
    </CFormField>
  )
}
```

## Connected slots

Add `connected` to join the slots into one field with shared borders.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordConnectedExample = () => {
  return <COneTimePassword connected label="Verification code" />
}
```

## Code length

`length` sets the number of slots and the `maxLength` of the input, for example four for a PIN. It is six by default.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordLengthExample = () => {
  return <COneTimePassword connected label="PIN" length={4} />
}
```

## Groups and separator

Use `groups` to split a code such as `123-456` into groups, and `separator` to change the character between them. The separator is drawn only; the value has no separator. Assistive technology reads the code as one string.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordGroupsExample = () => {
  return (
    <>
      <div className="mb-4">
        <COneTimePassword connected groups={[3, 3]} label="Verification code" />
      </div>
      <COneTimePassword
        connected
        groups={[3, 3, 3]}
        label="Licence key"
        length={9}
        separator="-"
        type="alphanumeric"
      />
    </>
  )
}
```

## Types

The input accepts digits by default. Set `type="alphanumeric"` to accept letters and digits, or `type="alpha"` to accept letters only. The type sets the default `inputMode` and `pattern` of the input. Any other value is reported with `console.error` in development, and the input accepts digits.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordTypesExample = () => {
  return <COneTimePassword connected label="Code" type="alphanumeric" />
}
```

## Masking

Set `mask` to draw a dot for each character. The input becomes a password field, so the code cannot be copied and assistive technology does not read it out.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordMaskExample = () => {
  return <COneTimePassword connected label="PIN" length={4} mask />
}
```

## Placeholders

`placeholder` is drawn in the empty slots: one character repeats in every slot, a longer text gives one character per slot.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordPlaceholdersExample = () => {
  return (
    <>
      <div className="mb-4">
        <COneTimePassword label="Single character placeholder" placeholder="0" />
      </div>
      <COneTimePassword label="Placeholder per slot" placeholder="123456" />
    </>
  )
}
```

## Pre-filled values

Seed the code with `defaultValue`; the input manages it from there. Characters the type does not accept are dropped.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordPrefilledExample = () => {
  return <COneTimePassword defaultValue="123456" label="Verification code" />
}
```

## Paste transformer

`pasteTransformer` turns pasted, autofilled or inserted text before the type filter runs, for example to drop a prefix your messages add.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

const dropPrefix = (text: string) => text.replace(/^Code:\s*/i, '')

export const OneTimePasswordPasteTransformerExample = () => {
  return (
    <COneTimePassword
      label="Code"
      pasteTransformer={dropPrefix}
      text="Paste “Code: AB12CD” to see the prefix dropped."
      type="alphanumeric"
    />
  )
}
```

## Auto-submit

With `autoSubmit` the form is submitted when the user completes a new code, once per code, after `onComplete`. A code your page turns down is neither completed nor submitted. Take the code in `onChange`: a page that takes it later, after a timer, a transition or an `await`, gets neither the completion nor the submit. Disable or remove the field in `onComplete` rather than in the change that takes the code: the submit follows `onComplete` at once, and a field that is disabled or gone submits nothing.

```html
import React from 'react'
import { CButton, CForm } from '@coreui/react'
import { COneTimePassword } from '@coreui/react-pro'

const handleSubmit = (event: React.FormEvent) => {
  event.preventDefault()
  alert('Form submitted')
}

export const OneTimePasswordAutoSubmitExample = () => {
  return (
    <CForm onSubmit={handleSubmit}>
      <COneTimePassword autoSubmit label="Verification code" name="code" />
      <CButton className="mt-3" theme="primary" type="submit">
        Verify
      </CButton>
    </CForm>
  )
}
```

## Sizing

Use `size="sm"` or `size="lg"` to match the small or large form controls.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordSizingExample = () => {
  return (
    <>
      <div className="mb-4">
        <COneTimePassword label="Large" size="lg" />
      </div>
      <div className="mb-4">
        <COneTimePassword label="Default" />
      </div>
      <COneTimePassword label="Small" size="sm" />
    </>
  )
}
```

## Disabled

Add the `disabled` prop to disable the input.

```html
import React from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordDisabledExample = () => {
  return <COneTimePassword connected defaultValue="123456" disabled label="Verification code" />
}
```

## Password manager badge

Add the `otp-badge-space` class when a password manager draws its badge over the last slot. The class reserves space at the end of the input.

```jsx
<COneTimePassword className="otp-badge-space" label="Verification code" />
```

## Controlled and uncontrolled

The code works either way, and the prop you reach for is what picks the mode.

| | prop | who owns the code |
| --- | --- | --- |
| Uncontrolled | `defaultValue` | the input, from that starting point |
| Controlled | `value` | your component |

`onChange` fires in **both** modes when the user changes the code, and `onComplete` once the user completes a new code you hold, so you can watch the code without taking it over. A change your code makes through `value` calls neither. A native reset of the form puts back the code the input started with and calls `onChange` when that changes the code; controlled, it asks for the start code through `onChange` and shows your `value` until you take it.

### Uncontrolled

Seed the slots with `defaultValue`, or leave them empty, and let the input manage the code. This is what every example above does.

### Controlled

Pass `value` and the slots render exactly what you pass; typing only calls `onChange`. Feed the change back, or nothing moves. A composition from an input method shows while it lasts and is offered to `onChange` when it ends.

```html
import React, { useState } from 'react'
import { CButton } from '@coreui/react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordControlledExample = () => {
  const [code, setCode] = useState('')

  return (
    <>
      <COneTimePassword label="Verification code" onChange={setCode} value={code} />
      <div className="d-flex align-items-center gap-3 mt-3">
        <CButton size="sm" theme="secondary" onClick={() => setCode('')}>
          Clear
        </CButton>
        <span className="small fg-2">Current code: {code || '-'}</span>
      </div>
    </>
  )
}
```

## Validation

The code is validated as the value of the input. The input gets a `pattern` for the full length, so an incomplete code blocks the submit even when the field is not `required`, and with `required` an empty code blocks it as well; pass your own `pattern` to replace it. The browser, or [`CForm`](https://coreui.io/react/docs/forms/validation/) with `validate`, puts focus on the input. The state shows on the `.otp` container as `.is-{state}`, which colors every slot and shows the message after the container, and while it is `'invalid'` the input carries `aria-invalid="true"` and is described by that message: the `feedbackInvalid` text, the `feedback` text while you give a state, or an `.invalid-feedback` you render after the field yourself. A message placed where the stylesheet does not show it for the container can be named in `data-coreui-invalid-feedback` on `COneTimePassword`, which puts it on the `.otp` container.

```html
import React from 'react'
import { CButton, CForm } from '@coreui/react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordValidationExample = () => {
  return (
    <CForm className="row g-4" noValidate validate>
      <div className="col-12">
        <COneTimePassword
          feedbackInvalid="Enter the six digits we sent you."
          label="Verification code"
          name="code"
          required
        />
      </div>
      <div className="col-12">
        <CButton theme="primary" type="submit">
          Verify
        </CButton>
      </div>
    </CForm>
  )
}
```

The state comes from three places, in this order:

- `validationState`: `'valid'`, `'invalid'` or a state you added to `$validation-states`; `invalid` and `valid` still work as aliases. It does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the input, as [form components](https://coreui.io/react/docs/forms/validation/#form-components) shows.
- A validation that reports the code invalid: a submit, `checkValidity()` or `reportValidity()`, which [`CForm`](https://coreui.io/react/docs/forms/validation/) calls as well. From then on the container shows it invalid whenever the code is invalid, until a native reset of the form. This holds in a `<CForm validate>` or another form with `data-coreui-validate`, and outside a form; in any other form the field shows what a native field shows after a blocked submit, the browser's message and the focus, see [Form components](https://coreui.io/react/docs/forms/validation/#form-components).
- In a form with `validate`, the `:user-invalid` state of the input, and with `validate="valid"` also its `:user-valid` state.

A state you give stays until you change it: the user's changes of the code, a native form reset and a change your code makes through `value` keep it. To clear it when the user changes the code, set it to `undefined` in `onChange`, as the example below does; a native reset that changes the code calls `onChange` as well. An `aria-invalid` passed to the component is not read; set the state with `validationState`.

```html
import React, { useState } from 'react'
import { COneTimePassword } from '@coreui/react-pro'

export const OneTimePasswordServerStateExample = () => {
  const [state, setState] = useState<string | undefined>('invalid')

  return (
    <COneTimePassword
      defaultValue="482910"
      feedback="This code has expired. Request a new one."
      label="Verification code"
      name="code"
      onChange={() => setState(undefined)}
      validationState={state}
    />
  )
}
```

## Accessibility

The control is one text input, so assistive technology announces one field with one name, role and value. The slots are drawn only and hidden with `aria-hidden`.

- **Name**: name the input with `label`, `aria-label` or `aria-labelledby`, and add context with `text` or `aria-describedby`.
- **Autofill and keyboard**: the input gets `autoComplete="one-time-code"`, the `inputMode` of the type and turns off autocorrect and autocapitalize, unless you pass them.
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

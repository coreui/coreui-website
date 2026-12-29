# React Chip Input Component

> React Chip Input component for CoreUI helps you create tag-like multi-value inputs for skills, categories, or recipients with keyboard support and form integration.

## Overview

The CoreUI **React Chip Input component** lets users enter multiple values as chips inside a single field. Use it as a tag input, multi-value selector, or token field for skills, categories, email recipients, and more. The chip input component supports keyboard-friendly entry, chip removal, and optional selection for bulk actions.

- Type values and press `Enter` or a separator to create chips.
- Text stays in the field until a chip is made from it, so a duplicate, a value past `maxChips` or one the page refuses can be corrected. With `value`, the field empties when the values you pass hold that text, letter case aside.
- Chips can be removed one by one.
- The input stays inline and grows as you type.
- Form integration through a hidden field the browser validates, submitted when `name` is provided.

## When to use Chip Input

Use the React Chip Input component when you need:

- A **tag input** or **token field** for free-form multi-value entry
- An **email or recipient input** where users add multiple addresses
- A **skills or category selector** in forms

## Basic example

Use `CChipInput` to render a multi-value field with predefined chips and inline input.

```html
import React from 'react'
import { CChipInput } from '@coreui/react'

export const ChipInputExample = () => {
  return (
    <CChipInput
      id="skillsInputBasic"
      label="Skills:"
      defaultValue={['JavaScript', 'TypeScript', 'Accessibility']}
      name="chipInputBasicExample"
      placeholder="Add a skill..."
    />
  )
}
```

> Note: `CChipInput` renders the inline text input automatically, and a hidden `<select multiple>` that carries the chip values. When `name` is provided, that field takes part in standard form submission.

Like a native `<select multiple>`, it posts one entry per chip under that name, so a chip may hold a comma: `Smith, John` and `Doe` post `names=Smith%2C+John&names=Doe`. Read the list on the server as a list (PHP and Rails read a name ending in `[]`, so give `name="names[]"` there; Django reads `getlist('names')`) and in the page with `formData.getAll(name)`, since `get()` gives the first chip only. Without chips nothing is posted under the name. A read-only `CChipInput` leaves `required` off that field, so it does not block the submit while it is empty.

## Theme variants

Color the chips with [theme classes](https://coreui.io/react/docs/customize/components/#theme-variants) to represent categories, status, or priority.

```html
import React from 'react'
import { CChipInput } from '@coreui/react'

const variants: Record<string, string> = {
  feature: 'theme-primary',
  approved: 'theme-success',
  'needs review': 'theme-warning',
  blocking: 'theme-danger',
}

export const ChipInputVariantsExample = () => {
  return (
    <CChipInput
      defaultValue={['Feature', 'Approved', 'Needs review', 'Blocking']}
      chipClassName={(value) => variants[value.trim().toLowerCase()] || ''}
      name="issues"
      placeholder="Add label..."
    />
  )
}
```

In the example below, chip color is assigned dynamically based on the chip text using the `chipClassName` callback.

```html
import React from 'react'
import { CChipInput } from '@coreui/react'

export const ChipInputClassNameExample = () => {
  return (
    <CChipInput
      defaultValue={['Feature', 'Blocking', 'Approved']}
      chipClassName={(value) => {
        const variants: Record<string, string> = {
          approved: 'theme-success',
          blocking: 'theme-danger',
          feature: 'theme-primary',
        }
        return variants[value.trim().toLowerCase()] || 'theme-secondary'
      }}
      placeholder="Type and press Enter"
    />
  )
}
```

## Sizes

Use `size="sm"` and `size="lg"` to match surrounding form controls. Default size is provided without a size modifier.

```html
import React from 'react'
import { CChipInput } from '@coreui/react'

export const ChipInputSizesExample = () => {
  return (
    <>
      <div className="mb-4">
        <CChipInput
          id="skillsInputSm"
          label="Small"
          size="sm"
          defaultValue={['HTML']}
          placeholder="Add small tag..."
        />
      </div>

      <div className="mb-4">
        <CChipInput
          id="skillsInputMd"
          label="Default"
          defaultValue={['JavaScript']}
          placeholder="Add default tag..."
        />
      </div>

      <div>
        <CChipInput
          id="skillsInputLg"
          label="Large"
          size="lg"
          defaultValue={['TypeScript']}
          placeholder="Add large tag..."
        />
      </div>
    </>
  )
}
```

## Separator

By default, chips are created when the user types a comma `,`. Change the separator with the `separator` property.

```html
import React, { useState } from 'react'
import { CChipInput } from '@coreui/react-pro'

export const ChipInputSeparatorExample = () => {
  const [tags, setTags] = useState(['Item 1'])

  return (
    <>
      <CChipInput
        value={tags}
        onChange={setTags}
        separator=";"
        placeholder="Type and use ; to separate..."
      />
      <p className="fg-2 mt-3">
        <small>Use semicolon (;) as separator</small>
      </p>
    </>
  )
}
```

### No separator

Set `separator` to an empty string or `null` to stop chips being created as the user types. They must press **Enter** instead.

```html
import React, { useState } from 'react'
import { CChipInput } from '@coreui/react-pro'

export const ChipInputNoSeparatorExample = () => {
  const [tags, setTags] = useState(['Item 1'])

  return (
    <>
      <CChipInput
        value={tags}
        onChange={setTags}
        separator={null}
        placeholder="Type and press Enter..."
      />
      <p className="fg-2 mt-3">
        <small>Separator disabled — use the Enter key to create chips</small>
      </p>
    </>
  )
}
```

## Maximum chips

Limit how many chips can be added with `maxChips`.

```html
import React, { useState } from 'react'
import { CChipInput } from '@coreui/react-pro'

export const ChipInputMaxChipsExample = () => {
  const [tags, setTags] = useState(['Item 1'])

  return (
    <>
      <CChipInput value={tags} onChange={setTags} maxChips={5} placeholder="Max 5 chips" />
      <p className="fg-2 mt-3">
        <small>
          {tags.length}/5 chips — {5 - tags.length} remaining
        </small>
      </p>
    </>
  )
}
```

## Create on blur

Typing a value and leaving the input creates a chip. Set `createOnBlur` to `false` to require **Enter**.

```html
import React, { useState } from 'react'
import { CChipInput } from '@coreui/react-pro'

export const ChipInputCreateOnBlurExample = () => {
  const [tags, setTags] = useState(['Item 1'])

  return (
    <>
      <CChipInput
        value={tags}
        onChange={setTags}
        createOnBlur={false}
        placeholder="Must press Enter"
      />
      <p className="fg-2 mt-3">
        <small>Blurring will not create a chip — you must press Enter</small>
      </p>
    </>
  )
}
```

## Empty state

Start with just the input and let users add chips as they type.

```html
import React from 'react'
import { CChipInput } from '@coreui/react'

export const ChipInputEmptyStateExample = () => {
  return <CChipInput name="tags" placeholder="Start typing tags..." />
}
```

## With form field

Wrap the control in [`<CFormField>`](https://coreui.io/react/docs/forms/field/) to lay it out with its label and description, and to get validation feedback in the right place. The label goes inside the container as `.chip-input-label` — pass it through the `label` property, and the component points it at the text input it builds.

```html
import React from 'react'
import { CChipInput, CFormField, CFormText } from '@coreui/react'

export const ChipInputFormFieldExample = () => {
  return (
    <CFormField>
      <CChipInput
        id="techStackField"
        label="Tech stack"
        defaultValue={['Vue', 'Vite']}
        name="techStack"
        placeholder="Add package..."
      />
      <CFormText>Press Enter or comma to add a value.</CFormText>
    </CFormField>
  )
}
```

## With label

Use a standard form label for accessibility.

```html
import React from 'react'
import { CChipInput } from '@coreui/react'

export const ChipInputWithLabelExample = () => {
  return (
    <div className="mb-4">
      <label className="form-label" htmlFor="techStackInput">
        Tech stack
      </label>
      <CChipInput
        id="techStackInput"
        name="techStack"
        defaultValue={['Vue', 'Vite']}
        placeholder="Add package..."
      />
      <div className="form-text">Press Enter or comma to add a value.</div>
    </div>
  )
}
```

## Validation

`CChipInput` carries its chips in a hidden `<select multiple>` the browser validates, so `required` stops the submit of an empty field and the browser shows its message over the component. The state shows on the frame and on the text input, and the message after the frame is linked to the text input.

```html
import React, { useState } from 'react'
import { CButton, CChipInput, CForm } from '@coreui/react'

export const ChipInputValidationExample = () => {
  const [recipientsState, setRecipientsState] = useState<string | undefined>('invalid')

  return (
    <CForm className="row g-4" noValidate validate>
      <div className="col-md-6">
        <CChipInput
          feedbackInvalid="Add at least one topic."
          id="validationTopics"
          label="Topics"
          name="topics"
          placeholder="Add a topic..."
          required
        />
      </div>
      <div className="col-md-6">
        <CChipInput
          defaultValue={['ana@example.com', 'bob@example']}
          feedback="bob@example is not a full address."
          id="validationRecipients"
          label="Recipients"
          name="recipients"
          onChange={() => setRecipientsState(undefined)}
          validationState={recipientsState}
        />
      </div>
      <div className="col-12">
        <CButton theme="primary" type="submit">
          Submit
        </CButton>
      </div>
    </CForm>
  )
}
```

The state comes from three places, in this order:

- `validationState`: `'valid'`, `'invalid'` or a state you added to `$validation-states`. While it is set, the component draws it instead of what the browser reports. It does not block the submit; to stop it on your own verdict, call `setCustomValidity()` on the hidden field, `form.elements[name]`, as [form components](https://coreui.io/react/docs/forms/validation/#form-components) shows.
- A validation that reports the hidden field invalid: a submit, `checkValidity()` or `reportValidity()`, which [`CForm`](https://coreui.io/react/docs/forms/validation/) calls as well. From then on the frame and the text input show it invalid whenever the value is invalid, until the form is reset, and the message after the frame shows. This holds in a `<CForm validate>` or another form with `data-coreui-validate`, and outside a form; in any other form the chip input shows what a native field shows after a blocked submit, the browser's message and the focus, see [Form components](https://coreui.io/react/docs/forms/validation/#form-components).
- In a form with `validate`, the `:user-invalid` state of the hidden field, and with `validate="valid"` also its `:user-valid` state.

A state you give stays until you change it: the user's changes of the chips, a native form reset and a change your code makes through `value` keep it. To clear it when the user adds or removes a chip, set it to `undefined` in `onChange`, as the second field above does; an action that changes nothing, such as entering a value the field already holds, does not call it. A native reset of the form puts back the chips given by `defaultValue` or the `CChip` children and reports them through `onChange`, so a state you clear there goes with the reset as well; it leaves a controlled `value` to you.

## Disabled

Set disabled state on the component to make the input and chips non-interactive. Combine it with `removable={false}` for disabled, non-removable chips.

Inside a disabled [`<CFieldset>`](https://coreui.io/react/docs/forms/fieldset/) the chip input is disabled with it and follows it when it is enabled or disabled later. Inside a plain `<fieldset disabled>` the browser disables the text field and the remove buttons; the chips keep their place in the tab order, and the chip input reads the fieldset when a chip takes the focus, announces itself as disabled and does not remove a chip. Use `<CFieldset>` to have it disabled from the first render.

```html
import React from 'react'
import { CChipInput } from '@coreui/react'

export const ChipInputDisabledExample = () => {
  return (
    <CChipInput
      defaultValue={['Read only', 'Locked']}
      disabled
      removable={false}
      placeholder="Input disabled"
    />
  )
}
```

## Readonly

Use readonly state when chips should stay visible, but values must not change. Read-only chips take no focus; the text field stays focusable.

```html
import React from 'react'
import { CChipInput } from '@coreui/react'

export const ChipInputReadonlyExample = () => {
  return (
    <CChipInput
      defaultValue={['JavaScript', 'TypeScript']}
      readOnly
      placeholder="Read-only values"
    />
  )
}
```

## Paste support

Several values can be pasted at once. If the pasted text contains the separator, it is split into one chip per value, and a piece no chip comes from stays in the field.

```html
import React, { useState } from 'react'
import { CChipInput } from '@coreui/react-pro'

export const ChipInputPasteExample = () => {
  const [tags, setTags] = useState<string[]>([])

  return (
    <>
      <CChipInput value={tags} onChange={setTags} placeholder="Try pasting: apple,banana,cherry" />
      <p className="fg-2 mt-3">
        <small>Paste comma-separated values to create multiple chips at once</small>
      </p>
    </>
  )
}
```

## Controlled and uncontrolled

The chip list works either way, and the prop you reach for is what picks the mode.

| | prop | who owns the chips |
| --- | --- | --- |
| Uncontrolled | `defaultValue`, or the `CChip` children | the chip input, from that starting point |
| Controlled | `value` | your component |

`onChange` fires in **both** modes with the new list of values — so you can watch the chips without taking them over. A native reset of the form puts back the chips the input started with: uncontrolled, it sets them and calls `onChange` when that changes the chips; controlled, it asks for the first `value` through `onChange` and shows your `value` until you take it.

### Uncontrolled

Seed the list with `defaultValue`, as the basic example does, or with `CChip` children, and let the chip input manage it.

```jsx
<CChipInput defaultValue={['React', 'Vue']} />
```

### Controlled

Pass `value` and the chips render exactly what you pass — adding or removing a chip only fires `onChange`. Feed the change back, or nothing moves.

```html
import React, { useState } from 'react'
import { CChipInput } from '@coreui/react'

export const ChipInputControlledExample = () => {
  const [values, setValues] = useState<string[]>(['React'])

  return (
    <>
      <CChipInput value={values} onChange={setValues} placeholder="Controlled chip input" />
      <p className="mt-3 mb-0 small fg-2">Current value: {values.join(', ') || '-'}</p>
    </>
  )
}
```

Use it when the values belong to something else: form state, a query you persist, or a list shared with another control.

## Accessibility

The React Chip Input component follows WAI-ARIA patterns to ensure the chip input is fully usable with keyboards and assistive technologies.

- Associate a `<label>` with the input for screen readers, or use `label`, which names the chips too.
- The chips sit in a `role="grid"` next to the text field, each one a `role="gridcell"` inside a `.chip-row` with `role="row"`; the grid has no role while it has no chips.
- Chips are focusable and keyboard navigable.
- Each remove button the component creates is named with `ariaRemoveLabel` and the chip's value, `Remove <value>` by default. Put `{label}` where the value goes, or pass a function of the value for another word order.
- Adding and removing chips is announced through [`announce()`](https://coreui.io/react/docs/accessibility/screen-readers/#announcing-messages) in the live region of the page, or of the modal dialog around the set, one message per update: the labels of the chips the set did not hold before, or else of the chips it no longer holds, joined with commas as in `Vue, Svelte added`, and nothing while the set is hidden; customize the wording with the `ariaAddedAnnouncement` and `ariaRemovedAnnouncement` props. A function in place of the word receives the labels and returns the whole message, so a page can put the word first, agree it with the number of chips or give a count for a long list, as in `(labels) => labels.length > 3 ? labels.length + ' chips added' : labels.join(', ') + ' added'`.
- The container is a generic element, so `disabled` and `readOnly` are carried by the inner input rather than stamped on it.
- Pass a descriptive `aria-label` or `aria-labelledby` to the component, which names the text field and the grid of chips, or use `label`, to communicate its purpose (e.g., "Add skills" or "Recipients").

The full treatment is on the [accessibility](./accessibility/) page: semantic structure, ARIA attributes, focus management, visual indicators and keyboard support.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CChipInput /&gt;](./api/#cchipinput)

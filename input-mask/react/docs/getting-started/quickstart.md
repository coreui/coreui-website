# React Input Mask Quickstart

> Mask a phone field, read its raw value and react to edits.

## 1. An input

Any `<input>` of type `text`, `tel`, `search`, `url` or `password`, or a
component that renders one (see [Other components](#other-components)):

```tsx
<input type="tel" />
```

## 2. A mask

```tsx
import { useInputMask } from '@coreui/react-input-mask'

function Phone() {
  const { ref } = useInputMask({ mask: '+48 000 000 000' })

  return <input ref={ref} type="tel" />
}
```

`0` is a digit; every other character of the pattern is fixed. See
[Patterns & tokens](https://coreui.io/input-mask/react/docs/guides/patterns/).

## 3. The values

`onValueChange` is called with the state of the field after an edit that
changes the raw value or the text, and also when a default value, a new mask or
a value written from outside changes the formatted text, the raw value or
whether it is complete (see [Options](https://coreui.io/input-mask/react/docs/api/use-input-mask/#options)):

```tsx
useInputMask({
  mask: '+48 000 000 000',
  onValueChange(state) {
    state.formatted // '+48 123 456 789'
    state.raw       // '123456789'
    state.complete  // true
  }
})
```

```html
import { useInputMask } from '@coreui/react-input-mask'
import { useState } from 'react'

export const InputMaskQuickstartExample = () => {
  const [raw, setRaw] = useState('')
  const { ref } = useInputMask({
    mask: '+48 000 000 000',
    onValueChange: state => setRaw(state.raw)
  })

  return (
    <>
      <input ref={ref} className="form-control mb-2" type="tel" aria-label="Phone number, 9 digits" />
      <div>
        Raw: <output>{raw}</output>
      </div>
    </>
  )
}
```

## 4. Remove it

The mask is removed when the input unmounts.

## Other components

`ref` accepts an input, an element that contains one, or a handle with an
`input` property. Inside an element, the first input of a supported type is
taken. A component that forwards its ref to its `<input>`, such as CoreUI's
`CFormInput`, takes the hook's `ref` as it is:

```tsx
<CFormInput ref={ref} label="Phone" />
<div ref={ref}><input /></div>
```

For anything else pass `resolveElement`, which receives what `ref` received:

```tsx
const { ref } = useInputMask({
  mask: '+48 000 000 000',
  resolveElement: node => (node as HTMLElement).querySelector<HTMLInputElement>('.phone')
})
```

To keep your own ref as well, call the hook's `ref` from a callback ref of
yours. Keep that callback stable: a new function on every render removes the
mask and adds it again, which clears the undo history.

```tsx
const own = useRef<HTMLInputElement | null>(null)
const composed = useCallback(
  (node: HTMLInputElement | null) => {
    own.current = node
    ref(node)
  },
  [ref]
)

<input ref={composed} />
```

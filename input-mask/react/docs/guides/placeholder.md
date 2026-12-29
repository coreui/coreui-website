# React Input Mask Placeholder

> Show the rest of the mask while the user types.

Off by default. With `maskPlaceholder`, the rest of the mask stays visible
while the user types:

```html
import { useInputMask } from '@coreui/react-input-mask'

export const InputMaskPlaceholderExample = () => {
  const underscore = useInputMask({ mask: '00/00/0000', maskPlaceholder: '_' })
  const letters = useInputMask({ mask: '00/00/0000', maskPlaceholder: 'dd/mm/yyyy' })

  return (
    <>
      <input
        ref={underscore.ref}
        className="form-control mb-2"
        aria-label="Date of birth, DD/MM/YYYY"
      />
      <input ref={letters.ref} className="form-control" aria-label="Start date, DD/MM/YYYY" />
    </>
  )
}
```

```tsx
useInputMask({ mask: '00/00/0000', maskPlaceholder: '_' })          // 12/3_/____
useInputMask({ mask: '00/00/0000', maskPlaceholder: 'dd/mm/yyyy' }) // 12/3m/yyyy
```

- The field stays empty until the first character, so `required` keeps
  working. Use the native `placeholder` attribute for the empty field.
- A prefix typed by hand, such as `+48 `, stands without the guide until the
  first character that is not fixed.
- A placeholder of one character fills every slot; a longer one needs one
  character for every character of the pattern, a `\` escape not counted.
- A placeholder character must not be one the mask accepts (`0` for digits).
- A partly filled field holds the guide in its value. Check `complete` before
  you use it.

## Screen readers

With the guide, VoiceOver reads every key differently from a plain field:
Safari reads the whole value with the guide after each key; Chromium reads
"selection replaced" plus the character, and after Backspace names the guide
character that came back. Leave it off where that matters. See
[Accessibility](https://coreui.io/input-mask/react/docs/guides/accessibility/).

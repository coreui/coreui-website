# React Input Mask Forms

> Submit, reset and read a masked field in a React form.

A masked field submits what it shows, the formatted text. Keep that text in
state, as with any controlled input, and take the raw value from
`onValueChange`:

```html
import { useInputMask } from '@coreui/react-input-mask'
import { type FormEvent, useState } from 'react'

export const InputMaskFormExample = () => {
  const [text, setText] = useState('')
  const [raw, setRaw] = useState('')
  const [complete, setComplete] = useState(false)
  const [result, setResult] = useState('')
  const { ref } = useInputMask({
    mask: '+48 000 000 000',
    onValueChange(state) {
      setRaw(state.raw)
      setComplete(state.complete)
    }
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setResult(complete ? `Sent ${raw}` : 'Fill in the whole number')
  }

  const handleReset = () => {
    setText('')
    setResult('')
  }

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <label className="form-label" htmlFor="imFormPhone">
        Phone
      </label>
      <input
        ref={ref}
        className="form-control mb-2"
        id="imFormPhone"
        name="phone"
        type="tel"
        value={text}
        onChange={event => setText(event.currentTarget.value)}
        required
        aria-describedby="imFormResult"
      />
      <button className="btn btn-primary me-2" type="submit">
        Send
      </button>
      <button className="btn btn-secondary" type="reset">
        Reset
      </button>
      <output className="d-block mt-2" id="imFormResult">
        {result}
      </output>
    </form>
  )
}
```

## Controlled input

- `onChange` receives the formatted text after every accepted edit. A rejected
  character does not call it.
- A value that is not formatted, as a default or set later, is formatted in the
  field and reported through `onChange`. `onValueChange` reports it, or a new
  mask, when the formatted text, the raw value or whether it is complete
  changes.
- A handler that clears a validation state in `onChange` therefore also clears
  a state from the server when an unformatted value loads. To keep it, give the
  field a formatted value, for example with
  [`format(value, mask)`](https://coreui.io/input-mask/react/docs/api/functions/). For a pattern with `tokens` or
  `maskPlaceholder`, pass `compileMask(pattern, { tokens, maskPlaceholder })`
  as the mask.
- Do not derive `value` from the raw value (`value={format(raw, mask)}`):
  React would write the old text back while an IME composition is in progress.

## Reset

Set the text back in `onReset`, as the example does. The mask formats the new
value, `onValueChange` reports its raw value and the undo history is cleared.
An uncontrolled field (`defaultValue`) gets its default value back from the
form reset, and the mask formats it again.

## Values written by your code

```tsx
setText('+48 123 456 789') // formatted text
setText('123456789')       // unformatted text
```

The mask formats the text after the render, `onChange` receives the formatted
text and `onValueChange` the raw value.

## Validation

`complete` in the state passed to `onValueChange` is `true` when every slot is
filled. The mask sets no validity of its own: check `complete` before you use
the value, as the example does on submit. A prefix typed by hand and nothing
after it, `+48 `, is a value for `required` and for the submitted form, while
`raw` is empty.

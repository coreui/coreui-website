# Input Mask Forms

> Submit, reset and read a masked field in a native form.

A masked field submits what it shows, the formatted text. Read the raw value
from the mask:

```html
<form id="imForm">
  <label class="form-label" for="imFormPhone">Phone</label>
  <input class="form-control mb-2" id="imFormPhone" name="phone" type="tel" data-coreui-input-mask="+48 000 000 000" required aria-describedby="imFormResult">
  <button class="btn btn-primary" type="submit">Send</button>
  <button class="btn btn-secondary" type="reset">Reset</button>
  <output class="d-block mt-2" id="imFormResult"></output>
</form>
```

```js
const form = document.getElementById('imForm')
const result = document.getElementById('imFormResult')
const { phone } = form.elements

form.addEventListener('submit', event => {
  event.preventDefault()

  const mask = CoreUIInputMask.getInputMask(phone)
  result.textContent = mask.complete ? `Sent ${mask.raw}` : 'Fill in the whole number'
})

form.addEventListener('reset', () => {
  result.textContent = ''
})
```

## Reset

A form reset restores the field's default value and the mask formats it again.
The undo history is cleared.

## Values written by your code

```js
mask.setValue('+48 123 456 789') // formatted or unformatted text
mask.setRaw('123456789')         // data only
```

Neither sends an event or calls `onValueChange`. When your code writes
`input.value` directly, call `mask.sync()` right after it: the field then shows
the value formatted. Until then the mask reads the written text the next time
you read it, the field shows the text as written, and Backspace or Delete with
the caret next to a character the mask does not show removes the digit beside
it, as next to a literal.

## Validation

`complete` is `true` when every slot is filled. The mask sets no validity of
its own, so combine it with `setCustomValidity()`:

```js
input.setCustomValidity(mask.complete || mask.formatted === '' ? '' : 'Fill in the whole number')
```

A prefix typed by hand and nothing after it, `+48 `, is a value for `required`
and for the submitted form, while `raw` is empty. This check catches it.

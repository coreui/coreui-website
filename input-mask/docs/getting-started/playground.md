# Input Mask Playground

> Try a pattern and a placeholder and watch the formatted value, the raw value, completeness and the selection.

Change the pattern or the placeholder and type into the field.

```html
<div class="row g-3">
  <div class="col-md-6">
    <label class="form-label" for="imPlaygroundPattern">Pattern</label>
    <input class="form-control font-monospace" id="imPlaygroundPattern" value="+48 000 000 000" spellcheck="false" aria-describedby="imPlaygroundError">
    <div class="invalid-feedback" id="imPlaygroundError"></div>
  </div>
  <div class="col-md-6">
    <label class="form-label" for="imPlaygroundPlaceholder">Placeholder</label>
    <input class="form-control font-monospace" id="imPlaygroundPlaceholder" value="" spellcheck="false" placeholder="none">
  </div>
  <div class="col-12">
    <label class="form-label" for="imPlaygroundField">Field</label>
    <input class="form-control" id="imPlaygroundField" type="text">
  </div>
  <dl class="col-12 row mt-3 mb-0">
    <dt class="col-sm-3">formatted</dt><dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundFormatted"></span></dd>
    <dt class="col-sm-3">raw</dt><dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundRaw"></span></dd>
    <dt class="col-sm-3">complete</dt><dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundComplete"></span></dd>
    <dt class="col-sm-3">selection</dt><dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundSelection"></span></dd>
    <dt class="col-sm-3">last rejected</dt><dd class="col-sm-9"><span class="font-monospace" id="imPlaygroundRejected"></span></dd>
  </dl>
</div>
```

```js
const pattern = document.getElementById('imPlaygroundPattern')
const guide = document.getElementById('imPlaygroundPlaceholder')
const field = document.getElementById('imPlaygroundField')
const error = document.getElementById('imPlaygroundError')
const show = (name, value) => {
  document.getElementById(`imPlayground${name}`).textContent = value
}

let mask

const render = () => {
  if (!mask) {
    return
  }

  const { formatted, raw, complete, selection } = mask.state

  show('Formatted', JSON.stringify(formatted))
  show('Raw', JSON.stringify(raw))
  show('Complete', String(complete))
  show('Selection', `${selection.start}–${selection.end}`)
}

const apply = () => {
  try {
    mask = CoreUIInputMask.createMask(field, {
      mask: pattern.value,
      maskPlaceholder: guide.value || undefined,
      onValueChange: () => show('Rejected', ''),
      onReject: text => show('Rejected', JSON.stringify(text))
    })
    pattern.classList.remove('is-invalid')
    pattern.removeAttribute('aria-invalid')
    error.textContent = ''
  } catch (error_) {
    pattern.classList.add('is-invalid')
    pattern.setAttribute('aria-invalid', 'true')
    error.textContent = error_.message
  }

  render()
}

pattern.addEventListener('input', apply)
guide.addEventListener('input', apply)
field.addEventListener('input', render)
document.addEventListener('selectionchange', render)
apply()
```

Characters of the pattern: `0` a digit, `a` a letter, `*` a letter or a digit,
`\` makes the next character fixed. A placeholder character must not be one
the pattern accepts.

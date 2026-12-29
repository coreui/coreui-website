# React Input Mask Playground

> Try a pattern and a placeholder and watch the formatted value, the raw value, completeness and the selection.

Change the pattern or the placeholder and type into the field.

```html
import { compileMask, getInputMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'
import {
 useCallback, useEffect, useRef, useState
} from 'react'

const INITIAL = '+48 000 000 000'

export const InputMaskPlaygroundExample = () => {
  const [pattern, setPattern] = useState(INITIAL)
  const [guide, setGuide] = useState('')
  const [options, setOptions] = useState<{ mask: string; maskPlaceholder?: string }>({
    mask: INITIAL
  })
  const [error, setError] = useState('')
  const [rejected, setRejected] = useState('')
  const [view, setView] = useState({
 formatted: '', raw: '', complete: '', selection: ''
})
  const field = useRef<HTMLInputElement | null>(null)

  const { ref } = useInputMask({
    mask: options.mask,
    maskPlaceholder: options.maskPlaceholder,
    onValueChange: () => setRejected(''),
    onReject: text => setRejected(JSON.stringify(text))
  })

  const fieldRef = useCallback(
    (node: HTMLInputElement | null) => {
      field.current = node
      ref(node)
    },
    [ref]
  )

  const apply = (nextPattern: string, nextGuide: string) => {
    const maskPlaceholder = nextGuide || undefined

    try {
      compileMask(nextPattern, { maskPlaceholder })
      setOptions({ mask: nextPattern, maskPlaceholder })
      setError('')
    } catch (error_) {
      setError((error_ as Error).message)
    }
  }

  useEffect(() => {
    const input = field.current

    const render = () => {
      const mask = input && getInputMask(input)

      if (!mask) {
        return
      }

      const { formatted, raw, complete, selection } = mask.state

      setView({
        formatted: JSON.stringify(formatted),
        raw: JSON.stringify(raw),
        complete: String(complete),
        selection: `${selection.start}–${selection.end}`
      })
    }

    render()
    input?.addEventListener('input', render)
    document.addEventListener('selectionchange', render)

    return () => {
      input?.removeEventListener('input', render)
      document.removeEventListener('selectionchange', render)
    }
  }, [options])

  return (
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label" htmlFor="imPlaygroundPattern">
          Pattern
        </label>
        <input
          className={`form-control font-monospace${error ? ' is-invalid' : ''}`}
          id="imPlaygroundPattern"
          value={pattern}
          spellCheck={false}
          aria-describedby="imPlaygroundError"
          aria-invalid={error ? true : undefined}
          onChange={event => {
            setPattern(event.currentTarget.value)
            apply(event.currentTarget.value, guide)
          }}
        />
        <div className="invalid-feedback" id="imPlaygroundError">
          {error}
        </div>
      </div>
      <div className="col-md-6">
        <label className="form-label" htmlFor="imPlaygroundPlaceholder">
          Placeholder
        </label>
        <input
          className="form-control font-monospace"
          id="imPlaygroundPlaceholder"
          value={guide}
          spellCheck={false}
          placeholder="none"
          onChange={event => {
            setGuide(event.currentTarget.value)
            apply(pattern, event.currentTarget.value)
          }}
        />
      </div>
      <div className="col-12">
        <label className="form-label" htmlFor="imPlaygroundField">
          Field
        </label>
        <input ref={fieldRef} className="form-control" id="imPlaygroundField" type="text" />
      </div>
      <dl className="col-12 row mt-3 mb-0">
        <dt className="col-sm-3">formatted</dt>
        <dd className="col-sm-9">
          <span className="font-monospace">{view.formatted}</span>
        </dd>
        <dt className="col-sm-3">raw</dt>
        <dd className="col-sm-9">
          <span className="font-monospace">{view.raw}</span>
        </dd>
        <dt className="col-sm-3">complete</dt>
        <dd className="col-sm-9">
          <span className="font-monospace">{view.complete}</span>
        </dd>
        <dt className="col-sm-3">selection</dt>
        <dd className="col-sm-9">
          <span className="font-monospace">{view.selection}</span>
        </dd>
        <dt className="col-sm-3">last rejected</dt>
        <dd className="col-sm-9">
          <span className="font-monospace">{rejected}</span>
        </dd>
      </dl>
    </div>
  )
}
```

Characters of the pattern: `0` a digit, `a` a letter, `*` a letter or a digit,
`\` makes the next character fixed. A placeholder character must not be one
the pattern accepts.

The hook throws for an invalid pattern or placeholder, so the example checks
both with `compileMask` before it passes them on, and reads the state of the
field with `getInputMask`.

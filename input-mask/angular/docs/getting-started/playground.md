# Angular Input Mask Playground

> Try a pattern and a placeholder and watch the formatted value, the raw value, completeness and the selection.

Change the pattern or the placeholder and type into the field.

```ts
import { JsonPipe } from '@angular/common'
import {
  Component,
  type ElementRef,
  afterRenderEffect,
  signal,
  viewChild
} from '@angular/core'
import {
  type InputMaskConfig,
  InputMaskDirective,
  type InputMaskReject
} from '@coreui/angular-input-mask'
import { compileMask } from '@coreui/input-mask'

@Component({
  selector: 'docs-input-mask-playground-example',
  imports: [InputMaskDirective, JsonPipe],
  template: `
    <div class="row g-3">
      <div class="col-md-6">
        <label class="form-label" for="imPlaygroundPattern">Pattern</label>
        <input
          #pattern
          class="form-control font-monospace"
          id="imPlaygroundPattern"
          value="+48 000 000 000"
          spellcheck="false"
          [class.is-invalid]="error()"
          [attr.aria-describedby]="error() ? 'imPlaygroundError' : null"
          [attr.aria-invalid]="error() ? 'true' : null"
          (input)="apply(pattern.value, guide.value)"
        />
        <div class="invalid-feedback" id="imPlaygroundError">{{ error() }}</div>
      </div>
      <div class="col-md-6">
        <label class="form-label" for="imPlaygroundPlaceholder">Placeholder</label>
        <input
          #guide
          class="form-control font-monospace"
          id="imPlaygroundPlaceholder"
          value=""
          spellcheck="false"
          placeholder="none"
          (input)="apply(pattern.value, guide.value)"
        />
      </div>
      <div class="col-12">
        <label class="form-label" for="imPlaygroundField">Field</label>
        <input
          #field
          #mask="cInputMask"
          class="form-control"
          id="imPlaygroundField"
          type="text"
          [cInputMask]="config()"
          (cInputMaskReject)="reject($event)"
          (cInputMaskValueChange)="rejected.set('')"
          (click)="readSelection()"
          (input)="readSelection()"
          (keyup)="readSelection()"
          (select)="readSelection()"
        />
      </div>
      <dl class="col-12 row mt-3 mb-0">
        <dt class="col-sm-3">formatted</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imPlaygroundFormatted">{{
            mask.formatted() | json
          }}</span>
        </dd>
        <dt class="col-sm-3">raw</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imPlaygroundRaw">{{ mask.raw() | json }}</span>
        </dd>
        <dt class="col-sm-3">complete</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imPlaygroundComplete">{{ mask.complete() }}</span>
        </dd>
        <dt class="col-sm-3">selection</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imPlaygroundSelection">{{ selection() }}</span>
        </dd>
        <dt class="col-sm-3">last rejected</dt>
        <dd class="col-sm-9">
          <span class="font-monospace" id="imPlaygroundRejected">{{ rejected() }}</span>
        </dd>
      </dl>
    </div>
  `
})
export class InputMaskPlaygroundExample {
  readonly config = signal<InputMaskConfig>({ mask: '+48 000 000 000' })
  readonly error = signal('')
  readonly field = viewChild<ElementRef<HTMLInputElement>>('field')
  readonly rejected = signal('')
  readonly selection = signal('')

  constructor() {
    afterRenderEffect(() => {
      this.config()
      this.readSelection()
    })
  }

  apply(mask: string, placeholder: string) {
    const maskPlaceholder = placeholder || undefined

    try {
      compileMask(mask, { maskPlaceholder })
    } catch (error) {
      this.error.set((error as Error).message)

      return
    }

    this.error.set('')
    this.config.set({ mask, maskPlaceholder })
  }

  readSelection() {
    const field = this.field()?.nativeElement

    if (field) {
      this.selection.set(`${field.selectionStart}–${field.selectionEnd}`)
    }
  }

  reject({ text }: InputMaskReject) {
    this.rejected.set(JSON.stringify(text))
  }
}
```

Characters of the pattern: `0` a digit, `a` a letter, `*` a letter or a digit,
`\` makes the next character fixed. A placeholder character must not be one
the pattern accepts.

The playground checks a pattern with `compileMask` before it passes it to the
directive, so a pattern still being typed shows its error and the field keeps
the last valid mask.

# React Stepper Component – Multi-Step Form Wizard for React

> Show progress through a sequence of steps and build multi-step wizards with the React Stepper component: panes or vertical content, clickable or plain steps, composition for complex steppers and a hook for your own validation.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

The React Stepper shows where the user is in a sequence of steps, moves between them and shows the content of the current one. Your page decides whether the user may go on, through [`beforeStepChange`](#checking-a-step-before-moving-on).

## How it works

- Pass `steps` for a simple stepper, or build a complex one from components (`CStepperSteps`, `CStep`, `CStepButton`, `CStepperContent`, `CStepperPane`, `CStepContent`), as in [Composition](#composition).
- Each step draws its number in a circle and the line to the next step. The steps before the current one get a check mark.
- In the default layout, steps that do not fit in the row move to the next one, so the stepper does not widen the page on a narrow screen.
- Steps are not clickable by default: the user moves with your buttons. `clickableSteps` (or `CStepButton`) lets the user open a step by clicking it.
- The stepper is a navigation. It does not validate forms: it asks your page before each step forward.

## Example

Each step of `steps` has a `label` and a `content`. The content of the current step shows in a pane after the steps. Here the buttons in each pane drive the stepper through its ref.

```html
import React, { useEffect, useRef, useState } from 'react'
import { CButton } from '@coreui/react'
import { CStepper } from '@coreui/react-pro'
import type { StepperRef } from '@coreui/react-pro/src/components/stepper/types'

export const StepperExample = () => {
  const stepperRef = useRef<StepperRef>(null)
  const messageRef = useRef<HTMLParagraphElement>(null)
  const [finish, setFinish] = useState(false)

  const next = (
    <CButton theme="primary" onClick={() => stepperRef.current?.next()}>
      Next
    </CButton>
  )
  const prev = (
    <CButton theme="secondary" onClick={() => stepperRef.current?.prev()}>
      Previous
    </CButton>
  )

  useEffect(() => {
    if (finish) {
      messageRef.current?.focus()
    }
  }, [finish])

  return (
    <>
      <CStepper
        aria-label="Checkout"
        defaultActiveStepNumber={2}
        steps={[
          {
            label: 'Account',
            content: (
              <>
                <p>Create your account.</p>
                {next}
              </>
            ),
          },
          {
            label: 'Shipping',
            content: (
              <>
                <p>Where should we send your order?</p>
                {prev} {next}
              </>
            ),
          },
          {
            label: 'Payment',
            content: (
              <>
                <p>Choose how to pay.</p>
                {prev}{' '}
                <CButton theme="success" onClick={() => stepperRef.current?.finish()}>
                  Finish
                </CButton>
              </>
            ),
          },
        ]}
        onFinish={() => setFinish(true)}
        onReset={() => setFinish(false)}
        ref={stepperRef}
      />
      {finish && (
        <>
          <p ref={messageRef} tabIndex={-1}>
            All steps are complete.
          </p>
          <CButton theme="danger" onClick={() => stepperRef.current?.reset()}>
            Reset
          </CButton>
        </>
      )}
    </>
  )
}
```

## Clickable steps

Add `clickableSteps` to render the label of each step as a button. In linear mode the user can open the steps already done and the next one; the buttons of later steps are disabled.

```html
import React from 'react'
import { CButton } from '@coreui/react'
import { CStepper } from '@coreui/react-pro'

export const StepperClickableExample = () => {
  return (
    <CStepper
      aria-label="Checkout"
      clickableSteps
      steps={[
        { label: 'Account', content: <p>Create your account.</p> },
        { label: 'Shipping', content: <p>Where should we send your order?</p> },
        { label: 'Payment', content: <p>Choose how to pay.</p> },
      ]}
      actions={({ isLast, next }) =>
        !isLast && (
          <CButton theme="primary" onClick={next}>
            Next
          </CButton>
        )
      }
    />
  )
}
```

## Labels under the circles

By default each label sits beside its circle, with the line after the label. `stepButtonLayout="vertical"` puts the label under the circle.

```html
import React from 'react'
import { CStepper } from '@coreui/react-pro'

export const StepperVerticalIndicatorLayoutExample = () => {
  return (
    <CStepper
      aria-label="Checkout"
      clickableSteps
      defaultActiveStepNumber={2}
      stepButtonLayout="vertical"
      steps={['Account', 'Shipping', 'Payment']}
    />
  )
}
```

## Custom indicators

`indicator` replaces the number of a step, for example with an icon. A complete step still shows the check mark.

```html
import React from 'react'
import CIcon from '@coreui/icons-react'
import { cilCreditCard, cilHome, cilUser } from '@coreui/icons'
import { CStepper } from '@coreui/react-pro'

export const StepperIndicatorExample = () => {
  return (
    <CStepper
      aria-label="Checkout"
      clickableSteps
      steps={[
        { label: 'Account', indicator: <CIcon icon={cilUser} /> },
        { label: 'Shipping', indicator: <CIcon icon={cilHome} /> },
        { label: 'Payment', indicator: <CIcon icon={cilCreditCard} /> },
      ]}
    />
  )
}
```

## Vertical layout

With `layout="vertical"` the steps stack vertically and the content of each step opens under its label. Changing the step collapses one content and expands the other, and `onStepChanged` fires once the new content is open. Keep the buttons in the content of each step, and let them act only for the current step, as the example does: the content of the previous step stays on screen while it collapses, so a double click on **Next** would otherwise reach it twice.

```html
import React, { useEffect, useRef, useState } from 'react'
import { CButton } from '@coreui/react'
import { CStepper } from '@coreui/react-pro'
import type { StepperRef } from '@coreui/react-pro/src/components/stepper/types'

export const StepperVerticalLayoutExample = () => {
  const stepperRef = useRef<StepperRef>(null)
  const messageRef = useRef<HTMLParagraphElement>(null)
  const [currentStep, setCurrentStep] = useState(1)
  const [finish, setFinish] = useState(false)

  const goTo = (step: number, action: 'next' | 'prev' | 'finish') => {
    if (step === currentStep) {
      stepperRef.current?.[action]()
    }
  }

  const buttons = (step: number, last = false) => (
    <div className="d-flex gap-2">
      <CButton theme="secondary" onClick={() => goTo(step, 'prev')}>
        Previous
      </CButton>
      {last ? (
        <CButton theme="success" onClick={() => goTo(step, 'finish')}>
          Finish
        </CButton>
      ) : (
        <CButton theme="primary" onClick={() => goTo(step, 'next')}>
          Next
        </CButton>
      )}
    </div>
  )

  useEffect(() => {
    if (finish) {
      messageRef.current?.focus()
    }
  }, [finish])

  return (
    <>
      <CStepper
        aria-label="Sign up"
        layout="vertical"
        steps={[
          {
            label: 'Account',
            content: (
              <>
                <p>Create your account.</p>
                {buttons(1)}
              </>
            ),
          },
          {
            label: 'Profile',
            content: (
              <>
                <p>Tell us about yourself.</p>
                {buttons(2)}
              </>
            ),
          },
          {
            label: 'Confirmation',
            content: (
              <>
                <p>Check your details.</p>
                {buttons(3, true)}
              </>
            ),
          },
        ]}
        onFinish={() => setFinish(true)}
        onReset={() => setFinish(false)}
        onStepChange={setCurrentStep}
        ref={stepperRef}
      />
      {finish && (
        <>
          <p ref={messageRef} tabIndex={-1}>
            All steps are complete.
          </p>
          <CButton theme="danger" onClick={() => stepperRef.current?.reset()}>
            Reset
          </CButton>
        </>
      )}
    </>
  )
}
```

## Non-linear

By default the user moves one step forward at a time. Set `linear={false}` to let the user open any clickable step. Moving forward still asks [`beforeStepChange`](#checking-a-step-before-moving-on).

```html
import React from 'react'
import { CStepper } from '@coreui/react-pro'

export const StepperNonLinearExample = () => {
  return (
    <CStepper
      aria-label="Survey"
      clickableSteps
      linear={false}
      steps={[
        { label: 'About you', content: <p>A few questions about you.</p> },
        { label: 'Your work', content: <p>A few questions about your work.</p> },
        { label: 'Feedback', content: <p>Anything else?</p> },
      ]}
    />
  )
}
```

## Composition

For a stepper whose steps hold more than a label, build it from components instead of `steps`:

- `CStepperSteps` renders the list of steps and `CStep` one step, with an optional `indicator`.
- `CStepButton` makes a step clickable; a `CStep` without it shows its children as the label. Call `event.preventDefault()` in its `onClick` to keep the current step.
- `CStepperContent` holds one `CStepperPane` per step, paired with the steps by order.
- In the vertical layout, `CStepContent` in a `CStep` holds the content of that step.

Each step is as wide as its label, and the lines take the free room. For steps of equal width, add `className="w-100"` to every `CStep` but the last, `.flex-{breakpoint}-shrink-0` to the last one and [`.flex-{breakpoint}-nowrap`](https://coreui.io/react/docs/utilities/flex/#wrap) to `CStepperSteps`. Below the breakpoint the steps stand one under another.

The stepper reads its steps from its children while it renders, so put `CStepperSteps` and `CStepperContent` directly in `CStepper`, each `CStep` directly in `CStepperSteps` and each `CStepperPane` directly in `CStepperContent`. Fragments and conditions at those levels work. A part wrapped in your own component still counts as a step, but the stepper then treats the steps as a plain list instead of tabs and warns once in development.

```html
import React from 'react'
import CIcon from '@coreui/icons-react'
import { cilCreditCard } from '@coreui/icons'
import {
  CStep,
  CStepButton,
  CStepper,
  CStepperContent,
  CStepperPane,
  CStepperSteps,
} from '@coreui/react-pro'

export const StepperCompositionExample = () => {
  return (
    <CStepper defaultActiveStepNumber={2}>
      <CStepperSteps aria-label="Checkout">
        <CStep>
          <CStepButton>Account</CStepButton>
        </CStep>
        <CStep>
          <CStepButton>
            Shipping
            <span className="badge badge-subtle theme-warning ms-2">Express</span>
          </CStepButton>
        </CStep>
        <CStep indicator={<CIcon icon={cilCreditCard} />}>
          <CStepButton>Payment</CStepButton>
        </CStep>
      </CStepperSteps>
      <CStepperContent>
        <CStepperPane>
          <p>Create your account.</p>
        </CStepperPane>
        <CStepperPane>
          <p>Where should we send your order?</p>
        </CStepperPane>
        <CStepperPane>
          <p>Choose how to pay.</p>
        </CStepperPane>
      </CStepperContent>
    </CStepper>
  )
}
```

## Shared action buttons

Pass a function to `actions` to render **Previous**, **Next** and **Finish** once, in a `.stepper-actions` container after the step content. The function receives the 1-based `step`, `isFirst` and `isLast`, and the `next`, `prev`, `finish` and `reset` actions, so you decide which buttons to show; the container is hidden once the stepper is finished. Focus stays on the button the user pressed while it stays rendered; when it is no longer rendered or is disabled, for example **Next** on the last step, focus moves to the label of the new step. In a vertical stepper, once the content of the new step has expanded, the label or button of that step is scrolled to the middle of the viewport when it still has focus and the content that closed above it moved it out of view. Focus that stays on **Next** does not tell a screen reader that the step changed, so the example announces the label of the new step with [`announce()`](https://coreui.io/react/docs/accessibility/screen-readers/#announcing-messages) in `onStepChanged`, unless focus ends in the list of steps. It checks in a microtask, because the stepper moves focus after `onStepChanged`. Use `actions` in the horizontal layout; in the vertical layout keep the buttons in the content of each step.

```html
import React, { useEffect, useRef, useState } from 'react'
import { CButton } from '@coreui/react'
import { announce, CStepper } from '@coreui/react-pro'
import type { StepperRef } from '@coreui/react-pro/src/components/stepper/types'

export const StepperActionsExample = () => {
  const stepperRef = useRef<StepperRef>(null)
  const messageRef = useRef<HTMLParagraphElement>(null)
  const [finish, setFinish] = useState(false)

  const steps = [
    { label: 'Step 1', content: <p>The first step of the wizard.</p> },
    { label: 'Step 2', content: <p>The second step of the wizard.</p> },
    { label: 'Step 3', content: <p>The last step of the wizard.</p> },
  ]

  const announceStep = (stepNumber: number) => {
    queueMicrotask(() => {
      if (!document.activeElement?.closest('.stepper-steps')) {
        announce(steps[stepNumber - 1].label)
      }
    })
  }

  useEffect(() => {
    if (finish) {
      messageRef.current?.focus()
    }
  }, [finish])

  return (
    <>
      <CStepper
        aria-label="Wizard"
        clickableSteps
        steps={steps}
        actions={({ isFirst, isLast, next, prev, finish }) => (
          <>
            <CButton theme="secondary" disabled={isFirst} onClick={prev}>
              Previous
            </CButton>
            {!isLast && (
              <CButton theme="primary" onClick={next}>
                Next
              </CButton>
            )}
            {isLast && (
              <CButton theme="success" onClick={finish}>
                Finish
              </CButton>
            )}
          </>
        )}
        onFinish={() => setFinish(true)}
        onReset={() => setFinish(false)}
        onStepChanged={announceStep}
        ref={stepperRef}
      />
      {finish && (
        <>
          <p ref={messageRef} tabIndex={-1}>
            All steps are complete.
          </p>
          <CButton theme="danger" onClick={() => stepperRef.current?.reset()}>
            Reset
          </CButton>
        </>
      )}
    </>
  )
}
```

## After the last step

`finish()` works on the last step. It asks `beforeStepChange`, marks every step complete, closes the content and disables the step buttons, so nothing in the stepper can take focus. Show your own completion message and move focus to it once it is rendered: in an effect that runs when your `finish` state turns `true`. Give the message `tabIndex={-1}` so it can take focus. `reset()` returns to the step the stepper started on.

```html
import React, { useEffect, useRef, useState } from 'react'
import { CButton } from '@coreui/react'
import { CStepper } from '@coreui/react-pro'
import type { StepperRef } from '@coreui/react-pro/src/components/stepper/types'

export const StepperFinishExample = () => {
  const stepperRef = useRef<StepperRef>(null)
  const messageRef = useRef<HTMLParagraphElement>(null)
  const [currentStep, setCurrentStep] = useState(1)
  const [finish, setFinish] = useState(false)

  const steps = [
    { label: 'Step 1', content: <p>The first step of the wizard.</p> },
    { label: 'Step 2', content: <p>The last step of the wizard.</p> },
  ]

  useEffect(() => {
    if (finish) {
      messageRef.current?.focus()
    }
  }, [finish])

  return (
    <>
      <CStepper
        aria-label="Wizard"
        steps={steps}
        onFinish={() => setFinish(true)}
        onReset={() => setFinish(false)}
        onStepChange={setCurrentStep}
        ref={stepperRef}
      />
      {finish && (
        <p ref={messageRef} tabIndex={-1}>
          All steps are complete.
        </p>
      )}
      <div className="d-flex gap-3">
        {!finish && currentStep > 1 && (
          <CButton theme="secondary" onClick={() => stepperRef.current?.prev()}>
            Previous
          </CButton>
        )}
        {!finish && currentStep < steps.length && (
          <CButton theme="primary" onClick={() => stepperRef.current?.next()}>
            Next
          </CButton>
        )}
        {!finish && currentStep === steps.length && (
          <CButton theme="success" onClick={() => stepperRef.current?.finish()}>
            Finish
          </CButton>
        )}
        {finish && (
          <CButton theme="danger" onClick={() => stepperRef.current?.reset()}>
            Reset
          </CButton>
        )}
      </div>
    </>
  )
}
```

## Checking a step before moving on

The stepper does not look into its steps. Before every step forward and before finishing, it calls `beforeStepChange` with `{ from, to, finish }`: the number of the step the user leaves, the number of the step they go to (`null` when finishing) and whether this is the finish. Return `false` to stay on the step; any other value lets the user go on. Going back and `reset()` do not call it, and neither does a change of `activeStepNumber` from your component. A refused step does not move focus or announce anything, so tell the user why: move focus to the cause, as the form examples below do, or announce it with [`announce()`](https://coreui.io/react/docs/accessibility/screen-readers/#announcing-messages).

The function runs synchronously. To check a step on the server, do it in your own **Next** button and call `next()` once the answer comes, and let `beforeStepChange` pass only a step that button has checked.

### With CForm

Give each step a [`CForm`](https://coreui.io/react/docs/forms/validation/) with `validate` and `noValidate`. In `beforeStepChange`, call `requestSubmit()` on the form of the step: `CForm` marks the invalid controls, links their messages and moves focus to the first. Return `checkValidity()`. `onSubmit` only stops the submit.

```html
import React, { useEffect, useRef, useState } from 'react'
import { CButton, CCol, CForm, CFormInput } from '@coreui/react'
import { CStepper } from '@coreui/react-pro'

export const StepperFormValidationExample = () => {
  const formsRef = useRef<(HTMLFormElement | null)[]>([])
  const messageRef = useRef<HTMLParagraphElement>(null)
  const [finish, setFinish] = useState(false)

  const form = (index: number, children: React.ReactNode) => (
    <CForm
      className="row g-3 mb-3"
      noValidate
      validate
      onSubmit={(event) => event.preventDefault()}
      ref={(element) => {
        formsRef.current[index] = element
      }}
    >
      {children}
    </CForm>
  )

  useEffect(() => {
    if (finish) {
      messageRef.current?.focus()
    }
  }, [finish])

  return (
    <>
      <CStepper
        aria-label="Sign up"
        beforeStepChange={({ from }) => {
          const stepForm = formsRef.current[from - 1]

          if (!stepForm) {
            return true
          }

          stepForm.requestSubmit()
          return stepForm.checkValidity()
        }}
        steps={[
          {
            label: 'Account',
            content: form(
              0,
              <CCol md={6}>
                <CFormInput
                  type="email"
                  label="Email"
                  feedbackInvalid="Enter your email address."
                  required
                />
              </CCol>
            ),
          },
          {
            label: 'Address',
            content: form(
              1,
              <CCol md={6}>
                <CFormInput label="City" feedbackInvalid="Enter your city." required />
              </CCol>
            ),
          },
        ]}
        actions={({ isFirst, isLast, next, prev, finish }) => (
          <>
            {!isFirst && (
              <CButton theme="secondary" onClick={prev}>
                Previous
              </CButton>
            )}
            <CButton theme={isLast ? 'success' : 'primary'} onClick={isLast ? finish : next}>
              {isLast ? 'Finish' : 'Next'}
            </CButton>
          </>
        )}
        onFinish={() => setFinish(true)}
      />
      {finish && (
        <p ref={messageRef} tabIndex={-1}>
          Your account is ready.
        </p>
      )}
    </>
  )
}
```

### With the browser's messages

Leave out `noValidate` and return `reportValidity()`. The browser shows its message on the first invalid field.

```html
import React, { useEffect, useRef, useState } from 'react'
import { CButton, CFormInput } from '@coreui/react'
import { CStepper } from '@coreui/react-pro'

export const StepperBrowserValidationExample = () => {
  const formsRef = useRef<(HTMLFormElement | null)[]>([])
  const messageRef = useRef<HTMLParagraphElement>(null)
  const [finish, setFinish] = useState(false)

  const form = (index: number, children: React.ReactNode) => (
    <form
      className="mb-3"
      onSubmit={(event) => event.preventDefault()}
      ref={(element) => {
        formsRef.current[index] = element
      }}
    >
      {children}
    </form>
  )

  useEffect(() => {
    if (finish) {
      messageRef.current?.focus()
    }
  }, [finish])

  return (
    <>
      <CStepper
        aria-label="Sign up"
        beforeStepChange={({ from }) => formsRef.current[from - 1]?.reportValidity() ?? true}
        steps={[
          {
            label: 'Account',
            content: form(0, <CFormInput type="email" label="Email" required />),
          },
          { label: 'Address', content: form(1, <CFormInput label="City" required />) },
        ]}
        actions={({ isFirst, isLast, next, prev, finish }) => (
          <>
            {!isFirst && (
              <CButton theme="secondary" onClick={prev}>
                Previous
              </CButton>
            )}
            <CButton theme={isLast ? 'success' : 'primary'} onClick={isLast ? finish : next}>
              {isLast ? 'Finish' : 'Next'}
            </CButton>
          </>
        )}
        onFinish={() => setFinish(true)}
      />
      {finish && (
        <p ref={messageRef} tabIndex={-1}>
          Your account is ready.
        </p>
      )}
    </>
  )
}
```

The forms of the steps are yours, and so is their reset: `reset()` does not reset them. Reset them in `onReset` when the wizard should start empty.

## Theme variants

The [`theme`](https://coreui.io/react/docs/customize/components/#theme-variants) property colors the reached steps and the lines between them:

```html
import React from 'react'
import { CStepper } from '@coreui/react-pro'

export const StepperThemingExample = () => {
  return (
    <CStepper
      aria-label="Sign up"
      theme="success"
      defaultActiveStepNumber={3}
      steps={[{ label: 'Account' }, { label: 'Profile' }, { label: 'Confirmation' }]}
    />
  )
}
```

## Controlled and uncontrolled

| | prop | who owns the active step |
| --- | --- | --- |
| Uncontrolled | `defaultActiveStepNumber` | the stepper, from that starting point |
| Controlled | `activeStepNumber` | your component |

`onStepChange` fires in both modes with the 1-based number of the step the user moves to, after `beforeStepChange` let it. `onStepChanged` fires once the new step is shown, also when you change `activeStepNumber` yourself, and in the vertical layout once the content of the step has expanded.

### Controlled

Pass `activeStepNumber` and the stepper renders exactly what you pass. Feed `onStepChange` back, or nothing moves. Drive it from your own buttons through the ref (`next()`, `prev()`), not by setting the step yourself: a change of `activeStepNumber` does not ask `beforeStepChange`.

```html
import React, { useRef, useState } from 'react'
import { CButton } from '@coreui/react'
import { CStepper } from '@coreui/react-pro'
import type { StepperRef } from '@coreui/react-pro/src/components/stepper/types'

export const StepperControlledExample = () => {
  const stepperRef = useRef<StepperRef>(null)
  const [step, setStep] = useState(1)

  return (
    <>
      <CStepper
        activeStepNumber={step}
        aria-label="Sign up"
        onStepChange={setStep}
        ref={stepperRef}
        steps={['Account', 'Profile', 'Confirmation']}
      />
      <p className="mt-3">Step {step} of 3</p>
      <div className="d-flex gap-3">
        <CButton theme="secondary" disabled={step === 1} onClick={() => stepperRef.current?.prev()}>
          Back
        </CButton>
        <CButton theme="primary" disabled={step === 3} onClick={() => stepperRef.current?.next()}>
          Next
        </CButton>
      </div>
    </>
  )
}
```

## Imperative ref

Attach a ref to drive the stepper from your own buttons: `next()`, `prev()`, `finish()` and `reset()`. `next()` finishes the stepper on the last step; `finish()` called before the last step does nothing.

```tsx
const stepperRef = useRef<StepperRef>(null)

<CStepper steps={steps} ref={stepperRef} />
<CButton onClick={() => stepperRef.current?.prev()}>Previous</CButton>
<CButton onClick={() => stepperRef.current?.next()}>Next</CButton>
```

## Accessibility

The stepper picks one of two patterns from its steps:

- **Tabs**, when every step has a button and the stepper has panes. The list gets `role="tablist"`, each step `role="presentation"`, and each button `role="tab"`, `aria-selected` and `aria-controls`. Each pane gets `role="tabpanel"`, `tabIndex={0}` and the name of its step. Only the current step's button is in the <kbd>Tab</kbd> order; the arrow keys move between the steps.
- **A list** in every other case: steps without buttons, a mix of both, the vertical layout, or no panes. The list and its items keep their native roles. Each step button that is not disabled is in the <kbd>Tab</kbd> order. A button whose step has content gets `aria-expanded` and `aria-controls`, and the current one `aria-disabled`. Panes and step contents get `role="region"` and the name of their step.

`aria-current="step"` marks the current step, on its button or, in a step without a button, on the step. Screen readers read that state on a button only, so in a step without a button the stepper adds visually hidden text to its label, `current step` by default. Translate it with `ariaCurrentStepLabel`. Measured with VoiceOver in Chrome on macOS; other screen readers are not measured yet.

Give the steps a name: `aria-label` or `aria-labelledby` on `CStepper` with `steps`, which passes it to the list, or on `CStepperSteps`.

When a step change takes focus away, for example from a **Next** button in the content being closed or one that is no longer rendered, focus moves to the label of the new step. A button that stays rendered and enabled, in `actions` or outside the stepper, keeps focus; announce the new step in `onStepChanged` then. Finishing does not move focus: move it to your completion message.

### Keyboard support

| Key | Function |
| --- | --- |
| <kbd>ArrowLeft</kbd> / <kbd>ArrowUp</kbd> | Moves focus to the previous step button. In a right-to-left layout <kbd>ArrowLeft</kbd> moves to the next one. |
| <kbd>ArrowRight</kbd> / <kbd>ArrowDown</kbd> | Moves focus to the next step button. In a right-to-left layout <kbd>ArrowRight</kbd> moves to the previous one. |
| <kbd>Home</kbd> / <kbd>End</kbd> | Moves focus to the first or last step button. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Opens the step of the focused button. |

The arrow keys work in the tabs pattern and in the vertical layout, skip disabled buttons and wrap from the last step to the first. In a horizontal list without panes they are left to the page. A key pressed with <kbd>Alt</kbd>, <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> is left to the browser.

## API

- [&lt;CStepper /&gt;](./api/#cstepper)
- [&lt;CStepperSteps /&gt;](./api/#csteppersteps)
- [&lt;CStep /&gt;](./api/#cstep)
- [&lt;CStepButton /&gt;](./api/#cstepbutton)
- [&lt;CStepContent /&gt;](./api/#cstepcontent)
- [&lt;CStepperContent /&gt;](./api/#csteppercontent)
- [&lt;CStepperPane /&gt;](./api/#cstepperpane)

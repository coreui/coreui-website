# Vue Stepper Component – Multi-Step Form Wizard for Vue.js

> Show progress through a sequence of steps and build multi-step wizards with the Vue Stepper component: panes or vertical content, clickable or plain steps, composition for complex steppers and a hook for your own validation.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=vue&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

The Vue Stepper shows where the user is in a sequence of steps, moves between them and shows the content of the current one. Your page decides whether the user may go on, through [`before-step-change`](#checking-a-step-before-moving-on).

## How it works

- Pass `steps` and a `#step-N` slot per step for a simple stepper, or build a complex one from components (`CStepperSteps`, `CStep`, `CStepButton`, `CStepperContent`, `CStepperPane`, `CStepContent`), as in [Composition](#composition).
- Each step draws its number in a circle and the line to the next step. The steps before the current one get a check mark.
- In the default layout, steps that do not fit in the row move to the next one, so the stepper does not widen the page on a narrow screen.
- Steps are not clickable by default: the user moves with your buttons. `clickable-steps` (or `CStepButton`) lets the user open a step by clicking it.
- The stepper is a navigation. It does not validate forms: it asks your page before each step forward.

## Example

Each step of `steps` is a label, and the `#step-N` slot holds the content of step N (counted from 1). The content of the current step shows in a pane after the steps. Here the buttons in each pane drive the stepper through its ref.

```html
<script setup>
import { ref, watch } from 'vue'
import { CButton } from '@coreui/vue'
import { CStepper } from '@coreui/vue-pro'

const stepperRef = ref()
const messageRef = ref()
const finish = ref(false)

watch(
  finish,
  (value) => {
    if (value) {
      messageRef.value?.focus()
    }
  },
  { flush: 'post' }
)
</script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      aria-label="Checkout"
      :active-step-number="2"
      :steps="['Account', 'Shipping', 'Payment']"
      @finish="finish = true"
      @reset="finish = false"
    >
      <template #step-1>
        <p>Create your account.</p>
        <CButton theme="primary" @click="stepperRef?.next()">Next</CButton>
      </template>
      <template #step-2>
        <p>Where should we send your order?</p>
        <CButton theme="secondary" @click="stepperRef?.prev()">Previous</CButton>
        <CButton theme="primary" @click="stepperRef?.next()">Next</CButton>
      </template>
      <template #step-3>
        <p>Choose how to pay.</p>
        <CButton theme="secondary" @click="stepperRef?.prev()">Previous</CButton>
        <CButton theme="success" @click="stepperRef?.finish()">Finish</CButton>
      </template>
    </CStepper>
    <template v-if="finish">
      <p ref="messageRef" tabindex="-1">All steps are complete.</p>
      <CButton theme="danger" @click="stepperRef?.reset()">Reset</CButton>
    </template>
  </div>
</template>
```

## Clickable steps

Add `clickable-steps` to render the label of each step as a button. In linear mode the user can open the steps already done and the next one; the buttons of later steps are disabled.

```html
<script setup>
import { CButton } from '@coreui/vue'
import { CStepper } from '@coreui/vue-pro'
</script>

<template>
  <CStepper aria-label="Checkout" clickable-steps :steps="['Account', 'Shipping', 'Payment']">
    <template #step-1>
      <p>Create your account.</p>
    </template>
    <template #step-2>
      <p>Where should we send your order?</p>
    </template>
    <template #step-3>
      <p>Choose how to pay.</p>
    </template>
    <template #actions="{ isLast, next }">
      <CButton v-if="!isLast" theme="primary" @click="next">Next</CButton>
    </template>
  </CStepper>
</template>
```

## Labels under the circles

By default each label sits beside its circle, with the line after the label. `step-button-layout="vertical"` puts the label under the circle.

```html
<script setup>
import { CStepper } from '@coreui/vue-pro'
</script>

<template>
  <CStepper
    aria-label="Checkout"
    clickable-steps
    :active-step-number="2"
    step-button-layout="vertical"
    :steps="['Account', 'Shipping', 'Payment']"
  />
</template>
```

## Custom indicators

`indicator` in a step of `steps` replaces its number, for example with an icon. A complete step still shows the check mark.

```html
<script setup>
import { h } from 'vue'
import { CIcon } from '@coreui/icons-vue'
import { cilCreditCard, cilHome, cilUser } from '@coreui/icons'
import { CStepper } from '@coreui/vue-pro'

const steps = [
  { label: 'Account', indicator: h(CIcon, { icon: cilUser }) },
  { label: 'Shipping', indicator: h(CIcon, { icon: cilHome }) },
  { label: 'Payment', indicator: h(CIcon, { icon: cilCreditCard }) },
]
</script>

<template>
  <CStepper aria-label="Checkout" clickable-steps :steps="steps" />
</template>
```

## Vertical layout

With `layout="vertical"` the steps stack vertically and the content of each step opens under its label. Changing the step collapses one content and expands the other, and `stepChanged` is emitted once the new content is open. Keep the buttons in the content of each step, and let them act only for the current step, as the example does: the content of the previous step stays on screen while it collapses, so a double click on **Next** would otherwise reach it twice.

```html
<script setup>
import { ref, watch } from 'vue'
import { CButton } from '@coreui/vue'
import { CStepper } from '@coreui/vue-pro'

const stepperRef = ref()
const messageRef = ref()
const currentStep = ref(1)
const finish = ref(false)

const goTo = (step, action) => {
  if (step === currentStep.value) {
    stepperRef.value?.[action]()
  }
}

watch(
  finish,
  (value) => {
    if (value) {
      messageRef.value?.focus()
    }
  },
  { flush: 'post' }
)
</script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      aria-label="Sign up"
      layout="vertical"
      :steps="['Account', 'Profile', 'Confirmation']"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="currentStep = $event"
    >
      <template #step-1>
        <p>Create your account.</p>
        <div class="d-flex gap-2">
          <CButton theme="secondary" @click="goTo(1, 'prev')">Previous</CButton>
          <CButton theme="primary" @click="goTo(1, 'next')">Next</CButton>
        </div>
      </template>
      <template #step-2>
        <p>Tell us about yourself.</p>
        <div class="d-flex gap-2">
          <CButton theme="secondary" @click="goTo(2, 'prev')">Previous</CButton>
          <CButton theme="primary" @click="goTo(2, 'next')">Next</CButton>
        </div>
      </template>
      <template #step-3>
        <p>Check your details.</p>
        <div class="d-flex gap-2">
          <CButton theme="secondary" @click="goTo(3, 'prev')">Previous</CButton>
          <CButton theme="success" @click="goTo(3, 'finish')">Finish</CButton>
        </div>
      </template>
    </CStepper>
    <template v-if="finish">
      <p ref="messageRef" tabindex="-1">All steps are complete.</p>
      <CButton theme="danger" @click="stepperRef?.reset()">Reset</CButton>
    </template>
  </div>
</template>
```

## Non-linear

By default the user moves one step forward at a time. Set `:linear="false"` to let the user open any clickable step. Moving forward still asks [`before-step-change`](#checking-a-step-before-moving-on).

```html
<script setup>
import { CStepper } from '@coreui/vue-pro'
</script>

<template>
  <CStepper
    aria-label="Survey"
    clickable-steps
    :linear="false"
    :steps="['About you', 'Your work', 'Feedback']"
  >
    <template #step-1>
      <p>A few questions about you.</p>
    </template>
    <template #step-2>
      <p>A few questions about your work.</p>
    </template>
    <template #step-3>
      <p>Anything else?</p>
    </template>
  </CStepper>
</template>
```

## Composition

For a stepper whose steps hold more than a label, build it from components instead of `steps`:

- `CStepperSteps` renders the list of steps and `CStep` one step, with an optional `indicator`.
- `CStepButton` makes a step clickable; a `CStep` without it shows its content as the label. Call `event.preventDefault()` in its `@click` handler to keep the current step.
- `CStepperContent` holds one `CStepperPane` per step, paired with the steps by order.
- In the vertical layout, `CStepContent` in a `CStep` holds the content of that step.

Each step is as wide as its label, and the lines take the free room. For steps of equal width, add `class="w-100"` to every `CStep` but the last, `.flex-{breakpoint}-shrink-0` to the last one and [`.flex-{breakpoint}-nowrap`](https://coreui.io/vue/docs/utilities/flex/#wrap) to `CStepperSteps`. Below the breakpoint the steps stand one under another.

The stepper reads its steps from its slot while it renders, so put `CStepperSteps` and `CStepperContent` directly in `CStepper`, each `CStep` directly in `CStepperSteps` and each `CStepperPane` directly in `CStepperContent`. `v-for` and `v-if` at those levels work. A part wrapped in your own component still counts as a step, but the stepper then treats the steps as a plain list instead of tabs and warns once in development.

```html
<script setup>
import { h } from 'vue'
import { CIcon } from '@coreui/icons-vue'
import { cilCreditCard } from '@coreui/icons'
import {
  CStep,
  CStepButton,
  CStepper,
  CStepperContent,
  CStepperPane,
  CStepperSteps,
} from '@coreui/vue-pro'

const paymentIcon = h(CIcon, { icon: cilCreditCard })
</script>

<template>
  <CStepper :active-step-number="2">
    <CStepperSteps aria-label="Checkout">
      <CStep>
        <CStepButton>Account</CStepButton>
      </CStep>
      <CStep>
        <CStepButton>
          Shipping
          <span class="badge badge-subtle theme-warning ms-2">Express</span>
        </CStepButton>
      </CStep>
      <CStep :indicator="paymentIcon">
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
</template>
```

## Shared action buttons

Use the `#actions` slot to render **Previous**, **Next** and **Finish** once, in a `.stepper-actions` container after the step content. The slot receives the 1-based `step`, `isFirst` and `isLast`, and the `next`, `prev`, `finish` and `reset` actions, so you decide which buttons to show; the container is hidden once the stepper is finished. Focus stays on the button the user pressed while it stays rendered; when it is no longer rendered or is disabled, for example **Next** on the last step, focus moves to the label of the new step. In a vertical stepper, once the content of the new step has expanded, the label or button of that step is scrolled to the middle of the viewport when it still has focus and the content that closed above it moved it out of view. Focus that stays on **Next** does not tell a screen reader that the step changed, so the example announces the label of the new step with [`announce()`](https://coreui.io/vue/docs/accessibility/screen-readers/#announcing-messages) on `stepChanged`, unless focus ends in the list of steps. It checks in a microtask, because the stepper moves focus after `stepChanged`. Use the slot in the horizontal layout; in the vertical layout keep the buttons in the content of each step.

```html
<script setup>
import { ref, watch } from 'vue'
import { CButton, CStepper, announce } from '@coreui/vue-pro'

const stepperRef = ref()
const messageRef = ref()
const finish = ref(false)

const steps = ['Step 1', 'Step 2', 'Step 3']

const announceStep = (step) => {
  queueMicrotask(() => {
    if (!document.activeElement?.closest('.stepper-steps')) {
      announce(steps[step - 1])
    }
  })
}

watch(
  finish,
  (value) => {
    if (value) {
      messageRef.value?.focus()
    }
  },
  { flush: 'post' }
)
</script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      aria-label="Wizard"
      clickable-steps
      :steps="steps"
      @finish="finish = true"
      @reset="finish = false"
      @step-changed="announceStep"
    >
      <template #step-1>
        <p>The first step of the wizard.</p>
      </template>
      <template #step-2>
        <p>The second step of the wizard.</p>
      </template>
      <template #step-3>
        <p>The last step of the wizard.</p>
      </template>
      <template #actions="{ isFirst, isLast, next, prev, finish: finishStepper }">
        <CButton theme="secondary" :disabled="isFirst" @click="prev">Previous</CButton>
        <CButton v-if="!isLast" theme="primary" @click="next">Next</CButton>
        <CButton v-else theme="success" @click="finishStepper">Finish</CButton>
      </template>
    </CStepper>
    <template v-if="finish">
      <p ref="messageRef" tabindex="-1">All steps are complete.</p>
      <CButton theme="danger" @click="stepperRef?.reset()">Reset</CButton>
    </template>
  </div>
</template>
```

## After the last step

`finish()` works on the last step. It asks `before-step-change`, marks every step complete, closes the content and disables the step buttons, so nothing in the stepper can take focus. Show your own completion message and move focus to it once it is rendered: in a `watch` with `flush: 'post'` on your `finish` state. Give the message `tabindex="-1"` so it can take focus. `reset()` returns to the step the stepper started on.

```html
<script setup>
import { ref, watch } from 'vue'
import { CButton, CStepper } from '@coreui/vue-pro'

const stepperRef = ref()
const messageRef = ref()
const currentStep = ref(1)
const finish = ref(false)

const steps = ['Step 1', 'Step 2']

watch(
  finish,
  (value) => {
    if (value) {
      messageRef.value?.focus()
    }
  },
  { flush: 'post' }
)
</script>

<template>
  <div>
    <CStepper
      ref="stepperRef"
      aria-label="Wizard"
      :steps="steps"
      @finish="finish = true"
      @reset="finish = false"
      @step-change="(step) => (currentStep = step)"
    >
      <template #step-1>
        <p>The first step of the wizard.</p>
      </template>
      <template #step-2>
        <p>The last step of the wizard.</p>
      </template>
    </CStepper>
    <p v-if="finish" ref="messageRef" tabindex="-1">All steps are complete.</p>

    <div class="d-flex gap-3">
      <CButton v-if="!finish && currentStep > 1" theme="secondary" @click="stepperRef?.prev()">
        Previous
      </CButton>
      <CButton
        v-if="!finish && currentStep < steps.length"
        theme="primary"
        @click="stepperRef?.next()"
      >
        Next
      </CButton>
      <CButton
        v-if="!finish && currentStep === steps.length"
        theme="success"
        @click="stepperRef?.finish()"
      >
        Finish
      </CButton>
      <CButton v-if="finish" theme="danger" @click="stepperRef?.reset()"> Reset </CButton>
    </div>
  </div>
</template>
```

## Checking a step before moving on

The stepper does not look into its steps. Before every step forward and before finishing, it calls `before-step-change` with `{ from, to, finish }`: the number of the step the user leaves, the number of the step they go to (`null` when finishing) and whether this is the finish. Return `false` to stay on the step; any other value lets the user go on. Going back and `reset()` do not call it, and neither does a change of `v-model` from your component. A refused step does not move focus or announce anything, so tell the user why: move focus to the cause, as the form examples below do, or announce it with [`announce()`](https://coreui.io/vue/docs/accessibility/screen-readers/#announcing-messages).

The function runs synchronously. To check a step on the server, do it in your own **Next** button and call `next()` once the answer comes, and let `before-step-change` pass only a step that button has checked.

### With CForm

Give each step a [`CForm`](https://coreui.io/vue/docs/forms/validation/) with `validate` and `novalidate`. In `before-step-change`, call `requestSubmit()` on the form of the step: `CForm` marks the invalid controls, links their messages and moves focus to the first. Return `checkValidity()`. The `submit` listener only stops the submit.

```html
<script setup>
import { ref, watch } from 'vue'
import { CButton, CCol, CForm, CFormInput } from '@coreui/vue'
import { CStepper } from '@coreui/vue-pro'

const forms = ref([])
const messageRef = ref()
const finish = ref(false)

const checkStep = ({ from }) => {
  const form = forms.value[from - 1]?.$el

  if (!form) {
    return true
  }

  form.requestSubmit()
  return form.checkValidity()
}

watch(
  finish,
  (value) => {
    if (value) {
      messageRef.value?.focus()
    }
  },
  { flush: 'post' }
)
</script>

<template>
  <div>
    <CStepper
      aria-label="Sign up"
      :before-step-change="checkStep"
      :steps="['Account', 'Address']"
      @finish="finish = true"
    >
      <template #step-1>
        <CForm
          :ref="(form) => (forms[0] = form)"
          class="row g-3 mb-3"
          novalidate
          validate
          @submit.prevent
        >
          <CCol :md="6">
            <CFormInput
              type="email"
              label="Email"
              feedback-invalid="Enter your email address."
              required
            />
          </CCol>
        </CForm>
      </template>
      <template #step-2>
        <CForm
          :ref="(form) => (forms[1] = form)"
          class="row g-3 mb-3"
          novalidate
          validate
          @submit.prevent
        >
          <CCol :md="6">
            <CFormInput label="City" feedback-invalid="Enter your city." required />
          </CCol>
        </CForm>
      </template>
      <template #actions="{ isFirst, isLast, next, prev, finish: finishStepper }">
        <CButton v-if="!isFirst" theme="secondary" @click="prev">Previous</CButton>
        <CButton v-if="isLast" theme="success" @click="finishStepper">Finish</CButton>
        <CButton v-else theme="primary" @click="next">Next</CButton>
      </template>
    </CStepper>
    <p v-if="finish" ref="messageRef" tabindex="-1">Your account is ready.</p>
  </div>
</template>
```

### With the browser's messages

Leave out `novalidate` and return `reportValidity()`. The browser shows its message on the first invalid field.

```html
<script setup>
import { ref, watch } from 'vue'
import { CButton, CFormInput } from '@coreui/vue'
import { CStepper } from '@coreui/vue-pro'

const forms = ref([])
const messageRef = ref()
const finish = ref(false)

const checkStep = ({ from }) => forms.value[from - 1]?.reportValidity() ?? true

watch(
  finish,
  (value) => {
    if (value) {
      messageRef.value?.focus()
    }
  },
  { flush: 'post' }
)
</script>

<template>
  <div>
    <CStepper
      aria-label="Sign up"
      :before-step-change="checkStep"
      :steps="['Account', 'Address']"
      @finish="finish = true"
    >
      <template #step-1>
        <form :ref="(form) => (forms[0] = form)" class="mb-3" @submit.prevent>
          <CFormInput type="email" label="Email" required />
        </form>
      </template>
      <template #step-2>
        <form :ref="(form) => (forms[1] = form)" class="mb-3" @submit.prevent>
          <CFormInput label="City" required />
        </form>
      </template>
      <template #actions="{ isFirst, isLast, next, prev, finish: finishStepper }">
        <CButton v-if="!isFirst" theme="secondary" @click="prev">Previous</CButton>
        <CButton v-if="isLast" theme="success" @click="finishStepper">Finish</CButton>
        <CButton v-else theme="primary" @click="next">Next</CButton>
      </template>
    </CStepper>
    <p v-if="finish" ref="messageRef" tabindex="-1">Your account is ready.</p>
  </div>
</template>
```

The forms of the steps are yours, and so is their reset: `reset()` does not reset them. Reset them on the `reset` event when the wizard should start empty.

## Theme variants

The [`theme`](https://coreui.io/vue/docs/customize/components/#theme-variants) property colors the reached steps and the lines between them:

```html
<template>
  <CStepper aria-label="Sign up" theme="success" :active-step-number="3" :steps="steps" />
</template>

<script setup>
import { CStepper } from '@coreui/vue-pro'

const steps = ['Account', 'Profile', 'Confirmation']
</script>
```

## v-model

Bind the active step with `v-model`, or give the step to start on with `active-step-number`. `stepChange` is emitted with the 1-based number of the step the user moves to, after `before-step-change` let it; `stepChanged` once the new step is shown, also when you change `v-model` yourself. Drive the stepper from your own buttons through the ref (`next()`, `prev()`), not by setting the model: a change of `v-model` does not ask `before-step-change`.

```html
<template>
  <CStepper
    ref="stepperRef"
    v-model="step"
    aria-label="Sign up"
    :steps="['Account', 'Profile', 'Confirmation']"
  />
  <p class="mt-3">Step {{ step }} of 3</p>
  <div class="d-flex gap-3">
    <CButton theme="secondary" :disabled="step === 1" @click="stepperRef?.prev()">Back</CButton>
    <CButton theme="primary" :disabled="step === 3" @click="stepperRef?.next()">Next</CButton>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CButton } from '@coreui/vue'
import { CStepper } from '@coreui/vue-pro'

const stepperRef = ref()
const step = ref(1)
</script>
```

## Accessibility

The stepper picks one of two patterns from its steps:

- **Tabs**, when every step has a button and the stepper has panes. The list gets `role="tablist"`, each step `role="presentation"`, and each button `role="tab"`, `aria-selected` and `aria-controls`. Each pane gets `role="tabpanel"`, `tabindex="0"` and the name of its step. Only the current step's button is in the <kbd>Tab</kbd> order; the arrow keys move between the steps.
- **A list** in every other case: steps without buttons, a mix of both, the vertical layout, or no panes. The list and its items keep their native roles. Each step button that is not disabled is in the <kbd>Tab</kbd> order. A button whose step has content gets `aria-expanded` and `aria-controls`, and the current one `aria-disabled`. Panes and step contents get `role="region"` and the name of their step.

`aria-current="step"` marks the current step, on its button or, in a step without a button, on the step. Screen readers read that state on a button only, so in a step without a button the stepper adds visually hidden text to its label, `current step` by default. Translate it with `aria-current-step-label`. Measured with VoiceOver in Chrome on macOS; other screen readers are not measured yet.

Give the steps a name: `aria-label` or `aria-labelledby` on `CStepper` with `steps`, which passes it to the list, or on `CStepperSteps`.

When a step change takes focus away, for example from a **Next** button in the content being closed or one that is no longer rendered, focus moves to the label of the new step. A button that stays rendered and enabled, in `#actions` or outside the stepper, keeps focus; announce the new step on `stepChanged` then. Finishing does not move focus: move it to your completion message.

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

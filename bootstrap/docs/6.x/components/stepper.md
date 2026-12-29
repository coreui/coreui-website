# Bootstrap 6 Stepper

> Show progress through a sequence of steps with the Bootstrap 6 Stepper, from a static progress list to an interactive multi-step wizard with panes, vertical content, keyboard support and a hook for your own validation.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=bootstrap&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

# Stepper

The stepper shows where the user is in a sequence of steps. Use it on its own as a progress list, or add the stepper plugin to turn it into a wizard that moves between steps, shows the content of the current one and lets your page decide whether the user may go on.

## How it works

- The stepper is an `<ol>`. Each `.stepper-item` draws its number in a circle and the line to the next step, so the markup holds only the labels.
- Steps sit in a row by default, each label beside its circle and the line after the label. `.stepper-vertical` on the list puts the steps in a column, and `.stepper-stacked` puts each label under its circle.
- In the default layout, steps that do not fit in the row move to the next one, so the stepper does not widen the page on a narrow screen. Add `.flex-nowrap` to the list to keep one row and wrap the labels instead.
- `.active` fills the circle of a step and colors the line between two `.active` steps.
- With the plugin, the stepper is a `.stepper` element that holds a `.stepper-steps` list, and the plugin writes the state of every step: `.complete` (a check mark) on the steps before the current one, `.active` on those and the current one, and `aria-current="step"` on the current one.
- The stepper is a navigation. It does not validate forms: it asks your page before each step forward through the [`beforeStepChange`](#checking-a-step-before-moving-on) option.

## Examples

### Basic

A list of steps, without JavaScript. Mark the steps the user reached with `.active` and the current one with `aria-current="step"`, so a screen reader also hears which step is current.

```html
<ol class="stepper">
  <li class="stepper-item active">Create account</li>
  <li class="stepper-item active" aria-current="step">Confirm email</li>
  <li class="stepper-item">Update profile</li>
  <li class="stepper-item">Finish</li>
</ol>
```

### Vertical

Add `.stepper-vertical` to the list to put the steps in a column, with each label beside its circle.

```html
<ol class="stepper stepper-vertical">
  <li class="stepper-item active">Create account</li>
  <li class="stepper-item active" aria-current="step">Confirm email</li>
  <li class="stepper-item">Update profile</li>
  <li class="stepper-item">Finish</li>
</ol>
```

### Gap

Set `--cui-stepper-gap` to change the space between steps.

```html
<ol class="stepper" style="--cui-stepper-gap: 3rem">
  <li class="stepper-item active">Create account</li>
  <li class="stepper-item active" aria-current="step">Confirm email</li>
  <li class="stepper-item">Update profile</li>
  <li class="stepper-item">Finish</li>
</ol>
```

### Variants

A [theme class](https://coreui.io/bootstrap/docs/customize/components/#theme-variants) colors one step, or the whole stepper when you put it on the list.

```html
<ol class="stepper">
  <li class="stepper-item active theme-accent">Create account</li>
  <li class="stepper-item">Confirm email</li>
  <li class="stepper-item active theme-success">Update profile</li>
  <li class="stepper-item active theme-danger">Finish</li>
</ol>
```

### Overflow

Wrap a horizontal stepper in `.stepper-overflow` to keep the steps in one row and scroll it sideways when it is wider than its parent.

```html
<div class="stepper-overflow">
  <ol class="stepper">
    <li class="stepper-item active">Create account</li>
    <li class="stepper-item active" aria-current="step">Verify email address</li>
    <li class="stepper-item">Complete profile setup</li>
    <li class="stepper-item">Add payment method</li>
    <li class="stepper-item">Review and confirm</li>
    <li class="stepper-item">Finish onboarding</li>
  </ol>
</div>
```

### Complex

A step can hold more than a label, such as a description or a badge. In a vertical stepper, add `.align-items-start` to a step whose content is taller than the circle.

```html
<ol class="stepper stepper-vertical">
  <li class="stepper-item align-items-start active">
    <div>
      <div class="fw-semibold">Create</div>
      <small class="fg-3">Create an account.</small>
    </div>
  </li>
  <li class="stepper-item align-items-start active" aria-current="step">
    <div>
      <div class="fw-semibold">Confirm</div>
      <small class="fg-3">Confirm your email.</small>
    </div>
  </li>
  <li class="stepper-item align-items-start">
    <div>
      <div class="fw-semibold">Set-up</div>
      <small class="fg-3">Configure your profile.</small>
    </div>
  </li>
</ol>
```

```html
<ol class="stepper w-100">
  <li class="stepper-item theme-success active">
    <div>
      <div>Create account</div>
      <div class="badge badge-subtle">Complete</div>
    </div>
  </li>
  <li class="stepper-item theme-primary active" aria-current="step">
    <div>
      <div>Update profile</div>
      <div class="badge badge-subtle">In progress</div>
    </div>
  </li>
  <li class="stepper-item theme-secondary">
    <div>
      <div>Finish</div>
      <div class="badge badge-subtle">Pending</div>
    </div>
  </li>
</ol>
```

### Alignment

A stepper fills the width of its parent. With `.stepper-stacked` it is an inline grid as wide as its steps, so [text alignment utilities](https://coreui.io/bootstrap/docs/utilities/text-alignment/) on its parent align it, and `.w-100` stretches the steps over the full width.

```html
<ol class="stepper stepper-stacked">
  <li class="stepper-item active" aria-current="step">Create account</li>
  <li class="stepper-item">Update profile</li>
  <li class="stepper-item">Finish</li>
</ol>
```

```html
<ol class="stepper stepper-stacked w-100">
  <li class="stepper-item active" aria-current="step">Create account</li>
  <li class="stepper-item">Update profile</li>
  <li class="stepper-item">Finish</li>
</ol>
```

### Equal widths

Each step is as wide as its label, and the lines take the free room. For steps of equal width, add `.w-100` to every step but the last, `.flex-{breakpoint}-shrink-0` to the last one and [`.flex-{breakpoint}-nowrap`](https://coreui.io/bootstrap/docs/utilities/flex/#wrap) to the list. Below the breakpoint the steps stand one under another.

```html
<ol class="stepper flex-md-nowrap">
  <li class="stepper-item w-100 active">Account</li>
  <li class="stepper-item w-100 active" aria-current="step">Shipping address</li>
  <li class="stepper-item w-100">Payment</li>
  <li class="stepper-item flex-md-shrink-0">Review and pay</li>
</ol>
```

### With anchors

When each step is a page of its own, build the stepper from links. Without the plugin nothing changes the steps, so mark the steps the user reached with `.active` and the current one with `aria-current="step"`.

```html
<div class="stepper">
  <a href="#" class="stepper-item active">Create account</a>
  <a href="#" class="stepper-item active" aria-current="step">Confirm email</a>
  <a href="#" class="stepper-item">Update profile</a>
  <a href="#" class="stepper-item">Finish</a>
</div>
```

## Interactive stepper

Add the plugin with `data-coreui-stepper` on a `.stepper` element that holds the list as `ol.stepper-steps`. Each step is an `li.stepper-item`. Put the content of the steps in a `.stepper-content` after the list, one `.stepper-pane` per step in the order of the steps. Mark the step to start on with `aria-current="step"`; without it the stepper starts on the last `.active` step.

Steps are not clickable by default: the user moves with the buttons you put in the panes, and the plugin wraps the label of each step in a `.stepper-label`. To let the user open a step by clicking it, put the label in a `<button class="stepper-button">`, as in [Clickable steps](#clickable-steps).

```html
<div class="stepper" data-coreui-stepper id="myStepper">
  <ol class="stepper-steps" aria-label="Checkout">
    <li class="stepper-item"><span class="stepper-label">Account</span></li>
    <li class="stepper-item" aria-current="step"><span class="stepper-label">Shipping</span></li>
    <li class="stepper-item"><span class="stepper-label">Payment</span></li>
  </ol>
  <div class="stepper-content">
    <div class="stepper-pane">
      <p>Create your account.</p>
      <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
    </div>
    <div class="stepper-pane">
      <p>Where should we send your order?</p>
      <button type="button" class="btn-solid theme-secondary" data-coreui-stepper-action="prev">Previous</button>
      <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
    </div>
    <div class="stepper-pane">
      <p>Choose how to pay.</p>
      <button type="button" class="btn-solid theme-secondary" data-coreui-stepper-action="prev">Previous</button>
      <button type="button" class="btn-solid theme-success" data-coreui-stepper-action="finish">Finish</button>
    </div>
  </div>
  <div id="myStepperMessage" hidden>
    <p tabindex="-1">All steps are complete.</p>
    <button type="button" class="btn-solid theme-danger" data-coreui-stepper-action="reset">Reset</button>
  </div>
</div>
```

```js
const myStepperEl = document.getElementById('myStepper')
const myStepperMessage = document.getElementById('myStepperMessage')

myStepperEl.addEventListener('finish.coreui.stepper', () => {
  myStepperMessage.hidden = false
  myStepperMessage.querySelector('p').focus()
})

myStepperEl.addEventListener('reset.coreui.stepper', () => {
  myStepperMessage.hidden = true
})
```

A button with `data-coreui-stepper-action` set to `next`, `prev`, `finish` or `reset` calls that method of its stepper. It never submits a form, even with `type="submit"`.

### Clickable steps

Put the label of each step in a `.stepper-button`. In linear mode the user can open the steps already done and the next one; the buttons of later steps are disabled. Every step needs a button for the stepper to work as a set of tabs, see [Accessibility](#accessibility).

```html
<div class="stepper" data-coreui-stepper>
  <ol class="stepper-steps" aria-label="Checkout">
    <li class="stepper-item"><button type="button" class="stepper-button" aria-current="step">Account</button></li>
    <li class="stepper-item"><button type="button" class="stepper-button">Shipping</button></li>
    <li class="stepper-item"><button type="button" class="stepper-button">Payment</button></li>
  </ol>
  <div class="stepper-content">
    <div class="stepper-pane">
      <p>Create your account.</p>
      <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
    </div>
    <div class="stepper-pane">
      <p>Where should we send your order?</p>
      <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
    </div>
    <div class="stepper-pane">
      <p>Choose how to pay.</p>
    </div>
  </div>
</div>
```

### Labels under the circles

Add `.stepper-stacked` to the list to put each label under its circle, with the line between the circles.

```html
<div class="stepper" data-coreui-stepper>
  <ol class="stepper-steps stepper-stacked" aria-label="Checkout">
    <li class="stepper-item"><button type="button" class="stepper-button">Account</button></li>
    <li class="stepper-item"><button type="button" class="stepper-button" aria-current="step">Shipping</button></li>
    <li class="stepper-item"><button type="button" class="stepper-button">Payment</button></li>
  </ol>
  <div class="stepper-content">
    <div class="stepper-pane"><p>Create your account.</p></div>
    <div class="stepper-pane"><p>Where should we send your order?</p></div>
    <div class="stepper-pane"><p>Choose how to pay.</p></div>
  </div>
</div>
```

### Custom indicators

A `.stepper-indicator` in a step replaces its number, for example with an icon. It covers the circle and centers what it holds. A complete step still shows the check mark.

```html
<div class="stepper" data-coreui-stepper>
  <ol class="stepper-steps" aria-label="Checkout">
    <li class="stepper-item">
      <button type="button" class="stepper-button" aria-current="step">
        <span class="stepper-indicator"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 512 512" aria-hidden="true"><path d="m411.6 343.656-72.823-47.334 27.455-50.334A80.2 80.2 0 0 0 376 207.681V128a112 112 0 0 0-224 0v79.681a80.24 80.24 0 0 0 9.768 38.308l27.455 50.333-72.823 47.334A79.72 79.72 0 0 0 80 410.732V496h368v-85.268a79.73 79.73 0 0 0-36.4-67.076M416 464H112v-53.268a47.84 47.84 0 0 1 21.841-40.246l97.66-63.479-41.64-76.341A48.15 48.15 0 0 1 184 207.681V128a80 80 0 0 1 160 0v79.681a48.15 48.15 0 0 1-5.861 22.985L296.5 307.007l97.662 63.479A47.84 47.84 0 0 1 416 410.732Z"/></svg></span>
        Account
      </button>
    </li>
    <li class="stepper-item">
      <button type="button" class="stepper-button">
        <span class="stepper-indicator"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 512 512" aria-hidden="true"><path d="M469.666 216.45 271.078 33.749a34 34 0 0 0-47.062.98L41.373 217.373 32 226.745V496h176V328h96v168h176V225.958ZM248.038 56.771c.282 0 .108.061-.013.18-.125-.119-.269-.18.013-.18M448 464H336V328a32 32 0 0 0-32-32h-96a32 32 0 0 0-32 32v136H64V240L248.038 57.356c.013-.012.014-.023.024-.035L448 240Z"/></svg></span>
        Shipping
      </button>
    </li>
    <li class="stepper-item">
      <button type="button" class="stepper-button">
        <span class="stepper-indicator"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 512 512" aria-hidden="true"><path d="M472 72H40a24.03 24.03 0 0 0-24 24v320a24.03 24.03 0 0 0 24 24h432a24.03 24.03 0 0 0 24-24V96a24.03 24.03 0 0 0-24-24m-8 32v64H48v-64ZM48 408V232h416v176Z"/><path d="M88 312h64v32H88zm96 0h64v32h-64z"/></svg></span>
        Payment
      </button>
    </li>
  </ol>
</div>
```

### Vertical with content

In a vertical stepper (`.stepper-vertical`), put the content of each step in a `.stepper-step-content` inside its `li`, after the label. The content of the current step is open and the others are collapsed; changing the step collapses one and expands the other, and `stepChanged.coreui.stepper` fires once the new content is open. Keep the buttons in the content of each step.

```html
<div class="stepper" data-coreui-stepper id="myStepperVertical">
  <ol class="stepper-steps stepper-vertical" aria-label="Sign up">
    <li class="stepper-item" aria-current="step">
      <span class="stepper-label">Account</span>
      <div class="stepper-step-content">
        <p>Create your account.</p>
        <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
      </div>
    </li>
    <li class="stepper-item">
      <span class="stepper-label">Profile</span>
      <div class="stepper-step-content">
        <p>Tell us about yourself.</p>
        <button type="button" class="btn-solid theme-secondary" data-coreui-stepper-action="prev">Previous</button>
        <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
      </div>
    </li>
    <li class="stepper-item">
      <span class="stepper-label">Confirmation</span>
      <div class="stepper-step-content">
        <p>Check your details.</p>
        <button type="button" class="btn-solid theme-secondary" data-coreui-stepper-action="prev">Previous</button>
        <button type="button" class="btn-solid theme-success" data-coreui-stepper-action="finish">Finish</button>
      </div>
    </li>
  </ol>
  <div id="myStepperVerticalMessage" hidden>
    <p tabindex="-1">All steps are complete.</p>
    <button type="button" class="btn-solid theme-danger" data-coreui-stepper-action="reset">Reset</button>
  </div>
</div>
```

```js
const myStepperVerticalEl = document.getElementById('myStepperVertical')
const myStepperVerticalMessage = document.getElementById('myStepperVerticalMessage')

myStepperVerticalEl.addEventListener('finish.coreui.stepper', () => {
  myStepperVerticalMessage.hidden = false
  myStepperVerticalMessage.querySelector('p').focus()
})

myStepperVerticalEl.addEventListener('reset.coreui.stepper', () => {
  myStepperVerticalMessage.hidden = true
})
```

### Non-linear

By default the user moves one step forward at a time. Add `data-coreui-linear="false"`, or set `linear: false`, to let the user open any clickable step. Moving forward still goes through [`beforeStepChange`](#checking-a-step-before-moving-on).

```html
<div class="stepper" data-coreui-stepper data-coreui-linear="false">
  <ol class="stepper-steps" aria-label="Survey">
    <li class="stepper-item"><button type="button" class="stepper-button" aria-current="step">About you</button></li>
    <li class="stepper-item"><button type="button" class="stepper-button">Your work</button></li>
    <li class="stepper-item"><button type="button" class="stepper-button">Feedback</button></li>
  </ol>
  <div class="stepper-content">
    <div class="stepper-pane"><p>A few questions about you.</p></div>
    <div class="stepper-pane"><p>A few questions about your work.</p></div>
    <div class="stepper-pane"><p>Anything else?</p></div>
  </div>
</div>
```

A step whose button has the `.disabled` class is skipped: `next()` and `prev()` go past it, and `next()` finishes on the step before it when it is last.

### Shared action buttons

Instead of repeating **Previous**, **Next** and **Finish** in every pane, put them once in a `.stepper-actions` container directly in `.stepper`, after `.stepper-content`. The stepper keeps their state: **Previous** is disabled on the first step, **Next** is hidden on the last step and **Finish** on every other step, and the whole container is hidden once the wizard is finished and shown again by `reset()`. When **Next** hides on the last step, focus moves to **Finish**. The stepper ignores the second click of a double click on **Finish** and a held <kbd>Enter</kbd> on it, so a double click on **Next** does not finish the wizard.

Focus that stays on **Next** does not tell a screen reader that the step changed, so the example announces the label of the new step with [`announce()`](https://coreui.io/bootstrap/docs/accessibility/screen-readers/#announcing-messages) in the `stepChanged.coreui.stepper` handler. Keep **Reset** with the completion message, outside `.stepper-actions`. Use the container with panes; in a vertical stepper keep the buttons in the content of each step.

```html
<div class="stepper" data-coreui-stepper id="myStepperActions">
  <ol class="stepper-steps" aria-label="Wizard">
    <li class="stepper-item" aria-current="step"><button type="button" class="stepper-button">Step 1</button></li>
    <li class="stepper-item"><button type="button" class="stepper-button">Step 2</button></li>
    <li class="stepper-item"><button type="button" class="stepper-button">Step 3</button></li>
  </ol>
  <div class="stepper-content">
    <div class="stepper-pane"><p>The first step of the wizard.</p></div>
    <div class="stepper-pane"><p>The second step of the wizard.</p></div>
    <div class="stepper-pane"><p>The last step of the wizard.</p></div>
  </div>
  <div class="stepper-actions">
    <button type="button" class="btn-solid theme-secondary" data-coreui-stepper-action="prev">Previous</button>
    <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
    <button type="button" class="btn-solid theme-success" data-coreui-stepper-action="finish">Finish</button>
  </div>
  <div id="myStepperActionsMessage" hidden>
    <p tabindex="-1">All steps are complete.</p>
    <button type="button" class="btn-solid theme-danger" data-coreui-stepper-action="reset">Reset</button>
  </div>
</div>
```

```js
const myStepperActions = document.getElementById('myStepperActions')
const myStepperActionsMessage = document.getElementById('myStepperActionsMessage')

myStepperActions.addEventListener('stepChanged.coreui.stepper', event => {
  const label = myStepperActions.querySelectorAll('.stepper-button')[event.index - 1]

  queueMicrotask(() => {
    if (!document.activeElement.closest('.stepper-steps')) {
      coreui.announce(label.textContent)
    }
  })
})

myStepperActions.addEventListener('finish.coreui.stepper', () => {
  myStepperActionsMessage.hidden = false
  myStepperActionsMessage.querySelector('p').focus()
})

myStepperActions.addEventListener('reset.coreui.stepper', () => {
  myStepperActionsMessage.hidden = true
})
```

### After the last step

`finish()` works on the last step. It marks every step complete, hides the panes or collapses the content of the last step, disables the step buttons and fires `finish.coreui.stepper`. The element that held focus, usually **Finish**, is gone, so show your own completion message and move focus to it in the `finish.coreui.stepper` handler. Give the message `tabindex="-1"` so it can take focus. `reset()` returns to the step the stepper started on.

```html
<div class="stepper" data-coreui-stepper id="myStepperFinish">
  <ol class="stepper-steps" aria-label="Wizard">
    <li class="stepper-item" aria-current="step"><span class="stepper-label">Step 1</span></li>
    <li class="stepper-item"><span class="stepper-label">Step 2</span></li>
  </ol>
  <div class="stepper-content">
    <div class="stepper-pane">
      <p>The first step of the wizard.</p>
      <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
    </div>
    <div class="stepper-pane">
      <p>The last step of the wizard.</p>
      <button type="button" class="btn-solid theme-secondary" data-coreui-stepper-action="prev">Previous</button>
      <button type="button" class="btn-solid theme-success" data-coreui-stepper-action="finish">Finish</button>
    </div>
  </div>
  <div id="myStepperFinishMessage" hidden>
    <p tabindex="-1">All steps are complete.</p>
    <button type="button" class="btn-solid theme-danger" data-coreui-stepper-action="reset">Reset</button>
  </div>
</div>
```

```js
const myStepperFinish = document.getElementById('myStepperFinish')
const myStepperFinishMessage = document.getElementById('myStepperFinishMessage')

myStepperFinish.addEventListener('finish.coreui.stepper', () => {
  myStepperFinishMessage.hidden = false
  myStepperFinishMessage.querySelector('p').focus()
})

myStepperFinish.addEventListener('reset.coreui.stepper', () => {
  myStepperFinishMessage.hidden = true
})
```

## Checking a step before moving on

The stepper does not look into its steps. Before every step forward and before finishing, it calls the `beforeStepChange` function you give it with `{ from, to, finish }`: the number of the step the user leaves, the number of the step they go to (`null` when finishing) and whether this is the finish. Return `false` to stay on the step; any other value lets the user go on. Going back, `reset()` and `update()` do not call it. A refused step does not move focus or announce anything, so tell the user why: move focus to the cause, as the form examples below do, or announce it with [`announce()`](https://coreui.io/bootstrap/docs/accessibility/screen-readers/#announcing-messages).

The function runs synchronously. To check a step on the server, do it in your own **Next** button and call `next()` once the answer comes, and let `beforeStepChange` pass only a step that button has checked.

### With the form plugin

Give each pane a `<form novalidate>` and validate it with the [form plugin](https://coreui.io/bootstrap/docs/forms/validation/#usage). `validate()` marks the fields, moves focus to the first invalid one and returns whether the form is valid. **Next** is the submit button of the form, so <kbd>Enter</kbd> in a field moves on as well: the `submit` handler stops the submit and calls `next()`.

```html
<div class="stepper" id="formStepper">
  <ol class="stepper-steps" aria-label="Sign up">
    <li class="stepper-item" aria-current="step"><span class="stepper-label">Account</span></li>
    <li class="stepper-item"><span class="stepper-label">Address</span></li>
  </ol>
  <div class="stepper-content">
    <div class="stepper-pane">
      <form class="row g-3" novalidate>
        <div class="col-md-6 form-field">
          <label for="formStepperEmail" class="form-label">Email</label>
          <input type="email" class="form-control" id="formStepperEmail" required>
          <div class="invalid-feedback">Enter your email address.</div>
        </div>
        <div class="col-12">
          <button type="submit" class="btn-solid theme-primary">Next</button>
        </div>
      </form>
    </div>
    <div class="stepper-pane">
      <form class="row g-3" novalidate>
        <div class="col-md-6 form-field">
          <label for="formStepperCity" class="form-label">City</label>
          <input type="text" class="form-control" id="formStepperCity" required>
          <div class="invalid-feedback">Enter your city.</div>
        </div>
        <div class="col-12">
          <button type="button" class="btn-solid theme-secondary" data-coreui-stepper-action="prev">Previous</button>
          <button type="submit" class="btn-solid theme-success">Finish</button>
        </div>
      </form>
    </div>
  </div>
  <div id="formStepperMessage" hidden>
    <p tabindex="-1">Your account is ready.</p>
  </div>
</div>
```

```js
const formStepperEl = document.getElementById('formStepper')
const formStepperMessage = document.getElementById('formStepperMessage')
const formStepperForms = formStepperEl.querySelectorAll('.stepper-pane form')

const formStepper = new coreui.Stepper(formStepperEl, {
  beforeStepChange: ({ from }) => coreui.Form.getOrCreateInstance(formStepperForms[from - 1]).validate()
})

for (const form of formStepperForms) {
  form.addEventListener('submit', event => {
    event.preventDefault()
    formStepper.next()
  })
}

formStepperEl.addEventListener('finish.coreui.stepper', () => {
  formStepperMessage.hidden = false
  formStepperMessage.querySelector('p').focus()
})
```

The stepper starts from JavaScript here, because `beforeStepChange` is a function and cannot be given as a data attribute. Do not add `data-coreui-validate` to these forms: the form plugin would then validate each submit a second time.

### With the browser's messages

Leave out `novalidate` and call `reportValidity()`. The browser shows its message on the first invalid field.

```html
<div class="stepper" id="browserStepper">
  <ol class="stepper-steps" aria-label="Sign up">
    <li class="stepper-item" aria-current="step"><span class="stepper-label">Account</span></li>
    <li class="stepper-item"><span class="stepper-label">Address</span></li>
  </ol>
  <div class="stepper-content">
    <div class="stepper-pane">
      <form>
        <label for="browserStepperEmail" class="form-label">Email</label>
        <input type="email" class="form-control mb-3" id="browserStepperEmail" required>
      </form>
      <button type="button" class="btn-solid theme-primary" data-coreui-stepper-action="next">Next</button>
    </div>
    <div class="stepper-pane">
      <form>
        <label for="browserStepperCity" class="form-label">City</label>
        <input type="text" class="form-control mb-3" id="browserStepperCity" required>
      </form>
      <button type="button" class="btn-solid theme-secondary" data-coreui-stepper-action="prev">Previous</button>
      <button type="button" class="btn-solid theme-success" data-coreui-stepper-action="finish">Finish</button>
    </div>
  </div>
  <div id="browserStepperMessage" hidden>
    <p tabindex="-1">Your account is ready.</p>
  </div>
</div>
```

```js
const browserStepperEl = document.getElementById('browserStepper')
const browserStepperMessage = document.getElementById('browserStepperMessage')
const browserStepperForms = browserStepperEl.querySelectorAll('.stepper-pane form')

new coreui.Stepper(browserStepperEl, {
  beforeStepChange: ({ from }) => browserStepperForms[from - 1].reportValidity()
})

browserStepperEl.addEventListener('finish.coreui.stepper', () => {
  browserStepperMessage.hidden = false
  browserStepperMessage.querySelector('p').focus()
})
```

The forms of the steps are yours, and so is their reset: the stepper's `reset()` does not reset them. Call `form.reset()` in a `reset.coreui.stepper` handler when the wizard should start empty.

## Accessibility

The stepper picks one of two patterns from its markup:

- **Tabs**, when every step has a `.stepper-button` and the stepper has panes. The list gets `role="tablist"` and an `aria-orientation` read from its layout, each `li` gets `role="presentation"`, and each button gets `role="tab"`, `aria-selected` and `aria-controls`. Each pane gets `role="tabpanel"`, `tabindex="0"` and the name of its step. Only the current step's button is in the <kbd>Tab</kbd> order; the arrow keys move between the steps.
- **A list** in every other case: steps without buttons, a mix of both, or no panes. The list and its items keep their native roles. Each step button that is not disabled is in the <kbd>Tab</kbd> order. A button whose step has a `.stepper-step-content` gets `aria-expanded` and `aria-controls`, and the current one `aria-disabled="true"`. Panes and step contents get `role="region"` and the name of their step.

`aria-current="step"` marks the current step, on its button or, in a step without a button, on the `li`. Screen readers read that state on a button only, so in a step without a button the stepper adds visually hidden text to its `.stepper-label`, `current step` by default. Translate it with the `ariaCurrentStepLabel` option or `data-coreui-aria-current-step-label`. Measured with VoiceOver in Chrome on macOS; other screen readers are not measured yet.

Give the list a name with `aria-label` or `aria-labelledby`.

When a step change hides the element that had focus, for example **Next** in a pane, focus moves to the label of the new step: its button, or its `.stepper-label`, which the stepper gives `tabindex="-1"`. In a vertical stepper, once the content of the new step has expanded, the label or button of that step is scrolled to the middle of the viewport when it still has focus and the content that closed above it moved it out of view. Focus on an element that stays visible, such as **Next** in `.stepper-actions`, stays where it is; announce the new step yourself in the `stepChanged.coreui.stepper` handler, as in [Shared action buttons](#shared-action-buttons). Finishing does not move focus: move it to your completion message in the `finish.coreui.stepper` handler.

The plugin writes the roles, names and states when it starts. After adding, removing or replacing steps, call `update()`.

### Keyboard support

| Key | Function |
| --- | --- |
| <kbd>ArrowLeft</kbd> / <kbd>ArrowUp</kbd> | Moves focus to the previous step button. In a right-to-left layout <kbd>ArrowLeft</kbd> moves to the next one. |
| <kbd>ArrowRight</kbd> / <kbd>ArrowDown</kbd> | Moves focus to the next step button. In a right-to-left layout <kbd>ArrowRight</kbd> moves to the previous one. |
| <kbd>Home</kbd> / <kbd>End</kbd> | Moves focus to the first or last step button. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Opens the step of the focused button. |

The arrow keys work in the tabs pattern and in a vertical list of step buttons, skip disabled buttons and wrap from the last step to the first. In a horizontal list without panes they are left to the page. A key pressed with <kbd>Alt</kbd>, <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> is left to the browser.

## Usage

### Via data attributes

Add `data-coreui-stepper` to the `.stepper` element to start the plugin when the page loads.

```html
<div class="stepper" data-coreui-stepper>
  <ol class="stepper-steps">…</ol>
</div>
```

### Via JavaScript

```js
const stepper = new coreui.Stepper(document.getElementById('myStepper'), {
  beforeStepChange: ({ from }) => validateStep(from)
})
```

### Options

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaCurrentStepLabel` | string | `'current step'` | Visually hidden text added to the label of the current step when the step has no button. |
| `beforeStepChange` | function, null | `null` | Called before every step forward and before finishing with `{ from, to, finish }`. Return `false` to stay on the step. JavaScript only. |
| `linear` | boolean | `true` | Lets the user open only the steps already done and the next one. Set `false` to let the user open any clickable step. |

### Methods

| Method | Description |
| --- | --- |
| `dispose()` | Removes the listeners and the text the stepper added. |
| `finish()` | On the last step, asks `beforeStepChange`, then marks every step complete, hides the content and fires `finish.coreui.stepper`. On another step it does nothing. |
| `getInstance(element)` | Returns the Stepper instance of a DOM element. |
| `getOrCreateInstance(element, config)` | Returns the Stepper instance of a DOM element, or creates one. |
| `next()` | Goes to the next step, or finishes on the last one. |
| `prev()` | Goes to the previous step. |
| `reset()` | Returns to the step the stepper started on and fires `reset.coreui.stepper`. It does not reset the forms in the steps. |
| `showStep(stepOrNumber)` | Goes to a step, given as its `li` (or an element in it) or its number from 1. A step forward asks `beforeStepChange`; in linear mode only the next step can be reached. |
| `update()` | Reads the steps again after the page added, removed or replaced them. The current step keeps its number; when fewer steps are left, the last step becomes current and `stepChanged.coreui.stepper` fires. |

After `finish()`, `next()`, `prev()`, `showStep()` and the step buttons do nothing until `reset()`.

### Events

| Event | Description |
| --- | --- |
| `finish.coreui.stepper` | Fires when the wizard is finished. |
| `reset.coreui.stepper` | Fires on `reset()`. When the reset changes the step, it comes after `stepChange.coreui.stepper` and before `stepChanged.coreui.stepper`. |
| `stepChange.coreui.stepper` | Fires when the step is about to change, after `beforeStepChange` let it. `event.index` is the number of the new step, from 1. |
| `stepChanged.coreui.stepper` | Fires once the new step is shown; in a vertical stepper, once its content has expanded. `event.index` is the number of the new step. It does not fire when the stepper starts or on `finish()`. |

```js
const myStepper = document.getElementById('myStepper')

myStepper.addEventListener('stepChanged.coreui.stepper', event => {
  // event.index is the number of the step now shown
})
```

## Customizing

### CSS variables

```scss
// stylelint-disable-next-line scss/dollar-variable-default
$stepper-tokens: defaults(
  (
    --cui-stepper-size: 2rem,
    --cui-stepper-gap: 1rem,
    --cui-stepper-font-size: inherit,
    --cui-stepper-font-weight: inherit,
    --cui-stepper-text-gap: .5rem,
    --cui-stepper-track-size: .125rem,
    --cui-stepper-track-gap: .5rem,
    --cui-stepper-color: var(--cui-fg-3),
    --cui-stepper-bg: var(--cui-bg-4),
    --cui-stepper-border-width: var(--cui-border-width),
    --cui-stepper-border-color: var(--cui-border-color),
    --cui-stepper-label-color: var(--cui-fg-2),
    --cui-stepper-active-color: var(--cui-primary-contrast),
    --cui-stepper-active-bg: var(--cui-primary-base),
    --cui-stepper-complete-icon: #{escape-svg(url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><polygon fill='#000' points='200.359 382.269 61.057 251.673 82.943 228.327 199.641 337.731 428.686 108.687 451.314 131.313 200.359 382.269'/></svg>"))},
    --cui-stepper-complete-icon-size: 1rem,
    --cui-stepper-transition: #{color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out},
    --cui-stepper-content-transition: height .3s ease-in-out,
    --cui-stepper-actions-gap: .5rem,
  ),
  $stepper-tokens
);
```

### Sass mixins

`stepper-vertical()` holds the vertical layout, so you can apply it at your own breakpoint.

```scss
@mixin stepper-vertical() {
  display: grid;
  grid-auto-rows: 1fr;
  grid-auto-flow: row;

  &:has(> .stepper-item > .stepper-step-content) {
    grid-auto-rows: auto;
  }

  .stepper-item {
    grid-template-rows: auto;
    grid-template-columns: var(--cui-stepper-size) auto;
    align-items: var(--cui-stepper-align-items, center);
    justify-items: normal;
    text-align: start;

    &::after {
      position: absolute;
      inset-block-start: calc(50% + var(--cui-stepper-size) * .5 + var(--cui-stepper-track-gap));
      inset-inline-start: calc((var(--cui-stepper-size) * .5) - (var(--cui-stepper-track-size) * .5));
      grid-area: auto;
      width: var(--cui-stepper-track-size);
      min-width: 0;
      height: calc(100% + var(--cui-stepper-gap) - var(--cui-stepper-size) - var(--cui-stepper-track-gap) * 2);
      margin-inline-start: 0;
    }

    &.align-items-start::after {
      inset-block-start: calc(var(--cui-stepper-size) + var(--cui-stepper-track-gap));
    }

    &:not(:last-child) {
      min-height: calc(var(--cui-stepper-size) * 2 - var(--cui-stepper-gap));
    }
  }

  .stepper-button,
  .stepper-label {
    grid-row: 1;
    align-items: center;
    justify-content: normal;
    padding: 0;
    padding-inline-start: calc(var(--cui-stepper-size) + var(--cui-stepper-text-gap));
    text-align: start;
  }

  .stepper-label {
    padding-block: calc((var(--cui-stepper-size) - 1lh) * .5);
  }

  .stepper-indicator,
  .stepper-item.complete > :is(.stepper-button, .stepper-label)::before {
    inset-block-start: 50%;
    inset-inline-start: 0;
    margin-block-start: calc(var(--cui-stepper-size) * -.5);
  }

  .stepper-item:has(> .stepper-step-content) {
    grid-template-rows: minmax(var(--cui-stepper-size), auto) auto;
    row-gap: 0;
    align-items: start;

    &::after {
      inset-block-start: calc(var(--cui-stepper-size) + var(--cui-stepper-track-gap));
    }

    .stepper-indicator,
    &.complete > :is(.stepper-button, .stepper-label)::before {
      inset-block-start: 0;
      margin-block-start: 0;
    }
  }
}
```

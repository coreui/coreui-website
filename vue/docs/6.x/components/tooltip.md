# Vue Tooltip Component and Directive

> Documentation and examples for adding Vue Tooltips.

## Examples

### Tooltips on links

Hover over the links below to see tooltips:

```html
<template>
  <p class="fg-2">
    Tight pants next level keffiyeh
    <a v-c-tooltip="'Tooltip text'" href="#"> you&nbsp;probably </a>
    haven't heard of them. Photo booth beard raw denim letterpress vegan messenger bag stumptown.
    Farm-to-table seitan, mcsweeney's fixie sustainable quinoa 8-bit american apparel
    <a v-c-tooltip="'Tooltip text'" href="#"> have&nbsp;a </a>
    terry richardson vinyl chambray. Beard stumptown, cardigans banh mi lomo thundercats. Tofu
    biodiesel williamsburg marfa, four loko mcsweeney''s cleanse vegan chambray. A really ironic
    artisan
    <a v-c-tooltip="'Tooltip text'" href="#"> whatever&nbsp;keytar </a>
    scenester farm-to-table banksy Austin
    <a v-c-tooltip="'Tooltip text'" href="#"> twitter&nbsp;handle </a>
    freegan cred raw denim single-origin coffee viral.
  </p>
</template>

<script setup>
import { vctooltip as vCTooltip } from '@coreui/vue'
</script>
```

### Component

Hover over the buttons below to see the four directions: `top`, `end`, `bottom` and `start`.

```html
<template>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="top">
    <template #toggler="{ id, on }">
      <CButton theme="secondary" :aria-describedby="id" v-on="on">Tooltip on top</CButton>
    </template>
  </CTooltip>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="end">
    <template #toggler="{ id, on }">
      <CButton theme="secondary" :aria-describedby="id" v-on="on">Tooltip at the end</CButton>
    </template>
  </CTooltip>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="bottom">
    <template #toggler="{ id, on }">
      <CButton theme="secondary" :aria-describedby="id" v-on="on">Tooltip on bottom</CButton>
    </template>
  </CTooltip>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="start">
    <template #toggler="{ id, on }">
      <CButton theme="secondary" :aria-describedby="id" v-on="on">Tooltip at the start</CButton>
    </template>
  </CTooltip>
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
</script>
```

`start` and `end` are logical: they follow the reading direction, so `end` is the right side in LTR and the left side in RTL.

#### Deprecated physical names

_Deprecated in 6.0.0._

`left` and `right` still work and behave exactly like `start` and `end` — they have always mirrored in RTL, so `right` never meant "the right side" there either. The logical names say that plainly; the physical ones are removed in v7.

```html
<template>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="right">
    <template #toggler="{ id, on }">
      <CButton theme="secondary" :aria-describedby="id" v-on="on">Tooltip on right</CButton>
    </template>
  </CTooltip>
  <CTooltip content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus" placement="left">
    <template #toggler="{ id, on }">
      <CButton theme="secondary" :aria-describedby="id" v-on="on">Tooltip on left</CButton>
    </template>
  </CTooltip>
</template>
```

### Directive

```html
<template>
  <CButton
    v-c-tooltip="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'top',
    }"
    theme="secondary"
    >Tooltip on top</CButton
  >
  <CButton
    v-c-tooltip="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'right',
    }"
    theme="secondary"
    >Tooltip on right</CButton
  >
  <CButton
    v-c-tooltip="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'bottom',
    }"
    theme="secondary"
    >Tooltip on bottom</CButton
  >
  <CButton
    v-c-tooltip="{
      content: 'Vivamus sagittis lacus vel augue laoreet rutrum faucibus.',
      placement: 'left',
    }"
    theme="secondary"
    >Tooltip on left</CButton
  >
</template>

<script setup>
import { CButton, vctooltip as vCTooltip } from '@coreui/vue'
</script>
```

The directive shows the tooltip on hover and on focus, like `<CTooltip>`. Set `trigger` in its value to change that, for example `trigger: 'hover'`.

While the tooltip is shown, the directive adds its `id` to the element's `aria-describedby`, after the ids the element already has, and takes only that `id` off when the tooltip hides.

The directive tooltip hides on <kbd>Escape</kbd> pressed on its element, in another field of the page or with nothing focused. An open menu, panel or dialog that holds the focus takes that <kbd>Escape</kbd> first.

The directive runs on the same code as `<CTooltip>`, so a hover-triggered tooltip stays open while the pointer moves from the element onto it, flips to the side that has room, and hides with the dialog, drawer or menu it sits in, as described in [Usage](#usage). Written in the template of a component that `<KeepAlive>` caches, or of one inside it, it also hides when the view is deactivated. In slot content passed to such a component, use `<CTooltip>`, which hides with the view wherever it is written.

### Custom tooltips

You can customize the appearance of tooltips using [CSS variables](https://coreui.io/vue/docs/components/tooltip/styling/#css-variables). We set a custom `style` to scope our custom appearance and use it to override some of the local CSS variables.

```html
<template>
  <CTooltip
    content="This top tooltip is themed via CSS variables."
    placement="top"
    :style="customTooltipStyle"
  >
    <template #toggler="{ id, on }">
      <CButton theme="secondary" :aria-describedby="id" v-on="on">Custom tooltip</CButton>
    </template>
  </CTooltip>
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
const customTooltipStyle = {
  '--cui-tooltip-bg': 'var(--cui-primary-base)',
}
</script>
```

### Theme variants

A tooltip reads the `.theme-{color}` slots, so a [theme class](https://coreui.io/vue/docs/customize/components/#theme-variants) on the tip colors its surface and picks the contrasting text. Pass it through `class`; without one the tip keeps its default look, the page's foreground color.

```html
<template>
  <CTooltip class="theme-primary" content="Primary tooltip">
    <template #toggler="{ id, on }">
      <CButton variant="outline" :aria-describedby="id" v-on="on">Primary</CButton>
    </template>
  </CTooltip>
  <CTooltip class="theme-secondary" content="Secondary tooltip">
    <template #toggler="{ id, on }">
      <CButton variant="outline" :aria-describedby="id" v-on="on">Secondary</CButton>
    </template>
  </CTooltip>
  <CTooltip class="theme-success" content="Success tooltip">
    <template #toggler="{ id, on }">
      <CButton variant="outline" :aria-describedby="id" v-on="on">Success</CButton>
    </template>
  </CTooltip>
  <CTooltip class="theme-danger" content="Danger tooltip">
    <template #toggler="{ id, on }">
      <CButton variant="outline" :aria-describedby="id" v-on="on">Danger</CButton>
    </template>
  </CTooltip>
</template>

<script setup>
import { CButton, CTooltip } from '@coreui/vue'
</script>
```

### Responsive placement

Breakpoint prefixes make a placement responsive: `top md:end` reads as top below `md` and end from `md` up. The breakpoints are the Sass ones — `sm` 576px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. A bare placement with no prefix applies below the smallest one listed.

```html
<template>
  <CTooltip content="Top below md, right from md up." placement="top md:right">
    <template #toggler="{ id, on }">
      <CButton :aria-describedby="id" theme="secondary" v-on="on">Responsive placement</CButton>
    </template>
  </CTooltip>
</template>

<script setup>
import { CButton, CTooltip } from '@coreui/vue'
</script>
```

### Tooltips on SVG elements

Wrap the link or button that holds the SVG in `<CTooltip>`, like any other trigger. An icon has no text, and `<CTooltip>` does not name its trigger, so put `aria-label` on that element, not on the `<svg>`, and hide the icon with `aria-hidden="true"`. The tooltip content is then read as the element's description.

```html
<template>
  <CTooltip content="Default tooltip">
    <template #toggler="{ id, on }">
      <a
        href="#"
        class="d-inline-block"
        aria-label="Hover or focus to see default tooltip"
        :aria-describedby="id"
        v-on="on"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="50"
          height="50"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <rect width="100%" height="100%" fill="#563d7c" />
          <circle cx="50" cy="50" r="30" fill="#007bff" />
        </svg>
      </a>
    </template>
  </CTooltip>
</template>

<script setup>
import { CTooltip } from '@coreui/vue'
</script>
```

### Multiple anchors

One tooltip can serve many elements. Put `<CTooltipAnchor>` components as the direct children of `<CTooltip>`, each around one element and with its own `content` (or `#content` slot); every other prop comes from `<CTooltip>`. When the pointer or the focus moves to the next anchor, the tooltip slides there and changes its content instead of hiding and showing again. `<CTooltip>` renders no element of its own in this mode, so it can sit inside a button group, and the anchor gives its element the description, so no `#toggler` slot is needed.

```html
<template>
  <CButtonGroup role="group" aria-label="Text style">
    <CTooltip>
      <CTooltipAnchor content="Bold">
        <CButton variant="outline">B</CButton>
      </CTooltipAnchor>
      <CTooltipAnchor content="Italic">
        <CButton variant="outline">I</CButton>
      </CTooltipAnchor>
      <CTooltipAnchor content="Underline">
        <CButton variant="outline">U</CButton>
      </CTooltipAnchor>
    </CTooltip>
  </CButtonGroup>
</template>

<script setup>
import { CButton, CButtonGroup, CTooltip, CTooltipAnchor } from '@coreui/vue'
</script>
```

- On its way from an anchor to the tooltip the pointer may cross another anchor. The tooltip stays while the pointer keeps heading towards it, and moves to the anchor under the pointer once the pointer stops or turns away.
- An anchor without content shows no tooltip, so the others keep theirs. Other children of `<CTooltip>` render as they are, without a tooltip. Anchors may come from `v-for`. At least one anchor has to be a child of `<CTooltip>` itself; once it is, anchors rendered deeper, inside components of your own, join the same tooltip.
- To give a disabled button a tooltip, put the anchor on a wrapper with `tabindex="0"`, as in [Disabled elements](#disabled-elements). Focus lands on the wrapper, so let the content name the control and its state, as in "Italic is not available".
- `move` is emitted when the tooltip starts moving to another anchor and `moved` once it stands there, both with the new anchor element. `show` and `visible` are ignored in this mode; `update:show` reports the opening and the closing, not a move. `disabled` closes the tooltip and keeps it closed.
- The move animates `left` and `top` for 0.2 seconds. With `:animation="false"` or reduced motion it jumps.
- Next to an anchor in another `<dialog>` or with another text direction, the tooltip closes and opens again instead of moving.

## Usage

A shown tooltip can be dismissed by pressing the <kbd>Escape</kbd> key, helping satisfy the [WCAG 1.4.13 "Content on Hover or Focus"](https://www.w3.org/WAI/WCAG21/Understanding/content-on-hover-or-focus.html) success criterion. A hover-triggered `<CTooltip>` stays open while the pointer is over the trigger or the tip; when the pointer leaves the trigger for the tip, it stays while the pointer keeps heading for it across the gap between them, and the hide delay starts once the pointer stops or turns away. With `click` among the triggers, a click on the trigger pins the tooltip: it stays when the pointer or focus leaves, until <kbd>Escape</kbd> or another click on the trigger hides it. With several anchors, the pointer or focus moving to another anchor takes the tooltip there unpinned. A focus-triggered `<CTooltip>` also stays open after a press inside it, for example to select its text, and hides on the next click outside or when focus moves elsewhere. When a tooltip hides while focus is on a link inside it, focus returns to its trigger. A tooltip shown inside a dialog, drawer or dropdown menu is dismissed on its own: the first <kbd>Escape</kbd> closes the tooltip and a subsequent one closes the container, and closing the container hides the tooltip with it; the focus then goes where the container sends it, not to the tooltip's trigger.

### Disabled elements

Elements with the disabled attribute aren’t interactive, meaning users cannot focus, hover, or click them to trigger a tooltip (or popover). As a workaround, you’ll want to trigger the tooltip from a wrapper `<div>` or `<span>`, ideally made keyboard-focusable using `tabindex="0"`.

```html
<template>
  <CTooltip content="Disabled tooltip">
    <template #toggler="{ id, on }">
      <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
        <CButton theme="primary" disabled>Disabled button</CButton>
      </span>
    </template>
  </CTooltip>
</template>

<script setup>
import { CTooltip, CButton } from '@coreui/vue'
</script>
```

When the disabled button holds only an icon, name the button with `aria-label`, not the wrapper, and hide the icon with `aria-hidden="true"`. The wrapper has no role, so `aria-label` is not allowed on it; it takes its name from the button and its description from the tooltip.

```html
<template>
  <CTooltip content="Delete is not available">
    <template #toggler="{ id, on }">
      <span class="d-inline-block" :tabindex="0" :aria-describedby="id" v-on="on">
        <CButton theme="primary" disabled aria-label="Delete">
          <CIcon :icon="cilTrash" aria-hidden="true" />
        </CButton>
      </span>
    </template>
  </CTooltip>
</template>

<script setup>
import { CButton, CTooltip } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilTrash } from '@coreui/icons'
</script>
```

## Usage with v-model

_Added in 6.0.0._

Pass `show` and the tooltip renders what you pass — trigger gestures only emit `update:show` (the `delay` still applies as presentation, except on Escape and when the container closes, which hide it at once). That is what a **pinned** tooltip needs: while the checkbox holds `show` true, hovering away only requests a change the page does not grant.

```html
<template>
  <CFormField class="mb-4">
    <CCheckbox id="tooltipPinned" v-model="pinned" label="Pin the tooltip" />
  </CFormField>
  <CTooltip
    content="Pinned tooltips stay put."
    :show="pinned || hovered"
    @update:show="(value) => (hovered = value)"
  >
    <template #toggler="{ id, on }">
      <CButton theme="secondary" :aria-describedby="id" v-on="on">Hover me</CButton>
    </template>
  </CTooltip>
</template>

<script setup>
import { ref } from 'vue'
import { CButton, CCheckbox, CFormField, CTooltip } from '@coreui/vue'

const pinned = ref(true)
const hovered = ref(false)
</script>
```

Use it when the visibility belongs to something else — an onboarding step, a validation hint that must stay put — and feed `update:show` back for the parts you still want the gestures to drive, as the example does while unpinned.

### Initial visibility

Without a binding the trigger gestures manage the tooltip. Pass `show` to seed it visible on mount, and the gestures take over from there.

```vue
<CTooltip content="Shown on load" show>
```

`update:show` fires either way whenever the tooltip requests a visibility change — a trigger gesture (hover, focus, click), the Escape key, the dialog, drawer or menu it sits in closing or any internal toggle. The deprecated `visible` prop keeps its old behavior and is ignored when `show` is set.

`update:show` is a request, not a report. To follow what is on screen, `show` and `hide` fire when the tooltip starts showing or hiding (after `delay`, at once on Escape and when the dialog, drawer or menu around it closes, and only when the visibility actually changes), and `shown` and `hidden` once the transition has finished.

## Accessibility

- The tooltip is rendered with `role="tooltip"`. While it is shown, its `id` is added to the `aria-describedby` of the trigger, after the ids the trigger already has, so its content is read as the trigger's description. `<CTooltip>` does not name the trigger: give a trigger without text its own `aria-label`, on the control itself, not on a wrapper without a role.
- Put it on an element that already takes focus, such as a link, a button or a form control. Keep `focus` among the triggers so keyboard users get it too.

### Keyboard support

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | With the default `trigger` (`['hover', 'focus']`), focusing the trigger shows the tooltip and moving focus away hides it. |
| <kbd>Escape</kbd> | Hides the shown tooltip. When focus was inside it, focus returns to the trigger. |

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CTooltip /&gt;](./api/#ctooltip)

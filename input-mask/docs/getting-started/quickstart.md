# Input Mask Quickstart

> Mask a phone field, read its raw value and react to edits.

## 1. An input

Any `<input>` of type `text`, `tel`, `search`, `url` or `password`:

```html
<input id="phone" type="tel">
```

## 2. A mask

```js
import { createMask } from '@coreui/input-mask'

const mask = createMask(document.getElementById('phone'), '+48 000 000 000')
```

`0` is a digit; every other character of the pattern is fixed. See
[Patterns & tokens](https://coreui.io/input-mask/docs/guides/patterns/).

## 3. The values

```js
mask.formatted // '+48 123 456 789'
mask.raw       // '123456789'
mask.complete  // true
```

`onValueChange` is called once for every accepted edit:

```html
<input class="form-control mb-2" id="imQuickPhone" type="tel" aria-label="Phone number, 9 digits">
<div>Raw: <output id="imQuickRaw"></output></div>
```

```js
CoreUIInputMask.createMask(document.getElementById('imQuickPhone'), {
  mask: '+48 000 000 000',
  onValueChange(state) {
    document.getElementById('imQuickRaw').textContent = state.raw
  }
})
```

## 4. Remove it

```js
mask.destroy()
```

The field keeps its value and becomes a plain input again.

# useInputMask

> Target and options of useInputMask, the Vue composable of CoreUI Input Mask.

```ts
useInputMask(
  target: MaybeRefOrGetter<unknown>,
  options: MaybeRefOrGetter<VueInputMaskOptions>
): void
```

Call it in `setup`. It returns nothing: the state comes to `onValueChange`, and
the displayed text is in the field and in its `v-model`.

## Target

`target` is a ref or a getter. It may hold:

- an `<input>`;
- an element that contains one: the first input of type `text`, `tel`,
  `search`, `url` or `password` inside it is masked;
- a component: the input it exposes as `inputRef`, otherwise its root element,
  searched in the same way.

A component that renders several root nodes and exposes nothing, such as
`CFormInput` from `@coreui/vue` before 5.12.0 or `@coreui/vue-pro` before
5.24.0, needs an element around it or `resolveElement`:

```vue
<div ref="field">
  <CFormInput label="Phone" />
</div>
```

```vue
<CFormInput id="phone" ref="field" label="Phone" />
```

```js
useInputMask(field, {
  mask: '+48 000 000 000',
  resolveElement: () => document.querySelector('#phone')
})
```

The input is looked up again after every render of the component that called
`useInputMask`. When the target or the input inside it is another element, the
mask moves to it. A default value is formatted when the mask attaches, after
the component has mounted.

## Options

An object, a ref or a getter. Changing `mask`, `tokens` or `maskPlaceholder`
updates the mask; `onValueChange` and `onReject` are read from the options
when they are called.

### Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `mask` | `string \| MaskKind` | - | The pattern: `0` a digit, `a` a letter, `*` a letter or a digit, `\` makes the next character a literal, anything else is a literal. Or a kind made by `dateMask`, `listMask`, `numberMask` or `regexpMask`, which carries its own options. |
| `maskPlaceholder` | `string` | - | A guide shown in the empty slots while the user types. One character fills every slot; a longer guide needs one character for every character of the pattern, a `\` escape not counted. |
| `onReject` | `(text: string, state: MaskState) => void` | - | Called when the mask refuses a whole insertion: a typed character, or a paste of which nothing fits. Not called for a fixed character typed where the mask shows it, a partly accepted paste, a whole-value read or during an IME composition. |
| `onValueChange` | `(state: MaskState) => void` | - | Called after a user edit, undo or redo that changes the raw value or the text, and also when a default value, a new mask or a value the model writes changes the formatted text, the raw value or whether it is complete. |
| `resolveElement` | `((target: unknown) => HTMLInputElement \| null)` | - | Finds the input in the target, for a component whose input the default lookup does not find. |
| `tokens` | `Record<string, TokenDefinition>` | - | Adds or replaces token characters. Each key is one character of the pattern. |

`onValueChange` and `onReject` are called right after the event that caused
them has finished, and not after the mask is gone.

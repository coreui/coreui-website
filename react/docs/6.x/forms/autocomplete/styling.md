# React Autocomplete Component Styling

> Learn how to customize the React Autocomplete component with CSS classes, variables, and Sass for flexible styling and seamless integration into your design.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

### CSS variables

Autocomplete has no variables of its own: the field is a [`.form-control-group`](https://coreui.io/react/docs/forms/form-control-group/styling/#css-variables), so its frame, the cleaner and the toggle read the `--cui-control-*` and `--cui-control-group-*` tokens. `className` and `style` on `CAutocomplete` land on that frame, the `.autocomplete` element, so the tokens can be set on a single Autocomplete. The panel is rendered next to the field, or into `document.body` with `portal`, so `style` does not reach it; set its tokens with a rule on `.combobox-popup`. The panel is the shared combobox surface, which Multi Select renders too, so both read the same set.

```scss
$combobox-tokens: defaults(
  (
    --cui-combobox-popup-min-width: var(--cui-anchor-width, 100%),
  ),
  $combobox-tokens
);
```

While the panel is open, the component writes the width of the field on it as `--cui-anchor-width`, so the panel is never narrower than its field. That property is not a token and keeps its `--cui-` name under a custom `$prefix`; a panel without it, such as one you render statically, takes `100%` of its containing block. A value you set on the token replaces the field width as the floor, so keep `--cui-anchor-width` in it. For example, to make the panel at least `20rem` wide on a screen that has room for it, and never narrower than the field:

```css
.combobox-popup {
  --cui-combobox-popup-min-width: max(var(--cui-anchor-width, 100%), min(20rem, 100vw - 2rem));
}
```

Its surface, border, shadow, stacking and fade come from the `.popup` tokens it shares with the pickers. `.popup` declares them itself, so set them on `.combobox-popup` or on `.popup`; a value set on an ancestor or on `:root` does not reach it.

```scss
$popup-tokens: () !default;
$popup-tokens: defaults(
  (
    --cui-popup-zindex: var(--cui-z-dropdown),
    --cui-popup-bg: var(--cui-bg-body),
    --cui-popup-border-width: var(--cui-border-width),
    --cui-popup-border-color: var(--cui-border-color),
    --cui-popup-border-radius: var(--cui-radius-7),
    --cui-popup-box-shadow: var(--cui-box-shadow),
    --cui-popup-transition-duration: .15s,
    --cui-popup-transition-timing: var(--cui-transition-timing-overlay),
  ),
  $popup-tokens
);
```

Everything inside the panel — the options, the group labels and the empty state — is a [List box](https://coreui.io/react/docs/components/list-box/) and takes its `--cui-list-box-*` variables. `.list-box` declares them itself, so a value set on `.combobox-popup` or on `:root` does not reach it: set them with a rule on `.combobox-popup .list-box`, which covers the panels of Combobox, Autocomplete and Multi Select alike.

#### How to use CSS variables

```jsx
const customVars = {
  '--cui-control-border-color': 'var(--cui-primary-base)',
  '--cui-control-group-action-color': 'var(--cui-primary-base)',
}

return <CAutocomplete options={options} style={customVars} />
```

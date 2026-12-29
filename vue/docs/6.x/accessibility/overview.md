# Accessibility

> The accessibility standards CoreUI for Vue targets, what its components take care of, what stays with your markup, and how we test it.

CoreUI for Vue provides an easy-to-use framework of ready-made styles, layout tools, and interactive components, allowing developers to create websites and applications that are visually appealing, functionally rich, and accessible out of the box.

## Standards

The components target [<abbr title="Web Content Accessibility Guidelines">WCAG</abbr> 2.2](https://www.w3.org/TR/WCAG22/) level AA, the level that [Section 508](https://www.section508.gov/) in the United States and EN 301 549 in the European Union build on. Interactive components use [<abbr title="Web Accessibility Initiative">WAI</abbr>-<abbr title="Accessible Rich Internet Applications">ARIA</abbr>](https://www.w3.org/WAI/standards-guidelines/aria/) roles, states and properties, and follow the keyboard models of the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/).

Conformance belongs to a page, not to a library: WCAG judges the page a user meets, with its content, labels, colors and flow. The [compliance](https://coreui.io/vue/docs/accessibility/compliance/) page lists, for each tested component, which success criteria it meets on its own, which it covers in part, and which your markup has to meet.

## What the components take care of

- **Roles, states and properties.** A component writes its roles and `aria-*` states from its props and keeps them in sync while it renders: `aria-expanded` on a toggle, `aria-selected` on an option, `aria-invalid` on a field in an invalid state.
- **Keyboard.** Interactive components are operated with the keyboard as well as with a pointer. The [keyboard](https://coreui.io/vue/docs/accessibility/keyboard/) page covers the shared conventions and links each component's own key table.
- **Focus.** Dialogs and pickers move focus in when they open, keep it inside while they are modal, and give it back when they close. A menu leaves focus on its toggle until the arrow keys move it to the items.
- **Status messages.** Changes the page shows without moving focus, such as a toast, a loading button or a chip being added, reach screen readers through [`announce()`](https://coreui.io/vue/docs/accessibility/screen-readers/#announcing-messages).
- **Motion.** Transitions respect the user's [reduced motion](https://coreui.io/vue/docs/accessibility/reduced-motion/) preference.
- **Forced colors.** Components stay visible when the system replaces page colors, as described in [forced colors](#forced-colors).

## What stays with your markup

- **Names.** Give every control a visible `<label>`, or an `aria-label` where there is no room for one. Components that render controls of their own take their texts from props named `aria…Label`, which you translate along with the rest of the page.
- **Text alternatives.** Images, icons that carry meaning and charts need a text alternative; decorative ones need `alt=""` or `aria-hidden="true"`.
- **Structure.** Headings, landmarks and lists come from your markup. The components work on a wide range of structures, so they cannot add them for you.
- **Color.** Check the [contrast](https://coreui.io/vue/docs/accessibility/color-contrast/) of the colors you use, especially custom theme colors.
- **Content and timing.** Clear link and button texts, error messages that say how to fix the input, and time limits long enough to finish a task.
- **Ids on a page with several Vue apps.** Components link labels, panels and descriptions through ids from Vue's `useId()`, which are unique within one app. When a page mounts several apps, such as Astro islands, widgets mounted with `createApp()` on a server-rendered page or micro-frontends, give each app its own [`app.config.idPrefix`](https://vuejs.org/api/application.html#app-config-idprefix). Without it the apps repeat the same ids, and a label or `aria-controls` in one app points into another. The [Astro guide](https://coreui.io/vue/docs/guides/astro/#several-islands-on-one-page) shows a setup for islands.

### Structural markup

CoreUI for Vue styling and layout can be applied to a wide range of markup structures. This documentation aims to provide developers with best practice examples to demonstrate the use of CoreUI for Vue itself and illustrate appropriate semantic markup, including ways in which potential accessibility concerns can be addressed.

### Interactive components

CoreUI for Vue interactive components—such as modal dialogs, dropdown menus, and custom tooltips—are designed to work for touch, mouse, and keyboard users. Through the use of relevant <abbr title="Web Accessibility Initiative">WAI</abbr>-<abbr title="Accessible Rich Internet Applications">ARIA</abbr> roles and attributes, these components should also be understandable and operable using assistive technologies (such as screen readers).

Because CoreUI for Vue components are purposely designed to be fairly generic, authors may need to include further <abbr title="Accessible Rich Internet Applications">ARIA</abbr> roles and attributes, as well as JavaScript behavior, to more accurately convey the precise nature and functionality of their component. This is noted in the Accessibility section of each component's page.

### Visually hidden content

Content which should be visually hidden, but remain accessible to assistive technologies such as screen readers, can be styled using the `.visually-hidden` class. This can be useful in situations where additional visual information or cues (such as meaning denoted through the use of color) need to also be conveyed to non-visual users.

```html
<p class="fg-danger">
  <span class="visually-hidden">Danger: </span>
  This action is not reversible
</p>
```

For visually hidden interactive controls, such as traditional "skip" links, use the `.visually-hidden-focusable` class. This will ensure that the control becomes visible once focused (for sighted keyboard users). **Watch out, compared to the equivalent `.sr-only` and `.sr-only-focusable` classes in past versions, CoreUI's `.visually-hidden-focusable` is a standalone class, and must not be used in combination with the `.visually-hidden` class.**

```html
<a class="visually-hidden-focusable" href="#content">Skip to main content</a>
```

More in the [visually hidden helper](https://coreui.io/vue/docs/helpers/visually-hidden/).

## Forced colors

Some operating systems and browsers let the user replace page colors with a small palette of system colors (for instance, Windows high contrast themes), reported by the [`forced-colors` media feature](https://www.w3.org/TR/mediaqueries-5/#forced-colors). The components then use system colors and outlines, so that parts drawn only with a background color or a transparent border stay visible: avatars, progress bars, spinners, stepper circles and lines, check and radio marks, switch thumbs, range sliders and their ticks, rating stars, close buttons, accordion chevrons, carousel arrows and indicators, header, navbar and sidebar togglers, sidebar navigation group indicators, the vertical rule, and the arrows of popovers and tooltips. Reached and current stepper steps, the line after a complete step, selected rating stars, the range fill and a progress bar use the system highlight color, so their state stays distinguishable. In the calendar, a selected date uses the system highlight colors, the days of a selected range sit between two lines, disabled days and the days of adjacent months use the system gray text color, and today is underlined in the days view. In a segmented progress bar, the empty segments are drawn as two lines in the system text color. A resting floating label keeps the placeholder and the empty date mask hidden under it.

To remove these styles from the compiled CSS, set `$enable-forced-colors` to `false`. That also removes the system highlight on a focused menu item and the guard that keeps the OTP slots readable, so keep it on unless your own styles cover forced colors. See [options](https://coreui.io/vue/docs/customize/options/) for more, and the [`forced-colors()` mixin](https://coreui.io/vue/docs/customize/sass/#forced-colors) for your own styles.

## How we test

- **Automated conformance suite.** The documentation page of each tested component is opened in Chromium. [axe-core](https://github.com/dequelabs/axe-core) checks the success criteria it has rules for on all of its examples, and scripted steps check some of what axe cannot see, such as keyboard operation, focus order and focus return. The rest are reviewed by hand. The [compliance](https://coreui.io/vue/docs/accessibility/compliance/) page shows the result for each criterion.
- **Unit tests.** The specs of each component cover its keyboard handling, focus management and the ARIA states it writes.
- **Screen readers.** We test announcements and component behavior with screen readers by hand. The [screen readers](https://coreui.io/vue/docs/accessibility/screen-readers/) page lists what has been measured.

## Additional resources

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [The A11Y Project](https://www.a11yproject.com/)
- [Introduction to Web Accessibility](https://www.w3.org/WAI/fundamentals/accessibility-intro/)
- [MDN accessibility documentation](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [Tenon.io Accessibility Checker](https://tenon.io/)
- [Color Contrast Analyser (CCA)](https://www.tpgi.com/color-contrast-checker/)
- ["HTML Codesniffer" bookmarklet for identifying accessibility issues](https://github.com/squizlabs/HTML_CodeSniffer)
- [Microsoft Accessibility Insights](https://accessibilityinsights.io/)
- [Deque Axe testing tools](https://www.deque.com/axe/)

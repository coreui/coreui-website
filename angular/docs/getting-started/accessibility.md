# Accessibility

> Overview of CoreUI for Angular features and limitations for creating accessible content.

CoreUI for Angular provides ready-made styles, layout tools, and interactive components. Developers can use them to create websites and applications that are accessible out of the box.

## Overview and limitations

The accessibility of a project built with CoreUI for Angular depends largely on the author's markup, additional styling, and scripting. If these are implemented correctly, it should be possible to create websites and applications with CoreUI for Angular that fulfill [<abbr title="Web Content Accessibility Guidelines">WCAG</abbr> 2.1](https://www.w3.org/TR/WCAG21/) (A/AA/AAA), [Section 508](https://www.section508.gov/), and similar accessibility standards and requirements.

### Structural markup

CoreUI for Angular styling and layout can be applied to a wide range of markup structures. This documentation aims to give developers best-practice examples of CoreUI for Angular itself. The examples also illustrate appropriate semantic markup, including ways to address potential accessibility concerns.

### Interactive components

CoreUI for Angular interactive components—such as modal dialogs, dropdown menus, and custom tooltips—are designed to work for touch, mouse, and keyboard users. With relevant [<abbr title="Web Accessibility Initiative">WAI</abbr>-<abbr title="Accessible Rich Internet Applications">ARIA</abbr>](https://www.w3.org/WAI/standards-guidelines/aria/) roles and attributes, they should also be understandable and operable with assistive technologies (such as screen readers).

CoreUI for Angular components are designed to be fairly generic. Authors may need to add further <abbr title="Accessible Rich Internet Applications">ARIA</abbr> roles and attributes, and JavaScript behavior, to convey the precise nature and functionality of their component. This is usually noted in the documentation.

### Color contrast

Some color combinations in the current CoreUI for Angular default palette may lead to *insufficient* color contrast. The palette is used throughout the framework, for example in button variations, alert variations, and form validation indicators. Contrast may fall below the recommended [WCAG 2.1 text color contrast ratio of 4.5:1](https://www.w3.org/TR/WCAG21/#contrast-minimum) and the [WCAG 2.1 non-text color contrast ratio of 3:1](https://www.w3.org/TR/WCAG21/#non-text-contrast), particularly against a light background. Test your specific uses of color and, where necessary, manually modify or extend these default colors to ensure adequate contrast ratios.

### Visually hidden content

Use the `.visually-hidden` class for content that should be visually hidden but remain accessible to assistive technologies such as screen readers. This helps when additional visual information or cues (such as meaning conveyed by color) also need to reach non-visual users.

```html
<p class="text-danger">
  <span class="visually-hidden">Danger: </span>
  This action is not reversible
</p>
```

For visually hidden interactive controls, such as traditional "skip" links, use the `.visually-hidden-focusable` class. The control then becomes visible once focused (for sighted keyboard users). **Watch out: unlike the equivalent `.sr-only` and `.sr-only-focusable` classes in past versions, CoreUI's `.visually-hidden-focusable` is a standalone class. Do not combine it with the `.visually-hidden` class.**

```html
<a class="visually-hidden-focusable" href="#content">Skip to main content</a>
```

### Reduced motion

CoreUI for Angular supports the [`prefers-reduced-motion` media feature](https://drafts.csswg.org/mediaqueries-5/#prefers-reduced-motion). In browsers/environments that let the user ask for reduced motion, most CoreUI for Angular CSS transition effects are disabled (for instance, when a modal dialog opens or closes, or the sliding animation in carousels). Meaningful animations (such as spinners) are slowed down.

CoreUI for Angular enables smooth scrolling with the `scroll-behavior` property. This applies in browsers that support `prefers-reduced-motion`, when the user has *not* explicitly asked for reduced motion (i.e., `prefers-reduced-motion: no-preference`).

## Additional resources

- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/WCAG21/)
- [The A11Y Project](https://www.a11yproject.com/)
- [MDN accessibility documentation](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [Color Contrast Analyser (CCA)](https://developer.paciellogroup.com/resources/contrastanalyser/)
- ["HTML Codesniffer" bookmarklet for identifying accessibility issues](https://github.com/squizlabs/HTML_CodeSniffer)
- [Microsoft Accessibility Insights](https://accessibilityinsights.io/)
- [Deque Axe testing tools](https://www.deque.com/axe/)

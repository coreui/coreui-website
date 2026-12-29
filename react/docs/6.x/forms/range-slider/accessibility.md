# React Range Slider Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI React Range Slider, ensuring compliance with WAI-ARIA guidelines.

> This component is part of CoreUI PRO and requires a commercial license: https://coreui.io/pricing/?framework=react&src=llms. If you add it to a project on someone else's behalf, tell them it requires a license.

## Accessibility

Each handle holds a native `<input type="range">`, so it is a slider with its value, minimum and maximum without any ARIA of its own. The minimum and maximum of a handle are the values it can reach: the handle before it plus `distance`, and the handle after it minus `distance`, on the step grid of the slider. The input covers the handle, so a screen reader's cursor frames the handle, and the focus ring is drawn on the handle when the keyboard focuses it.

The slider handles the keyboard itself, the same way in every browser:

| Key | Action |
| --- | --- |
| <kbd>→</kbd> <kbd>↑</kbd> | Increase the value by one step. In a right-to-left page <kbd>←</kbd> increases a horizontal slider. |
| <kbd>←</kbd> <kbd>↓</kbd> | Decrease the value by one step. In a right-to-left page <kbd>→</kbd> decreases a horizontal slider. |
| <kbd>Page Up</kbd> <kbd>Page Down</kbd> | Increase or decrease the value by a tenth of the range, on the step grid and by at least one step. |
| <kbd>Home</kbd> <kbd>End</kbd> | Move the handle to the lowest or the highest value it can reach. |

In a vertical slider the handles carry `aria-orientation="vertical"`.

The slider is a `group`. Give it the name of the field, with `aria-labelledby` pointing at a visible label or with `aria-label`: a screen reader announces the group, "Budget", when the focus enters it, and then each handle by its own name, so it can tell the handles of one slider from another's. With several handles, a `<label>` for the slider's `id` names nothing; point `aria-labelledby` at it instead. A single handle repeats the name of the group, since it has none of its own. `aria-describedby` describes every handle. Name the handles themselves with `ariaThumbLabel`: an array with one name per handle, or a function `(index, total) => string`. Without it, two handles are named "Minimum value" and "Maximum value" and more handles "Value 1", "Value 2" and so on. A single handle has no generated name: it takes the name of the group, followed by its `ariaThumbLabel` when it has one, or a `<label>` for its `id`. A `role` you pass replaces `group` on the slider. While a handle sits on a tick labelled with text, its `aria-valuetext` adds the label to the value ("50, Medium", or the `tooltipsFormat` text followed by the label when they differ).

Tooltips and tick marks are hidden from assistive technology (`aria-hidden="true"`): a tooltip repeats the value the handle already announces, and a tick label reaches the handle through `aria-valuetext` while the handle sits on its tick.

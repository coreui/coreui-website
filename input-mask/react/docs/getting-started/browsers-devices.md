# React Input Mask Browsers & Devices

> Which browsers and React versions the CoreUI Input Mask hook supports and what has been tested.

## Supported browsers

| Browser | Version |
| --- | --- |
| Chrome, Edge | 123 and later |
| Firefox | 129 and later |
| Safari, iOS Safari | 17.5 and later |

React 18 and 19.

## What is tested

- The hook in Chromium, Firefox and WebKit with real key events (Playwright),
  in continuous integration on Linux, with React 19 and with React 18.
- Chromium with an IME composition into a controlled input, driven through the
  DevTools protocol.
- A native input, an input inside another element, a handle with an `input`
  property and CoreUI's `CFormInput`. Other component libraries are not
  checked.
- VoiceOver on macOS, once, in Chromium and Safari, recorded for the engine,
  `@coreui/input-mask`. The hook adds nothing to the field.

Not tested yet: Safari on iOS, Android keyboards, IME composition outside
Chromium and screen readers other than VoiceOver.

## Input types

`text`, `tel`, `search`, `url` and `password`. Other types have no selection
API: `ref` on an input of another type throws a `TypeError`, and inside
another element inputs of other types are skipped.

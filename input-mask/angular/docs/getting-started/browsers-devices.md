# Angular Input Mask Browsers & Devices

> Which browsers CoreUI Input Mask for Angular supports and what has been tested.

## Supported browsers

| Browser | Version |
| --- | --- |
| Chrome, Edge | 123 and later |
| Firefox | 129 and later |
| Safari, iOS Safari | 17.5 and later |

## What is tested

- The directive in Chromium, Firefox and WebKit (Playwright), in continuous
  integration on Linux, with zone.js and with zoneless change detection, and
  next to `cFormControl` of `@coreui/angular`.
- IME composition in Chromium, driven through the DevTools protocol.
- Server rendering with `@angular/platform-server`.
- The engine: Chromium and Firefox with real key events, and VoiceOver on
  macOS, once, in Chromium and Safari.

Not tested yet: Safari on iOS, Android keyboards, IME composition outside
Chromium and screen readers other than VoiceOver.

## Input types

`text`, `tel`, `search`, `url` and `password`. Other types have no selection
API, so the directive throws a `TypeError` for them.

# Vue Input Mask Browsers & Devices

> Which browsers CoreUI Input Mask for Vue supports and what has been tested.

## Supported browsers

| Browser | Version |
| --- | --- |
| Chrome, Edge | 123 and later |
| Firefox | 129 and later |
| Safari, iOS Safari | 17.5 and later |

## What is tested

- Chromium and Firefox with real key events (Playwright), and Chromium with an
  IME composition driven through the DevTools protocol.
- WebKit (Playwright) in continuous integration on Linux.
- VoiceOver on macOS, once, in Chromium and Safari.

Not tested yet: Safari on iOS, Android keyboards, IME composition outside
Chromium and screen readers other than VoiceOver.

## Input types

`text`, `tel`, `search`, `url` and `password`. Other types have no selection
API: a target that is an input of another type is refused with a `TypeError`,
which Vue passes to its error handler, and the lookup inside an element or a
component passes over such an input.

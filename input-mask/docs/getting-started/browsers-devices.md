# Input Mask Browsers & Devices

> Which browsers CoreUI Input Mask supports and what has been tested.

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
API, so `createMask` refuses them with a `TypeError`.

# React Sidebar Component

## How it works

Here's what you need to know before getting started with the React Sidebar component:

- `CSidebar` renders a `<dialog class="sidebar">`. Below the `lg` breakpoint it is closed by default and opens over the page as a modal dialog: focus moves inside, the rest of the page is inert, Escape and a click on the backdrop close it, and focus returns to the control that opened it. Open it with `showMobile`; it closes through `onShowMobileChange` on those gestures and on a link in its navigation. Below `lg`, every example on this page has a button that sets `showMobile`.
- From `lg` up the sidebar sits in the page layout and is shown by default. Hide it with `show={false}`, or start it hidden with `defaultShow={false}` — see [Controlled and uncontrolled](#controlled-and-uncontrolled).
- Put a `CCloseButton` in `CSidebarHeader` for the mobile dialog; with the rest of the page inert, it is how a screen reader user leaves the sidebar.
- Use `narrow` to switch the sidebar to the narrow variant.
- Use `unfoldable` to switch the sidebar to the narrow-unfoldable variant.
- `CSidebarNav` renders `.sidebar-nav` and supports nested groups through `CNavGroup`.
- Wrap `CSidebarNav` in `<nav className="d-contents" aria-label="…">`, so the navigation is a named landmark in both layouts; `.d-contents` keeps the list in the sidebar's column, where it scrolls.

## Supported content

Sidebar comes with built-in support for a handful of sub-components. Choose from the following as needed:

- `<CSidebarHeader>` for an optional header.
- `<CSidebarBrand>` for your company, product, or project name.
- `<CSidebarNav>` for a full-height and lightweight navigation, including nested groups.
- `<CSidebarFooter>` for an optional footer.
- `<CSidebarToggler>` for toggling the sidebar state.

## Examples

Below is a more complete sidebar example shown by default on desktop devices. It combines several optional features in a single demo, including narrow visibility helpers, tree navigation, nested groups, a custom group indicator, badges, and a footer menu.

```html
import React, { useState } from 'react'
import {
  CAvatar,
  CBadge,
  CMenu,
  CMenuContent,
  CMenuDivider,
  CMenuItem,
  CMenuText,
  CMenuToggle,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarNav,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CButton,
  CCloseButton,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import {
  cilAccountLogout,
  cilCloudDownload,
  cilCreditCard,
  cilMinus,
  cilOptions,
  cilPlus,
  cilPuzzle,
  cilSettings,
  cilSidebarClose,
  cilSidebarOpen,
  cilSpeedometer,
  cilUser,
} from '@coreui/icons'

export const SidebarExample = () => {
  const [unfoldable, setUnfoldable] = useState(false)
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end h-100"
        unfoldable={unfoldable}
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="position-relative">
          <CSidebarBrand>
            <svg
              role="img"
              aria-label="CoreUI Logo Full"
              className="d-sidebar-narrow-none"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 312 115"
            >
              <g style={{ fill: 'currentColor' }}>
                <path d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"></path>
                <path d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"></path>
                <g transform="translate(118 33)">
                  <path d="M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4.154 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z"></path>
                  <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
                </g>
              </g>
            </svg>
            <svg
              role="img"
              aria-label="CoreUI Logo Signet"
              className="d-sidebar-narrow"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 102 115"
            >
              <g style={{ fill: 'currentColor' }}>
                <path d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"></path>
                <path d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"></path>
              </g>
            </svg>
          </CSidebarBrand>
          <CButton
            className="d-sidebar-narrow-none d-none d-lg-flex"
            size="sm"
            variant="ghost"
            aria-label="Unfold the sidebar on hover and focus"
            onClick={() => setUnfoldable(!unfoldable)}
          >
            <CIcon className="icon icon-lg d-sidebar-narrow-unfoldable" icon={cilSidebarOpen} />
            <CIcon
              className="icon icon-lg d-sidebar-narrow-unfoldable-none"
              icon={cilSidebarClose}
            />
          </CButton>
          <CCloseButton
            className="d-lg-none"
            aria-label="Close"
            onClick={() => setShowMobile(false)}
          />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav variant="tree">
            <CNavTitle>Nav Title</CNavTitle>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink disabled href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> With badge{' '}
                <CBadge theme="primary" className="ms-auto">
                  NEW
                </CBadge>
              </CNavLink>
            </CNavItem>
            <CNavGroup
              toggler={({ visible }) => (
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group
                  <span className="nav-group-toggle-indicator">
                    <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                  </span>
                </>
              )}
              compact
              defaultShow
            >
              <CNavItem>
                <CNavLink href="#">Item</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Item</CNavLink>
              </CNavItem>
              <CNavGroup
                toggler={({ visible }) => (
                  <>
                    <span className="nav-icon">
                      <span className="nav-icon-bullet"></span>
                    </span>{' '}
                    Items group 2
                    <span className="nav-group-toggle-indicator">
                      <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                    </span>
                  </>
                )}
                defaultShow
              >
                <CNavItem>
                  <CNavLink href="#">Item</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Item</CNavLink>
                </CNavItem>
                <CNavGroup
                  toggler={({ visible }) => (
                    <>
                      <span className="nav-icon">
                        <span className="nav-icon-bullet"></span>
                      </span>{' '}
                      Items group 3
                      <span className="nav-group-toggle-indicator">
                        <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                      </span>
                    </>
                  )}
                >
                  <CNavItem>
                    <CNavLink href="#">Item</CNavLink>
                  </CNavItem>
                  <CNavItem>
                    <CNavLink href="#">Item</CNavLink>
                  </CNavItem>
                </CNavGroup>
              </CNavGroup>
            </CNavGroup>
            <CNavGroup
              toggler={({ visible }) => (
                <>
                  <CIcon customClassName="nav-icon" icon={cilSettings} /> Settings group
                  <span className="nav-group-toggle-indicator">
                    <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                  </span>
                </>
              )}
            >
              <CNavItem>
                <CNavLink href="#">Item</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Item</CNavLink>
              </CNavItem>
              <CNavGroup
                toggler={({ visible }) => (
                  <>
                    <span className="nav-icon">
                      <span className="nav-icon-bullet"></span>
                    </span>{' '}
                    Nested group
                    <span className="nav-group-toggle-indicator">
                      <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                    </span>
                  </>
                )}
              >
                <CNavItem>
                  <CNavLink href="#">Item</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Item</CNavLink>
                </CNavItem>
              </CNavGroup>
            </CNavGroup>
            <CNavItem>
              <CNavLink href="https://coreui.io">
                <CIcon customClassName="nav-icon" icon={cilCloudDownload} /> Download CoreUI
              </CNavLink>
            </CNavItem>
          </CSidebarNav>
        </nav>
        <CSidebarFooter>
          <CMenu placement="right-end">
            <CMenuToggle className="w-100 d-flex gap-3 p-1 align-items-center" variant="ghost">
              <CAvatar className="rounded" size="md" src="/assets/img/avatars/7.jpg" />
              <div className="small text-start d-sidebar-narrow-none">
                <div className="fw-semibold">Lena Scaffold</div>
                <div>lena@acme.com</div>
              </div>
              <CIcon className="nav-icon ms-auto d-sidebar-narrow-none" icon={cilOptions} />
            </CMenuToggle>
            <CMenuContent>
              <CMenuText className="d-flex gap-3">
                <CAvatar className="rounded" size="md" src="/assets/img/avatars/7.jpg" />
                <div className="small text-start">
                  <div className="fw-semibold">Lena Scaffold</div>
                  <div>lena@acme.com</div>
                </div>
              </CMenuText>
              <CMenuDivider />
              <CMenuItem href="#">
                <CIcon className="menu-item-icon" icon={cilUser} />
                Account
              </CMenuItem>
              <CMenuItem href="#">
                <CIcon className="menu-item-icon" icon={cilCreditCard} />
                Billing
              </CMenuItem>
              <CMenuItem href="#">
                <CIcon className="menu-item-icon" icon={cilSettings} />
                Settings
              </CMenuItem>
              <CMenuDivider />
              <CMenuItem href="#">
                <CIcon className="menu-item-icon" icon={cilAccountLogout} />
                Logout
              </CMenuItem>
            </CMenuContent>
          </CMenu>
        </CSidebarFooter>
      </CSidebar>
    </>
  )
}
```

### Narrow sidebar

Add the `narrow` prop to make the sidebar narrow.

Use `.d-sidebar-narrow` to show content only in the narrow state and `.d-sidebar-narrow-none` to hide content in the narrow state. These utility classes replace older brand-specific visibility helpers.

```html
import React, { useState } from 'react'
import {
  CButton,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CNavItem,
  CNavLink,
  CTooltip,
  CCloseButton,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilCart, cilCloudDownload, cilSpeedometer } from '@coreui/icons'

export const SidebarNarrowExample = () => {
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        narrow
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="border-bottom">
          <CSidebarBrand>
            <svg
              role="img"
              aria-label="CoreUI Logo Signet"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 102 115"
            >
              <g style={{ fill: 'currentColor' }}>
                <path d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"></path>
                <path d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"></path>
              </g>
            </svg>
          </CSidebarBrand>
          <CCloseButton
            className="d-lg-none"
            aria-label="Close"
            onClick={() => setShowMobile(false)}
          />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavItem>
              <CTooltip content="Nav item" placement="right">
                <CNavLink href="#" aria-label="Nav item">
                  <CIcon customClassName="nav-icon" icon={cilSpeedometer} />
                </CNavLink>
              </CTooltip>
            </CNavItem>
            <CNavItem>
              <CTooltip content="Nav item" placement="right">
                <CNavLink href="#" aria-label="Nav item">
                  <CIcon customClassName="nav-icon" icon={cilSpeedometer} />
                </CNavLink>
              </CTooltip>
            </CNavItem>
            <CNavItem>
              <CTooltip content="Download" placement="right">
                <CNavLink href="https://coreui.io" aria-label="Download">
                  <CIcon customClassName="nav-icon" icon={cilCloudDownload} />
                </CNavLink>
              </CTooltip>
            </CNavItem>
            <CNavItem>
              <CTooltip content="Get CoreUI PRO" placement="right">
                <CNavLink href="https://coreui.io/pricing/" aria-label="Get CoreUI PRO">
                  <CIcon customClassName="nav-icon" icon={cilCart} />
                </CNavLink>
              </CTooltip>
            </CNavItem>
          </CSidebarNav>
        </nav>
      </CSidebar>
    </>
  )
}
```

### Unfoldable sidebar

Add the `unfoldable` prop to make the sidebar narrow. It expands while the pointer is over it and while keyboard focus is inside it, so a keyboard user reaches every link, including the items of an open group.

Use `.d-sidebar-narrow-unfoldable` and `.d-sidebar-narrow-unfoldable-none` to control content visibility for unfoldable sidebars.

```html
import React, { useState } from 'react'
import {
  CButton,
  CBadge,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CCloseButton,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

export const SidebarUnfoldableExample = () => {
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        unfoldable
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="border-bottom">
          <CSidebarBrand>
            <svg
              role="img"
              aria-label="CoreUI Logo Full"
              className="d-sidebar-narrow-none"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 312 115"
            >
              <g style={{ fill: 'currentColor' }}>
                <path d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"></path>
                <path d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"></path>
                <g transform="translate(118 33)">
                  <path d="M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z"></path>
                  <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
                </g>
              </g>
            </svg>
            <svg
              role="img"
              aria-label="CoreUI Logo Signet"
              className="d-sidebar-narrow"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 102 115"
            >
              <g style={{ fill: 'currentColor' }}>
                <path d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"></path>
                <path d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"></path>
              </g>
            </svg>
          </CSidebarBrand>
          <CCloseButton
            className="d-lg-none"
            aria-label="Close"
            onClick={() => setShowMobile(false)}
          />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavTitle>Nav Title</CNavTitle>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> With badge{' '}
                <CBadge theme="primary" className="ms-auto">
                  NEW
                </CBadge>
              </CNavLink>
            </CNavItem>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group
                </>
              }
              defaultShow
            >
              <CNavItem>
                <CNavLink href="#">
                  <span className="nav-icon">
                    <span className="nav-icon-bullet"></span>
                  </span>{' '}
                  Items group item
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">
                  <span className="nav-icon">
                    <span className="nav-icon-bullet"></span>
                  </span>{' '}
                  Items group item
                </CNavLink>
              </CNavItem>
            </CNavGroup>
            <CNavItem className="mt-auto">
              <CNavLink href="https://coreui.io">
                <CIcon customClassName="nav-icon" icon={cilCloudDownload} /> Download CoreUI
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="https://coreui.io/pricing/">
                <CIcon customClassName="nav-icon" icon={cilLayers} /> Try CoreUI{' '}
                <strong>PRO</strong>
              </CNavLink>
            </CNavItem>
          </CSidebarNav>
        </nav>
      </CSidebar>
    </>
  )
}
```

### Narrow visibility helpers

Use the sidebar visibility helpers to swap content between regular, narrow, and narrow-unfoldable variants:

- `.d-sidebar-narrow` shows content only in the narrow state.
- `.d-sidebar-narrow-none` hides content in the narrow state.
- `.d-sidebar-narrow-unfoldable` shows content only when the sidebar uses the unfoldable variant.
- `.d-sidebar-narrow-unfoldable-none` hides content when the sidebar uses the unfoldable variant.

### Sizes

The default width is `--cui-sidebar-width`. Set `size="sm"`, `size="lg"` or `size="xl"` for the other widths from the `$sidebar-widths` map; each size also sets the space the sidebar reserves for the content next to it, so the layout follows the width.

```html
import React, { useState } from 'react'
import {
  CButton,
  CSidebar,
  CSidebarNav,
  CNavItem,
  CNavLink,
  CCloseButton,
  CSidebarHeader,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilPuzzle, cilSpeedometer } from '@coreui/icons'

export const SidebarSizeExample = () => {
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        size="lg"
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="justify-content-end d-lg-none">
          <CCloseButton aria-label="Close" onClick={() => setShowMobile(false)} />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavItem>
              <CNavLink active href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Dashboard
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Components
              </CNavLink>
            </CNavItem>
          </CSidebarNav>
        </nav>
      </CSidebar>
    </>
  )
}
```

## Navigation

Use `CSidebarNav` as the main navigation container inside a sidebar. It supports plain links, section titles, nested groups, tree navigation, compact navigation, and custom group indicators.

### Basic navigation

Use the following building blocks inside `CSidebarNav`:

- `<CNavTitle>` for section headings.
- `<CNavItem>` for each navigation entry, with a `<CNavLink>` inside for the link.
- `<CNavLink>` for standalone navigation links.
- `CIcon` with `customClassName="nav-icon"` for optional leading icons.
- `<CBadge>` or utility classes such as `ms-auto` for trailing metadata.

### Navigation groups

Use `<CNavGroup>` for expandable navigation sections. The `toggler` prop defines the clickable label, and nested `CNavItem` or `CNavGroup` components become the group content.

Set `defaultShow` on `CNavGroup` when the group should be expanded by default; `show` is the controlled form — see [Controlled and uncontrolled groups](#controlled-and-uncontrolled-groups).

Use the `compact` prop on `CNavGroup` to reduce spacing only for that nested group.

### Compact navigation

Add the `compact` prop to `CSidebarNav` to reduce the vertical padding across the entire navigation.

Use the `compact` prop on `CNavGroup` to compact only a nested section.

```html
import React, { useState } from 'react'
import {
  CButton,
  CSidebar,
  CSidebarNav,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CCloseButton,
  CSidebarHeader,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

export const SidebarCompactExample = () => {
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="justify-content-end d-lg-none">
          <CCloseButton aria-label="Close" onClick={() => setShowMobile(false)} />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav compact>
            <CNavTitle>Compact nav</CNavTitle>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Dashboard
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilLayers} /> Components
              </CNavLink>
            </CNavItem>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Nested group
                </>
              }
              defaultShow
            >
              <CNavItem>
                <CNavLink href="#">Compact item</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Compact item</CNavLink>
              </CNavItem>
            </CNavGroup>
          </CSidebarNav>
        </nav>
      </CSidebar>
    </>
  )
}
```

### Tree navigation

Add `variant="tree"` to `CSidebarNav` to render nested groups as a tree. Nested groups automatically keep their hierarchy, making deeper navigation levels easier to scan.

```html
import React, { useState } from 'react'
import {
  CButton,
  CSidebar,
  CSidebarNav,
  CNavGroup,
  CNavItem,
  CNavLink,
  CCloseButton,
  CSidebarHeader,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilFolder } from '@coreui/icons'

export const SidebarTreeExample = () => {
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="justify-content-end d-lg-none">
          <CCloseButton aria-label="Close" onClick={() => setShowMobile(false)} />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav variant="tree">
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilFolder} /> Parent item
                </>
              }
              defaultShow
            >
              <CNavItem>
                <CNavLink href="#">
                  <span className="nav-icon">
                    <span className="nav-icon-bullet"></span>
                  </span>{' '}
                  Child item
                </CNavLink>
              </CNavItem>
              <CNavGroup
                toggler={
                  <>
                    <span className="nav-icon">
                      <span className="nav-icon-bullet"></span>
                    </span>{' '}
                    Nested group
                  </>
                }
                defaultShow
              >
                <CNavItem>
                  <CNavLink href="#">
                    <span className="nav-icon">
                      <span className="nav-icon-bullet"></span>
                    </span>{' '}
                    Nested child
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">
                    <span className="nav-icon">
                      <span className="nav-icon-bullet"></span>
                    </span>{' '}
                    Nested child
                  </CNavLink>
                </CNavItem>
              </CNavGroup>
            </CNavGroup>
          </CSidebarNav>
        </nav>
      </CSidebar>
    </>
  )
}
```

### Group indicator

By default, `CNavGroup` renders the standard group indicator through the `.nav-group-toggle` styles, so no additional markup is required.

```html
import React, { useState } from 'react'
import {
  CButton,
  CSidebar,
  CSidebarNav,
  CNavGroup,
  CNavItem,
  CNavLink,
  CCloseButton,
  CSidebarHeader,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilPuzzle } from '@coreui/icons'

export const SidebarGroupIndicatorExample = () => {
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="justify-content-end d-lg-none">
          <CCloseButton aria-label="Close" onClick={() => setShowMobile(false)} />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group
                </>
              }
              defaultShow
            >
              <CNavItem>
                <CNavLink href="#">Items group item</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Items group item</CNavLink>
              </CNavItem>
            </CNavGroup>
          </CSidebarNav>
        </nav>
      </CSidebar>
    </>
  )
}
```

### Custom group indicator

To replace the default indicator, pass custom indicator markup inside the `toggler` prop using a `.nav-group-toggle-indicator` element. The `toggler` prop can also be a render function, which receives `{ visible }` so you can swap icons yourself.

Use `.show` and `.hide` classes inside `.nav-group-toggle-indicator` to control which icon is visible when the group is expanded or collapsed, or render a single icon conditionally from the `visible` state.

```html
import React, { useState } from 'react'
import {
  CButton,
  CSidebar,
  CSidebarNav,
  CNavGroup,
  CNavItem,
  CNavLink,
  CCloseButton,
  CSidebarHeader,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import {
  cilChevronCircleDownAlt,
  cilChevronCircleUpAlt,
  cilMinus,
  cilPlus,
  cilPuzzle,
} from '@coreui/icons'

export const SidebarCustomIndicatorExample = () => {
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="justify-content-end d-lg-none">
          <CCloseButton aria-label="Close" onClick={() => setShowMobile(false)} />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavGroup
              toggler={({ visible }) => (
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group
                  <span className="nav-group-toggle-indicator">
                    <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
                  </span>
                </>
              )}
              defaultShow
            >
              <CNavItem>
                <CNavLink href="#">Items group item</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Items group item</CNavLink>
              </CNavItem>
            </CNavGroup>
            <CNavGroup
              toggler={({ visible }) => (
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Alternate indicator
                  <span className="nav-group-toggle-indicator">
                    <CIcon
                      className="icon icon-sm"
                      icon={visible ? cilChevronCircleUpAlt : cilChevronCircleDownAlt}
                    />
                  </span>
                </>
              )}
            >
              <CNavItem>
                <CNavLink href="#">Items group item</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Items group item</CNavLink>
              </CNavItem>
            </CNavGroup>
          </CSidebarNav>
        </nav>
      </CSidebar>
    </>
  )
}
```

### Controlled and uncontrolled groups

_Added in 6.0.0._

`CNavGroup` works uncontrolled by default — clicking the toggler expands and collapses it, and `defaultShow` seeds the group expanded on mount.

```jsx
<CNavGroup toggler="Components" defaultShow>
```

_Added in 6.0.0._

To control a group from the parent, set `show` and handle `onShowChange`. `show` is purely controlled: the group renders what the prop says, and the toggler — or an accordion close request when a sibling opens — only requests a change through `onShowChange`, so the parent has the final say. `onShowChange` fires in both modes.

This makes it possible to keep a section open even when the user clicks to collapse it—useful for a route-aware sidebar that must keep the active section expanded. Toggle the lock and try to collapse the group: while locked, the parent rejects the change and the group stays open.

```html
import React, { useState } from 'react'
import {
  CButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CSidebar,
  CSidebarFooter,
  CSidebarNav,
  CCloseButton,
  CSidebarHeader,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSettings, cilSpeedometer } from '@coreui/icons'

export const SidebarControlledGroupExample = () => {
  const [visible, setVisible] = useState(true)
  const [locked, setLocked] = useState(true)
  const [showMobile, setShowMobile] = useState(false)

  const handleVisibleChange = (value: boolean) => {
    if (!value && locked) {
      return
    }

    setVisible(value)
  }

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="justify-content-end d-lg-none">
          <CCloseButton aria-label="Close" onClick={() => setShowMobile(false)} />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Dashboard
              </CNavLink>
            </CNavItem>
            <CNavGroup
              onShowChange={handleVisibleChange}
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Active section
                </>
              }
              visible={visible}
            >
              <CNavItem>
                <CNavLink href="#">Overview</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Settings</CNavLink>
              </CNavItem>
            </CNavGroup>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilLayers} /> Components
                </>
              }
            >
              <CNavItem>
                <CNavLink href="#">Base</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Buttons</CNavLink>
              </CNavItem>
              <CNavGroup
                toggler={
                  <>
                    <span className="nav-icon">
                      <span className="nav-icon-bullet"></span>
                    </span>{' '}
                    Forms
                  </>
                }
              >
                <CNavItem>
                  <CNavLink href="#">Inputs</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Selects</CNavLink>
                </CNavItem>
              </CNavGroup>
            </CNavGroup>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilSettings} /> Settings
                </>
              }
            >
              <CNavItem>
                <CNavLink href="#">Profile</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Security</CNavLink>
              </CNavItem>
            </CNavGroup>
            <CNavItem>
              <CNavLink href="https://coreui.io">
                <CIcon customClassName="nav-icon" icon={cilCloudDownload} /> Download CoreUI
              </CNavLink>
            </CNavItem>
          </CSidebarNav>
        </nav>
        <CSidebarFooter className="border-top">
          <CButton theme="primary" size="sm" onClick={() => setLocked(!locked)}>
            {locked ? 'Unlock collapsing' : 'Lock the active section open'}
          </CButton>
        </CSidebarFooter>
      </CSidebar>
    </>
  )
}
```

## Color schemes

A sidebar follows the page's color scheme. `colorScheme="dark"` and `colorScheme="light"` pin it to one scheme whatever the page uses — the same switch as `data-coreui-theme="dark"` or `"light"` on the element — so a dark navigation column can sit on a light page.

```html
import React, { useState } from 'react'
import {
  CButton,
  CBadge,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CCloseButton,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

export const SidebarDarkExample = () => {
  const [showMobile, setShowMobile] = useState(false)

  return (
    <>
      <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(!showMobile)}>
        Toggle sidebar
      </CButton>
      <CSidebar
        className="border-end"
        colorScheme="dark"
        aria-label="Sidebar"
        showMobile={showMobile}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="border-bottom">
          <CSidebarBrand>
            <svg
              role="img"
              aria-label="CoreUI Logo Full"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 312 115"
            >
              <g style={{ fill: 'currentColor' }}>
                <path d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"></path>
                <path d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"></path>
                <g transform="translate(118 33)">
                  <path d="M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z"></path>
                  <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
                </g>
              </g>
            </svg>
          </CSidebarBrand>
          <CCloseButton
            className="d-lg-none"
            aria-label="Close"
            onClick={() => setShowMobile(false)}
          />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavTitle>Nav Title</CNavTitle>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> With badge{' '}
                <CBadge theme="primary" className="ms-auto">
                  NEW
                </CBadge>
              </CNavLink>
            </CNavItem>
            <CNavGroup
              toggler={
                <>
                  <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Nav dropdown
                </>
              }
            >
              <CNavItem>
                <CNavLink href="#">
                  <span className="nav-icon">
                    <span className="nav-icon-bullet"></span>
                  </span>{' '}
                  Nav dropdown item
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">
                  <span className="nav-icon">
                    <span className="nav-icon-bullet"></span>
                  </span>{' '}
                  Nav dropdown item
                </CNavLink>
              </CNavItem>
            </CNavGroup>
            <CNavItem>
              <CNavLink href="https://coreui.io">
                <CIcon customClassName="nav-icon" icon={cilCloudDownload} /> Download CoreUI
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="https://coreui.io/pricing/">
                <CIcon customClassName="nav-icon" icon={cilLayers} /> Try CoreUI{' '}
                <strong>PRO</strong>
              </CNavLink>
            </CNavItem>
          </CSidebarNav>
        </nav>
      </CSidebar>
    </>
  )
}
```

## Theme variants

Add a [`.theme-{color}` class](https://coreui.io/react/docs/customize/components/#theme-variants) to the sidebar and it paints its surface, text, icons and the hover and active links from that color's slots — the background from `--cui-theme-bg`, the text from `--cui-theme-contrast`, the hovered and active links from `--cui-theme-hover` and `--cui-theme-active`. Combine it with `colorScheme` when the color needs a fixed scheme.

```html
import React, { useState } from 'react'
import {
  CBadge,
  CButton,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarNav,
  CSidebarToggler,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CCloseButton,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

const themes = ['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'inverse']

export const SidebarThemeVariantsExample = () => {
  const [showMobile, setShowMobile] = useState<string | null>(null)

  return (
    <>
      {themes.map((theme) => (
        <React.Fragment key={theme}>
          <CButton className="m-3 d-lg-none" theme="primary" onClick={() => setShowMobile(theme)}>
            Toggle {theme} sidebar
          </CButton>
          <CSidebar
            className={`theme-${theme} border-end border-bottom`}
            style={{ '--cui-sidebar-width': '13rem' } as React.CSSProperties}
            aria-label={`${theme[0].toUpperCase()}${theme.slice(1)} sidebar`}
            showMobile={showMobile === theme}
            onShowMobileChange={(show) => setShowMobile(show ? theme : null)}
          >
            <CSidebarHeader>
              <CSidebarBrand>
                <svg
                  role="img"
                  aria-label="CoreUI Logo Full"
                  width="88"
                  height="32"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 312 115"
                >
                  <g style={{ fill: 'currentColor' }}>
                    <path d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"></path>
                    <path d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"></path>
                    <g transform="translate(118 33)">
                      <path d="M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4.154 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z"></path>
                      <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
                    </g>
                  </g>
                </svg>
              </CSidebarBrand>
              <CCloseButton
                className="d-lg-none"
                aria-label="Close"
                onClick={() => setShowMobile(null)}
              />
            </CSidebarHeader>
            <nav className="d-contents" aria-label="Main">
              <CSidebarNav>
                <CNavTitle>Nav Title</CNavTitle>
                <CNavItem>
                  <CNavLink active href="#">
                    <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Nav item
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">
                    <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> With badge{' '}
                    <CBadge className="theme-inverse ms-auto">NEW</CBadge>
                  </CNavLink>
                </CNavItem>
                <CNavGroup
                  defaultShow
                  toggler={
                    <>
                      <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Items group
                    </>
                  }
                >
                  <CNavItem>
                    <CNavLink href="#">
                      <span className="nav-icon">
                        <span className="nav-icon-bullet"></span>
                      </span>{' '}
                      Items group item
                    </CNavLink>
                  </CNavItem>
                  <CNavItem>
                    <CNavLink href="#">
                      <span className="nav-icon">
                        <span className="nav-icon-bullet"></span>
                      </span>{' '}
                      Items group item
                    </CNavLink>
                  </CNavItem>
                </CNavGroup>
                <CNavItem>
                  <CNavLink href="https://coreui.io">
                    <CIcon customClassName="nav-icon" icon={cilCloudDownload} /> Download CoreUI
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="https://coreui.io/pricing/">
                    <CIcon customClassName="nav-icon" icon={cilLayers} /> Try CoreUI{' '}
                    <strong>PRO</strong>
                  </CNavLink>
                </CNavItem>
              </CSidebarNav>
            </nav>
            <CSidebarFooter className="border-top d-flex">
              <CSidebarToggler
                className="d-none d-lg-block"
                aria-label="Toggle the narrow sidebar"
              />
            </CSidebarFooter>
          </CSidebar>
        </React.Fragment>
      ))}
    </>
  )
}
```

## Placement

By default, placement for sidebar components is on the left side of the viewport, but you can change it with the `placement` prop:

- `placement="start"` places the sidebar on the left side of the viewport.
- `placement="end"` places the sidebar on the right side of the viewport.

## Controlled and uncontrolled

_Added in 6.0.0._

The sidebar keeps two states, one for each side of the `lg` breakpoint, and each has its own pair of props. The prop you reach for picks the mode.

| | from `lg` up | below `lg` |
| --- | --- | --- |
| What the state means | shown in the page layout or hidden; for an `overlaid` sidebar, open over the page or closed | the modal dialog over the page is open or closed |
| Uncontrolled | `defaultShow`, defaults to shown (closed for `overlaid`) | `defaultShowMobile`, defaults to closed |
| Controlled | `show` | `showMobile` |
| Change callback | `onShowChange` | `onShowMobileChange` |

Each callback fires in **both** modes whenever the sidebar requests a change of its state:

- `onShowMobileChange(false)` on Escape, a click on the backdrop or a click on a navigation link while the mobile dialog is open, and when the viewport widens to `lg` while it is open. A group toggle, a disabled link and a click that opens the link in a new tab or window (a modifier key or a button other than the main one) leave the dialog open. Widening closes the dialog at once, without the exit transition. When the sidebar is then shown in the page layout, the focus stays on the element inside that had it; when it is hidden (`show={false}`) or `overlaid`, the focus goes back to the control that opened the dialog.
- `onShowChange(false)` on the same gestures while an `overlaid` sidebar is open, and when the viewport narrows below `lg` while it is open; the focus then goes back to the control that opened it.

Crossing the breakpoint opens nothing by itself, as long as the page writes the change back. Each width keeps only the state that applies to it: on the desktop an open mobile dialog is reset through `onShowMobileChange(false)`, on the phone an open `overlaid` sidebar through `onShowChange(false)`, also when the component mounts. A sidebar shown in the layout therefore starts closed on the phone, and widening leaves `show` as it was. A controlled `showMobile` or `show` that the page keeps `true` despite the callback opens the dialog again when the viewport comes back to that width.

The deprecated `visible` prop sets the starting state from `lg` up, like `defaultShow`. A later change of it writes the state of the current width only: `showMobile` below `lg`, `show` from `lg` up. It is ignored when `defaultShow` or `show` is set.

### Uncontrolled

Seed the starting state and let the sidebar manage itself — the mobile dialog still closes on Escape, the backdrop and a navigation link.

```jsx
<CSidebar defaultShow={false}>
```

### Controlled

Pass `show` and `showMobile` and the sidebar renders what you pass — close gestures only call `onShowChange` or `onShowMobileChange`, so feed the change back, or nothing closes. This is the classic app-shell case: a header toggler owns the state, and the sidebar follows. The toggler picks the state by the viewport width: `window.matchMedia('(width < 1024px)')` matches the `lg` breakpoint of the default grid, and the example keeps the match in state through the query's `change` event, so the toggler's `aria-expanded` reports `showMobile` below `lg` and `show` from `lg` up, and its `aria-controls` points at the sidebar's `id`.

```html
import React, { useEffect, useState } from 'react'
import {
  CButton,
  CCloseButton,
  CNavItem,
  CNavLink,
  CNavTitle,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilPuzzle, cilSpeedometer } from '@coreui/icons'

export const SidebarControlledExample = () => {
  const [mobile, setMobile] = useState(false)
  const [show, setShow] = useState(true)
  const [showMobile, setShowMobile] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(width < 1024px)')
    const handleChange = () => setMobile(query.matches)

    handleChange()
    query.addEventListener('change', handleChange)

    return () => query.removeEventListener('change', handleChange)
  }, [])

  const toggleSidebar = () => {
    if (mobile) {
      setShowMobile(!showMobile)
    } else {
      setShow(!show)
    }
  }

  return (
    <div className="d-flex align-items-start">
      <CSidebar
        className="border-end"
        id="sidebar-controlled"
        aria-label="Sidebar"
        show={show}
        showMobile={showMobile}
        onShowChange={setShow}
        onShowMobileChange={setShowMobile}
      >
        <CSidebarHeader className="border-bottom">
          <CSidebarBrand>CoreUI</CSidebarBrand>
          <CCloseButton
            className="d-lg-none"
            aria-label="Close sidebar"
            onClick={() => setShowMobile(false)}
          />
        </CSidebarHeader>
        <nav className="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavTitle>Navigation</CNavTitle>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilSpeedometer} /> Dashboard
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">
                <CIcon customClassName="nav-icon" icon={cilPuzzle} /> Components
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="https://coreui.io">
                <CIcon customClassName="nav-icon" icon={cilCloudDownload} /> Download CoreUI
              </CNavLink>
            </CNavItem>
          </CSidebarNav>
        </nav>
      </CSidebar>
      <CButton
        className="m-4"
        theme="primary"
        aria-controls="sidebar-controlled"
        aria-expanded={mobile ? showMobile : show}
        onClick={toggleSidebar}
      >
        Toggle sidebar
      </CButton>
    </div>
  )
}
```

## Accessibility

- Below `lg` and for an `overlaid` sidebar, `CSidebar` is a modal dialog: focus moves to its first focusable element, Tab stays inside, the page behind is inert and Escape closes it. Keep a `CCloseButton` in `CSidebarHeader`, and hide controls that do nothing on a phone, such as the narrow and unfoldable toggles, below `lg` (`className="d-none d-lg-flex"`), so focus lands on the close button.
- Name the dialog with `aria-label` or `aria-labelledby` on `CSidebar`, and the navigation with `aria-label` on `CSidebarNav`. From `lg` up the sidebar is part of the page: it renders `role="presentation"` and leaves out its own `aria-label`, `aria-labelledby` and `aria-describedby` until it opens as a dialog again, so screen readers announce the navigation, not a dialog.
- The toggler of a navigation group (`CNavGroup`) gets `aria-expanded`, kept in sync as the group opens and closes.
- A closed or hidden sidebar is `visibility: hidden`, so its links leave the tab order and screen readers skip it. A sidebar hidden with `show={false}` stays visible for the `.15s` slide; if you lengthen the slide through `--cui-sidebar-transition`, give `.sidebar.hide` a `visibility` transition of the same length.
- Give icon-only buttons in the sidebar, such as the unfoldable toggle or `CSidebarToggler`, an `aria-label`.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CSidebar /&gt;](./api/#csidebar)
- [&lt;CSidebarBrand /&gt;](./api/#csidebarbrand)
- [&lt;CSidebarFooter /&gt;](./api/#csidebarfooter)
- [&lt;CSidebarHeader /&gt;](./api/#csidebarheader)
- [&lt;CSidebarNav /&gt;](./api/#csidebarnav)
- [&lt;CSidebarToggler /&gt;](./api/#csidebartoggler)

# Vue Sidebar Component

> Vue Sidebar is a powerful and customizable responsive navigation component for any type of vertical navigation. Bootstrap Sidebar come with built-in support for branding, navigation, and more.

## How it works

Here's what you need to know before getting started with the Vue Sidebar component:

- `CSidebar` renders a `<dialog class="sidebar">`. Below the `lg` breakpoint it is closed by default and opens over the page as a modal dialog: focus moves inside, the rest of the page is inert, Escape and a click on the backdrop close it, and focus returns to the control that opened it. Open it with `showMobile` (`v-model:show-mobile`); it closes on Escape, the backdrop, a link in its navigation, or your close button. Below `lg`, every example on this page has a button that sets `showMobile`.
- From `lg` up the sidebar sits in the page layout and is shown by default. `show` (`v-model:show`) shows and hides it there; `:show="false"` starts it hidden.
- Put a `CCloseButton` in `CSidebarHeader` for the mobile dialog; with the rest of the page inert, it is how a screen reader user leaves the sidebar.
- Use `narrow` to switch the sidebar to the narrow variant.
- Use `unfoldable` to switch the sidebar to the narrow-unfoldable variant.
- `CSidebarNav` renders `.sidebar-nav` and supports nested groups through `CNavGroup`.
- Wrap `CSidebarNav` in `<nav class="d-contents" aria-label="…">`, so the navigation is a named landmark in both layouts; `.d-contents` keeps the list in the sidebar's column, where it scrolls.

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
<template>
  <div style="height: 900px">
    <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
      Toggle sidebar
    </CButton>
    <CSidebar
      v-model:show-mobile="showMobile"
      class="border-end h-100"
      :unfoldable="unfoldable"
      aria-label="Sidebar"
    >
      <CSidebarHeader class="position-relative">
        <CSidebarBrand>
          <svg
            role="img"
            aria-label="CoreUI Logo Full"
            class="d-sidebar-narrow-none"
            width="88"
            height="32"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 312 115"
          >
            <g style="fill: currentColor">
              <path
                d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"
              ></path>
              <path
                d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"
              ></path>
              <g transform="translate(118 33)">
                <path
                  d="M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4.154 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z"
                ></path>
                <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
              </g>
            </g>
          </svg>
          <svg
            role="img"
            aria-label="CoreUI Logo Signet"
            class="d-sidebar-narrow"
            width="88"
            height="32"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 102 115"
          >
            <g style="fill: currentColor">
              <path
                d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"
              ></path>
              <path
                d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"
              ></path>
            </g>
          </svg>
        </CSidebarBrand>
        <CButton
          class="d-none d-lg-flex d-sidebar-narrow-none"
          size="sm"
          variant="ghost"
          aria-label="Unfold the sidebar on hover and focus"
          @click="unfoldable = !unfoldable"
        >
          <CIcon class="icon icon-lg d-sidebar-narrow-unfoldable" :icon="cilSidebarOpen" />
          <CIcon class="icon icon-lg d-sidebar-narrow-unfoldable-none" :icon="cilSidebarClose" />
        </CButton>
        <CCloseButton class="d-lg-none" aria-label="Close" @click="showMobile = false" />
      </CSidebarHeader>
      <nav class="d-contents" aria-label="Main">
        <CSidebarNav variant="tree">
          <CNavTitle>Nav Title</CNavTitle>
          <CNavItem>
            <CNavLink href="#">
              <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Nav item
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink disabled href="#">
              <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Nav item
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">
              <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> With badge
              <CBadge theme="primary" class="ms-auto">NEW</CBadge>
            </CNavLink>
          </CNavItem>
          <CNavGroup compact show>
            <template #togglerContent="{ show }">
              <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Items group
              <span class="nav-group-toggle-indicator">
                <CIcon class="icon icon-sm" :icon="show ? cilMinus : cilPlus" />
              </span>
            </template>
            <CNavItem>
              <CNavLink href="#">Item</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Item</CNavLink>
            </CNavItem>
            <CNavGroup show>
              <template #togglerContent="{ show }">
                <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Items group 2
                <span class="nav-group-toggle-indicator">
                  <CIcon class="icon icon-sm" :icon="show ? cilMinus : cilPlus" />
                </span>
              </template>
              <CNavItem>
                <CNavLink href="#">Item</CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">Item</CNavLink>
              </CNavItem>
              <CNavGroup>
                <template #togglerContent="{ show }">
                  <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Items group 3
                  <span class="nav-group-toggle-indicator">
                    <CIcon class="icon icon-sm" :icon="show ? cilMinus : cilPlus" />
                  </span>
                </template>
                <CNavItem>
                  <CNavLink href="#">Item</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Item</CNavLink>
                </CNavItem>
              </CNavGroup>
            </CNavGroup>
          </CNavGroup>
          <CNavGroup>
            <template #togglerContent="{ show }">
              <CIcon custom-class-name="nav-icon" :icon="cilSettings" /> Settings group
              <span class="nav-group-toggle-indicator">
                <CIcon class="icon icon-sm" :icon="show ? cilMinus : cilPlus" />
              </span>
            </template>
            <CNavItem>
              <CNavLink href="#">Item</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Item</CNavLink>
            </CNavItem>
            <CNavGroup>
              <template #togglerContent="{ show }">
                <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Nested group
                <span class="nav-group-toggle-indicator">
                  <CIcon class="icon icon-sm" :icon="show ? cilMinus : cilPlus" />
                </span>
              </template>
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
              <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> Download CoreUI
            </CNavLink>
          </CNavItem>
        </CSidebarNav>
      </nav>
      <CSidebarFooter>
        <CMenu class="w-100" placement="right-end">
          <CMenuToggle custom>
            <CButton class="w-100 d-flex gap-3 p-1 align-items-center" variant="ghost">
              <CAvatar class="rounded" size="md" src="/assets/img/avatars/7.jpg" />
              <div class="small text-start d-sidebar-narrow-none">
                <div class="fw-semibold">Lena Scaffold</div>
                <div>lena@acme.com</div>
              </div>
              <CIcon class="nav-icon ms-auto d-sidebar-narrow-none" :icon="cilOptions" />
            </CButton>
          </CMenuToggle>
          <CMenuContent>
            <CMenuText class="d-flex gap-3">
              <CAvatar class="rounded" size="md" src="/assets/img/avatars/7.jpg" />
              <div class="small text-start">
                <div class="fw-semibold">Lena Scaffold</div>
                <div>lena@acme.com</div>
              </div>
            </CMenuText>
            <CMenuDivider />
            <CMenuItem href="#">
              <CIcon class="menu-item-icon" :icon="cilUser" />
              Account
            </CMenuItem>
            <CMenuItem href="#">
              <CIcon class="menu-item-icon" :icon="cilCreditCard" />
              Billing
            </CMenuItem>
            <CMenuItem href="#">
              <CIcon class="menu-item-icon" :icon="cilSettings" />
              Settings
            </CMenuItem>
            <CMenuDivider />
            <CMenuItem href="#">
              <CIcon class="menu-item-icon" :icon="cilAccountLogout" />
              Logout
            </CMenuItem>
          </CMenuContent>
        </CMenu>
      </CSidebarFooter>
    </CSidebar>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  CAvatar,
  CBadge,
  CButton,
  CCloseButton,
  CMenu,
  CMenuContent,
  CMenuDivider,
  CMenuItem,
  CMenuText,
  CMenuToggle,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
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

const unfoldable = ref(false)
const showMobile = ref(false)
</script>
```

### Narrow sidebar

Add the `narrow` prop to make the sidebar narrow.

Use `.d-sidebar-narrow` to show content only in the narrow state and `.d-sidebar-narrow-none` to hide content in the narrow state. These utility classes replace older brand-specific visibility helpers.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar v-model:show-mobile="showMobile" class="border-end" narrow aria-label="Sidebar">
    <CSidebarHeader class="border-bottom">
      <CSidebarBrand>
        <svg
          role="img"
          aria-label="CoreUI Logo Signet"
          width="88"
          height="32"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 102 115"
        >
          <g style="fill: currentColor">
            <path
              d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"
            ></path>
            <path
              d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"
            ></path>
          </g>
        </svg>
      </CSidebarBrand>
      <CCloseButton class="d-lg-none" aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav>
        <CNavItem>
          <CTooltip content="Nav item" placement="right">
            <template #toggler="{ id, on }">
              <CNavLink href="#" aria-label="Nav item" :aria-describedby="id" v-on="on">
                <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" />
              </CNavLink>
            </template>
          </CTooltip>
        </CNavItem>
        <CNavItem>
          <CTooltip content="Nav item" placement="right">
            <template #toggler="{ id, on }">
              <CNavLink href="#" aria-label="Nav item" :aria-describedby="id" v-on="on">
                <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" />
              </CNavLink>
            </template>
          </CTooltip>
        </CNavItem>
        <CNavItem>
          <CTooltip content="Download" placement="right">
            <template #toggler="{ id, on }">
              <CNavLink
                href="https://coreui.io"
                aria-label="Download"
                :aria-describedby="id"
                v-on="on"
              >
                <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" />
              </CNavLink>
            </template>
          </CTooltip>
        </CNavItem>
        <CNavItem>
          <CTooltip content="Get CoreUI PRO" placement="right">
            <template #toggler="{ id, on }">
              <CNavLink
                href="https://coreui.io/pricing/"
                aria-label="Get CoreUI PRO"
                :aria-describedby="id"
                v-on="on"
              >
                <CIcon custom-class-name="nav-icon" :icon="cilCart" />
              </CNavLink>
            </template>
          </CTooltip>
        </CNavItem>
      </CSidebarNav>
    </nav>
  </CSidebar>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CCloseButton,
  CNavItem,
  CNavLink,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
  CTooltip,
} from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilCart, cilCloudDownload, cilSpeedometer } from '@coreui/icons'

const showMobile = ref(false)
</script>
```

### Unfoldable sidebar

Add the `unfoldable` prop to make the sidebar narrow. It expands while the pointer is over it and while keyboard focus is inside it, so a keyboard user reaches every link, including the items of an open group.

Use `.d-sidebar-narrow-unfoldable` and `.d-sidebar-narrow-unfoldable-none` to control content visibility for unfoldable sidebars.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar v-model:show-mobile="showMobile" class="border-end" unfoldable aria-label="Sidebar">
    <CSidebarHeader class="border-bottom">
      <CSidebarBrand>
        <svg
          role="img"
          aria-label="CoreUI Logo Full"
          class="d-sidebar-narrow-none"
          width="88"
          height="32"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 312 115"
        >
          <g style="fill: currentColor">
            <path
              d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"
            ></path>
            <path
              d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"
            ></path>
            <g transform="translate(118 33)">
              <path
                d="M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4.154 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z"
              ></path>
              <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
            </g>
          </g>
        </svg>
        <svg
          role="img"
          aria-label="CoreUI Logo Signet"
          class="d-sidebar-narrow"
          width="88"
          height="32"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 102 115"
        >
          <g style="fill: currentColor">
            <path
              d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"
            ></path>
            <path
              d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"
            ></path>
          </g>
        </svg>
      </CSidebarBrand>
      <CCloseButton class="d-lg-none" aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav>
        <CNavTitle>Nav Title</CNavTitle>
        <CNavItem>
          <CNavLink href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Nav item
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> With badge
            <CBadge theme="primary" class="ms-auto">NEW</CBadge>
          </CNavLink>
        </CNavItem>
        <CNavGroup show>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Items group
          </template>
          <CNavItem>
            <CNavLink href="#">
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Items group item
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Items group item
            </CNavLink>
          </CNavItem>
        </CNavGroup>
        <CNavItem class="mt-auto">
          <CNavLink href="https://coreui.io">
            <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> Download CoreUI
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="https://coreui.io/pricing/">
            <CIcon custom-class-name="nav-icon" :icon="cilLayers" /> Try CoreUI <strong>PRO</strong>
          </CNavLink>
        </CNavItem>
      </CSidebarNav>
    </nav>
  </CSidebar>
</template>

<script setup>
import { ref } from 'vue'
import {
  CBadge,
  CButton,
  CCloseButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

const showMobile = ref(false)
</script>
```

### Narrow visibility helpers

Use the sidebar visibility helpers to swap content between regular, narrow, and narrow-unfoldable variants:

- `.d-sidebar-narrow` shows content only in the narrow state.
- `.d-sidebar-narrow-none` hides content in the narrow state.
- `.d-sidebar-narrow-unfoldable` shows content only when the sidebar uses the unfoldable variant.
- `.d-sidebar-narrow-unfoldable-none` hides content when the sidebar uses the unfoldable variant.

### Sizes

The default width is `--cui-sidebar-width`. Pass `size="sm"`, `size="lg"` or `size="xl"` for the other widths from the `$sidebar-widths` map; each size also sets the space the sidebar reserves for the content next to it, so the layout follows the width.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar v-model:show-mobile="showMobile" class="border-end" size="lg" aria-label="Sidebar">
    <CSidebarHeader class="justify-content-end d-lg-none">
      <CCloseButton aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav>
        <CNavItem>
          <CNavLink active href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Dashboard
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Components
          </CNavLink>
        </CNavItem>
      </CSidebarNav>
    </nav>
  </CSidebar>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CCloseButton,
  CNavItem,
  CNavLink,
  CSidebar,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
import { cilPuzzle, cilSpeedometer } from '@coreui/icons'

const showMobile = ref(false)
</script>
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

Use `<CNavGroup>` for expandable navigation sections. The `togglerContent` slot defines the clickable label, and nested `CNavItem` or `CNavGroup` components become the group content.

Set `show` on `CNavGroup` when the group should be expanded by default; `v-model:show` is the controlled form — see [Controlled navigation group](#controlled-navigation-group).

Use the `compact` prop on `CNavGroup` to reduce spacing only for that nested group.

### Compact navigation

_Added in 5.9.0._

Add the `compact` prop to `CSidebarNav` to reduce the vertical padding across the entire navigation.

Use the `compact` prop on `CNavGroup` to compact only a nested section.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar v-model:show-mobile="showMobile" class="border-end" aria-label="Sidebar">
    <CSidebarHeader class="justify-content-end d-lg-none">
      <CCloseButton aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav compact>
        <CNavTitle>Compact nav</CNavTitle>
        <CNavItem>
          <CNavLink href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Dashboard
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilLayers" /> Components
          </CNavLink>
        </CNavItem>
        <CNavGroup show>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Nested group
          </template>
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
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CCloseButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CSidebar,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

const showMobile = ref(false)
</script>
```

### Tree navigation

_Added in 5.9.0._

Add `variant="tree"` to `CSidebarNav` to render nested groups as a tree. Nested groups automatically keep their hierarchy, making deeper navigation levels easier to scan.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar v-model:show-mobile="showMobile" class="border-end" aria-label="Sidebar">
    <CSidebarHeader class="justify-content-end d-lg-none">
      <CCloseButton aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav variant="tree">
        <CNavGroup show>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilFolder" /> Parent item
          </template>
          <CNavItem>
            <CNavLink href="#">
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Child item
            </CNavLink>
          </CNavItem>
          <CNavGroup show>
            <template #togglerContent>
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Nested group
            </template>
            <CNavItem>
              <CNavLink href="#">
                <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Nested child
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">
                <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Nested child
              </CNavLink>
            </CNavItem>
          </CNavGroup>
        </CNavGroup>
      </CSidebarNav>
    </nav>
  </CSidebar>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CCloseButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CSidebar,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilFolder } from '@coreui/icons'

const showMobile = ref(false)
</script>
```

### Group indicator

By default, `CNavGroup` renders the standard group indicator through the `.nav-group-toggle` styles, so no additional markup is required.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar v-model:show-mobile="showMobile" class="border-end" aria-label="Sidebar">
    <CSidebarHeader class="justify-content-end d-lg-none">
      <CCloseButton aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav>
        <CNavGroup show>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Items group
          </template>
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
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CCloseButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CSidebar,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilPuzzle } from '@coreui/icons'

const showMobile = ref(false)
</script>
```

### Custom group indicator

To replace the default indicator, pass custom indicator markup inside the `togglerContent` slot using a `.nav-group-toggle-indicator` element. The `togglerContent` slot is a scoped slot that receives `{ show }`, so you can swap icons yourself based on the group state.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar v-model:show-mobile="showMobile" class="border-end" aria-label="Sidebar">
    <CSidebarHeader class="justify-content-end d-lg-none">
      <CCloseButton aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav>
        <CNavGroup show>
          <template #togglerContent="{ show }">
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Items group
            <span class="nav-group-toggle-indicator">
              <CIcon class="icon icon-sm" :icon="show ? cilMinus : cilPlus" />
            </span>
          </template>
          <CNavItem>
            <CNavLink href="#">Items group item</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Items group item</CNavLink>
          </CNavItem>
        </CNavGroup>
        <CNavGroup>
          <template #togglerContent="{ show }">
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Alternate indicator
            <span class="nav-group-toggle-indicator">
              <CIcon
                class="icon icon-sm"
                :icon="show ? cilChevronCircleUpAlt : cilChevronCircleDownAlt"
              />
            </span>
          </template>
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
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CCloseButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CSidebar,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import {
  cilChevronCircleDownAlt,
  cilChevronCircleUpAlt,
  cilMinus,
  cilPlus,
  cilPuzzle,
} from '@coreui/icons'

const showMobile = ref(false)
</script>
```

### Controlled navigation group

_Added in 5.9.0._

`CNavGroup` works uncontrolled by default—clicking the toggler expands and collapses it. To control it from the parent, bind `show` and listen to `update:show` (or use `v-model:show`). In controlled mode the toggler only requests a change through `update:show`; the group follows the `show` prop, so the parent has the final say.

This makes it possible to keep a section open even when the user clicks to collapse it—useful for a route-aware sidebar that must keep the active section expanded. Toggle the lock and try to collapse the group: while locked, the parent rejects the change and the group stays open.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar v-model:show-mobile="showMobile" class="border-end" aria-label="Sidebar">
    <CSidebarHeader class="justify-content-end d-lg-none">
      <CCloseButton aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav>
        <CNavItem>
          <CNavLink href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Dashboard
          </CNavLink>
        </CNavItem>
        <CNavGroup :show="show" @update:show="handleShowChange">
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Active section
          </template>
          <CNavItem>
            <CNavLink href="#">Overview</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Settings</CNavLink>
          </CNavItem>
        </CNavGroup>
        <CNavGroup>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilLayers" /> Components
          </template>
          <CNavItem>
            <CNavLink href="#">Base</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Buttons</CNavLink>
          </CNavItem>
          <CNavGroup>
            <template #togglerContent>
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Forms
            </template>
            <CNavItem>
              <CNavLink href="#">Inputs</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">Selects</CNavLink>
            </CNavItem>
          </CNavGroup>
        </CNavGroup>
        <CNavGroup>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilSettings" /> Settings
          </template>
          <CNavItem>
            <CNavLink href="#">Profile</CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">Security</CNavLink>
          </CNavItem>
        </CNavGroup>
        <CNavItem>
          <CNavLink href="https://coreui.io">
            <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> Download CoreUI
          </CNavLink>
        </CNavItem>
      </CSidebarNav>
    </nav>
    <CSidebarFooter class="border-top">
      <CButton theme="primary" size="sm" @click="locked = !locked">
        {{ locked ? 'Unlock collapsing' : 'Lock the active section open' }}
      </CButton>
    </CSidebarFooter>
  </CSidebar>
</template>

<script setup>
import { ref } from 'vue'
import {
  CButton,
  CCloseButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CSidebar,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSettings, cilSpeedometer } from '@coreui/icons'

const show = ref(true)
const locked = ref(true)
const showMobile = ref(false)

const handleShowChange = (value) => {
  if (!value && locked.value) {
    return
  }

  show.value = value
}
</script>
```

## Color schemes

A sidebar follows the page's color scheme. `color-scheme="dark"` and `color-scheme="light"` pin it to one scheme whatever the page uses — the same switch as `data-coreui-theme="dark"` or `"light"` on the element — so a dark navigation column can sit on a light page.

```html
<template>
  <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = !showMobile">
    Toggle sidebar
  </CButton>
  <CSidebar
    v-model:show-mobile="showMobile"
    class="border-end"
    color-scheme="dark"
    aria-label="Sidebar"
  >
    <CSidebarHeader class="border-bottom">
      <CSidebarBrand>
        <svg
          role="img"
          aria-label="CoreUI Logo Full"
          width="88"
          height="32"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 312 115"
        >
          <g style="fill: currentColor">
            <path
              d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"
            ></path>
            <path
              d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"
            ></path>
            <g transform="translate(118 33)">
              <path
                d="M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4.154 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z"
              ></path>
              <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
            </g>
          </g>
        </svg>
      </CSidebarBrand>
      <CCloseButton class="d-lg-none" aria-label="Close" @click="showMobile = false" />
    </CSidebarHeader>
    <nav class="d-contents" aria-label="Main">
      <CSidebarNav>
        <CNavTitle>Nav Title</CNavTitle>
        <CNavItem>
          <CNavLink href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Nav item
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="#">
            <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> With badge
            <CBadge theme="primary" class="ms-auto">NEW</CBadge>
          </CNavLink>
        </CNavItem>
        <CNavGroup>
          <template #togglerContent>
            <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Nav dropdown
          </template>
          <CNavItem>
            <CNavLink href="#">
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Nav dropdown item
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">
              <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Nav dropdown item
            </CNavLink>
          </CNavItem>
        </CNavGroup>
        <CNavItem>
          <CNavLink href="https://coreui.io">
            <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> Download CoreUI
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="https://coreui.io/pricing/">
            <CIcon custom-class-name="nav-icon" :icon="cilLayers" /> Try CoreUI <strong>PRO</strong>
          </CNavLink>
        </CNavItem>
      </CSidebarNav>
    </nav>
  </CSidebar>
</template>

<script setup>
import { ref } from 'vue'
import {
  CBadge,
  CButton,
  CCloseButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarNav,
} from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

const showMobile = ref(false)
</script>
```

## Theme variants

Add a [`.theme-{color}` class](https://coreui.io/vue/docs/customize/components/#theme-variants) to the sidebar and it paints its surface, text, icons and the hover and active links from that color's slots — the background from `--cui-theme-bg`, the text from `--cui-theme-contrast`, the hovered and active links from `--cui-theme-hover` and `--cui-theme-active`. Combine it with `color-scheme` when the color needs a fixed scheme.

```html
<template>
  <div class="d-flex flex-wrap">
    <template v-for="name in themes" :key="name">
      <CButton class="m-3 d-lg-none" theme="primary" @click="showMobile = name">
        Toggle {{ name }} sidebar
      </CButton>
      <CSidebar
        :show-mobile="showMobile === name"
        :class="`theme-${name}`"
        class="border-end border-bottom"
        style="--cui-sidebar-width: 13rem"
        :aria-label="`${name[0].toUpperCase()}${name.slice(1)} sidebar`"
        @update:show-mobile="(value) => (showMobile = value ? name : null)"
      >
        <CSidebarHeader>
          <CSidebarBrand>
            <svg
              role="img"
              aria-label="CoreUI Logo Full"
              width="88"
              height="32"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 312 115"
            >
              <g style="fill: currentColor">
                <path
                  d="M96 24.124 57 1.608a12 12 0 0 0-12 0L6 24.124a12.034 12.034 0 0 0-6 10.393V79.55a12.033 12.033 0 0 0 6 10.392l39 22.517a12 12 0 0 0 12 0l39-22.517a12.033 12.033 0 0 0 6-10.392V34.517a12.034 12.034 0 0 0-6-10.393ZM94 79.55a4 4 0 0 1-2 3.464l-39 22.517a4 4 0 0 1-4 0L10 83.014a4 4 0 0 1-2-3.464V34.517a4 4 0 0 1 2-3.464L49 8.536a4 4 0 0 1 4 0l39 22.517a4 4 0 0 1 2 3.464V79.55Z"
                ></path>
                <path
                  d="M74.022 70.071h-2.866a4 4 0 0 0-1.925.494L51.95 80.05 32 68.531V45.554l19.95-11.519 17.29 9.455a4 4 0 0 0 1.919.49h2.863a2 2 0 0 0 2-2v-2.71a2 2 0 0 0-1.04-1.756L55.793 27.02a8.04 8.04 0 0 0-7.843.09L28 38.626a8.025 8.025 0 0 0-4 6.929V68.53a8 8 0 0 0 4 6.928l19.95 11.519a8.043 8.043 0 0 0 7.843.088l19.19-10.532a2 2 0 0 0 1.038-1.753v-2.71a2 2 0 0 0-2-2Z"
                ></path>
                <g transform="translate(118 33)">
                  <path
                    d="M50.745.428c-8.28.01-14.99 6.72-15 15v17.277c0 8.285 6.715 15 15 15 8.284 0 15-6.715 15-15V15.428c-.01-8.28-6.72-14.99-15-15Zm7 32.277a7 7 0 0 1-14 0V15.428a7 7 0 0 1 14 0v17.277ZM14.079 8.488a7.01 7.01 0 0 1 7.868 6.075.99.99 0 0 0 .984.865h6.03a1.01 1.01 0 0 0 1-1.097C29.354 6.206 22.38.046 14.243.447 6.161 1-.086 7.762 0 15.864V32.27c-.087 8.101 6.161 14.864 14.244 15.416 8.137.401 15.11-5.759 15.716-13.883a1.01 1.01 0 0 0-.999-1.098h-6.03a.99.99 0 0 0-.985.865 7.01 7.01 0 0 1-7.868 6.076A7.164 7.164 0 0 1 8 32.461V15.672a7.164 7.164 0 0 1 6.079-7.184ZM96.922 27.994a12.158 12.158 0 0 0 7.184-11.077v-3.7c0-6.71-5.44-12.15-12.149-12.15H75a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-17h6.621l7.916 17.413a1 1 0 0 0 .91.587h6.591a1 1 0 0 0 .91-1.414l-8.026-17.659Zm-.816-11.077a4.154 4.154 0 0 1-4.148 4.15h-9.852v-12h9.852a4.154 4.154 0 0 1 4.148 4.15v3.7ZM139 1.067h-26a1 1 0 0 0-1 1v44a1 1 0 0 0 1 1h26a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-19v-12h13a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-13v-10h19a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1ZM177 1.067h-6a1 1 0 0 0-1 1v22.647a7.007 7.007 0 1 1-14 0V2.067a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v22.647a15.003 15.003 0 1 0 30 0V2.067a1 1 0 0 0-1-1Z"
                  ></path>
                  <rect width="8" height="38" x="186" y="1.067" rx="1"></rect>
                </g>
              </g>
            </svg>
          </CSidebarBrand>
          <CCloseButton class="d-lg-none" aria-label="Close" @click="showMobile = null" />
        </CSidebarHeader>
        <nav class="d-contents" aria-label="Main">
          <CSidebarNav>
            <CNavTitle>Nav Title</CNavTitle>
            <CNavItem>
              <CNavLink active href="#">
                <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Nav item
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="#">
                <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> With badge
                <CBadge class="theme-inverse ms-auto">NEW</CBadge>
              </CNavLink>
            </CNavItem>
            <CNavGroup show>
              <template #togglerContent>
                <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Items group
              </template>
              <CNavItem>
                <CNavLink href="#">
                  <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Items group
                  item
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink href="#">
                  <span class="nav-icon"><span class="nav-icon-bullet"></span></span> Items group
                  item
                </CNavLink>
              </CNavItem>
            </CNavGroup>
            <CNavItem class="mt-6">
              <CNavLink href="https://coreui.io">
                <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> Download CoreUI
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink href="https://coreui.io/pricing/">
                <CIcon custom-class-name="nav-icon" :icon="cilLayers" /> Try CoreUI
                <strong>PRO</strong>
              </CNavLink>
            </CNavItem>
          </CSidebarNav>
        </nav>
        <CSidebarFooter class="border-top d-flex">
          <CSidebarToggler class="d-none d-lg-block" aria-label="Toggle the narrow sidebar" />
        </CSidebarFooter>
      </CSidebar>
    </template>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  CBadge,
  CButton,
  CCloseButton,
  CNavGroup,
  CNavItem,
  CNavLink,
  CNavTitle,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarNav,
  CSidebarToggler,
} from '@coreui/vue-pro'
import { CIcon } from '@coreui/icons-vue'
import { cilCloudDownload, cilLayers, cilPuzzle, cilSpeedometer } from '@coreui/icons'

const themes = ['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'inverse']

const showMobile = ref(null)
</script>
```

## Placement

By default, placement for sidebar components is on the left side of the viewport, but you can change it with the `placement` prop:

- `placement="start"` places the sidebar on the left side of the viewport.
- `placement="end"` places the sidebar on the right side of the viewport.

## Usage with v-model

_Added in 6.0.0._

The sidebar has two states, one for each side of the `lg` breakpoint, and a model for each:

- `show` / `v-model:show` — from `lg` up: shown in the page layout or hidden, or, for an `overlaid` sidebar, open over the page or closed. Defaults to shown, and to closed for an `overlaid` sidebar.
- `showMobile` / `v-model:show-mobile` — below `lg`, where the sidebar opens over the page as a modal dialog. Defaults to closed.

Bind a model and the sidebar renders what you pass: Escape, a click on the backdrop and a click on a navigation link only emit `update:show` or `update:showMobile` with `false`, so feed the change back, or nothing closes. A group toggle, a disabled link and a click that opens the link in a new tab or window (a modifier key or a button other than the main one) leave the dialog open. The page's toggler picks the model by width: `window.matchMedia('(width < 1024px)')` matches the `lg` breakpoint of the default grid, and the example keeps the match in a ref through the query's `change` event, so the toggler's `aria-expanded` reports `showMobile` below `lg` and `show` from `lg` up, and its `aria-controls` points at the sidebar's `id`:

```html
<template>
  <div class="d-flex align-items-start">
    <CSidebar
      id="sidebar-controlled"
      v-model:show="show"
      v-model:show-mobile="showMobile"
      class="border-end"
      aria-label="Sidebar"
    >
      <CSidebarHeader class="border-bottom">
        <CSidebarBrand>CoreUI</CSidebarBrand>
        <CCloseButton class="d-lg-none" aria-label="Close sidebar" @click="showMobile = false" />
      </CSidebarHeader>
      <nav class="d-contents" aria-label="Main">
        <CSidebarNav>
          <CNavTitle>Navigation</CNavTitle>
          <CNavItem>
            <CNavLink href="#">
              <CIcon custom-class-name="nav-icon" :icon="cilSpeedometer" /> Dashboard
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#">
              <CIcon custom-class-name="nav-icon" :icon="cilPuzzle" /> Components
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="https://coreui.io">
              <CIcon custom-class-name="nav-icon" :icon="cilCloudDownload" /> Download CoreUI
            </CNavLink>
          </CNavItem>
        </CSidebarNav>
      </nav>
    </CSidebar>
    <CButton
      class="m-4"
      theme="primary"
      aria-controls="sidebar-controlled"
      :aria-expanded="mobile ? showMobile : show"
      @click="toggleSidebar"
    >
      Toggle sidebar
    </CButton>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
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
} from '@coreui/vue'

import { CIcon } from '@coreui/icons-vue'
import { cilCloudDownload, cilPuzzle, cilSpeedometer } from '@coreui/icons'

let query = null

const mobile = ref(false)
const show = ref(true)
const showMobile = ref(false)

const handleChange = () => {
  mobile.value = query.matches
}

onMounted(() => {
  query = window.matchMedia('(width < 1024px)')
  handleChange()
  query.addEventListener('change', handleChange)
})

onBeforeUnmount(() => {
  query?.removeEventListener('change', handleChange)
})

const toggleSidebar = () => {
  if (mobile.value) {
    showMobile.value = !showMobile.value
  } else {
    show.value = !show.value
  }
}
</script>
```

Crossing the breakpoint opens nothing by itself, as long as the page writes the change back. Each width keeps only the state that applies to it: on the desktop an open mobile dialog is reset through `update:showMobile` with `false`, on the phone an open `overlaid` sidebar through `update:show` with `false`, also when the component mounts. A sidebar shown in the layout therefore starts closed on the phone, and widening leaves `show` as it was. A bound `showMobile` or `show` that the page keeps `true` despite the event opens the dialog again when the viewport comes back to that width. Widening closes the mobile dialog at once, without the exit transition. When the sidebar is then shown in the layout, focus that was on a link in the sidebar stays there; when it is hidden (`show` set to `false`) or `overlaid`, the focus goes back to the control that opened the dialog, as it does when narrowing closes an open `overlaid` sidebar.

### Initial open state

Pass a model one-way to seed the starting state and let the sidebar manage itself from there.

```vue
<CSidebar :show="false">
```

`update:show` and `update:showMobile` fire either way whenever the sidebar requests a change. The deprecated `visible` prop sets the starting state from `lg` up and is ignored when `show` is set. A later change of it writes the state of the current width only: `showMobile` below `lg`, `show` from `lg` up.

## Accessibility

- Below `lg` and for an `overlaid` sidebar the sidebar is a modal dialog: focus moves to its first focusable element, Tab stays inside, the page behind is inert and Escape closes it. Keep a `CCloseButton` in `CSidebarHeader`, and hide controls that do nothing on a phone, such as the narrow and unfoldable toggles, below `lg` (`class="d-none d-lg-flex"`), so focus lands on the close button.
- Name the dialog with `aria-label` or `aria-labelledby` on `CSidebar`, and the navigation with `aria-label` on `CSidebarNav`. From `lg` up the sidebar is part of the page: it gets `role="presentation"` and `CSidebar` leaves its `aria-label`, `aria-labelledby` and `aria-describedby` off until it opens as a dialog again, so screen readers announce the navigation, not a dialog.
- Give icon-only buttons in the sidebar, such as the unfoldable toggle or `CSidebarToggler`, an `aria-label`.
- The toggler of a navigation group (`CNavGroup`) is a link with `aria-expanded`, kept in sync as the group opens and closes.
- A closed or hidden sidebar is `visibility: hidden`, so its links leave the tab order and screen readers skip it. A sidebar hidden with `show` set to `false` stays visible for the `.15s` slide; if you lengthen the slide through `--cui-sidebar-transition`, give `.sidebar.hide` a `visibility` transition of the same length.

## API

Check out the documentation below for a comprehensive guide to all the props you can use with the components mentioned here.

- [&lt;CSidebar /&gt;](./api/#csidebar)
- [&lt;CSidebarBrand /&gt;](./api/#csidebarbrand)
- [&lt;CSidebarFooter /&gt;](./api/#csidebarfooter)
- [&lt;CSidebarHeader /&gt;](./api/#csidebarheader)
- [&lt;CSidebarNav /&gt;](./api/#csidebarnav)
- [&lt;CSidebarToggler /&gt;](./api/#csidebartoggler)

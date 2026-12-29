# Vue Tabs Component Accessibility

> Detailed overview of the accessibility features implemented in CoreUI Vue Tabs, ensuring compliance with WAI-ARIA guidelines.

## Accessibility

Dynamic tabbed interfaces, as described in the [<abbr title="Web Accessibility Initiative">WAI</abbr> <abbr title="Accessible Rich Internet Applications">ARIA</abbr> Authoring Practices](https://www.w3.org/TR/wai-aria-practices/#tabpanel), require `role="tablist"`, `role="tab"`, `role="tabpanel"`, and additional `aria-` attributes in order to convey their structure, functionality and current state to users of assistive technologies (such as screen readers).

### WAI-ARIA Roles

- The element that serves as the container for the set of tabs has the role `tablist`.
- Each element that serves as a tab has the role `tab` and is contained within the element with the role `tablist`.
- Each element that contains the content panel for a tab has the role `tabpanel`.
- If the tab list has a visible label, the element with the role `tablist` has `aria-labelledby` set to a value that refers to the labeling element. Otherwise, the `tablist` element has a label provided by `aria-label`.
- Each element with the role `tab` has the property `aria-controls` referring to its associated `tabpanel` element.
- The active tab element has the state `aria-selected` set to `true`, and all other tab elements have it set to `false`.
- Each element with the role `tabpanel` has the property `aria-labelledby` referring to its associated `tab` element.

Our Vue Tabs component automatically manages all `role="..."` and `aria-` attributes for accessibility. It also handles the selected state by adding `aria-selected="true"` to the active tab. Additionally, you have the flexibility to manually set these attributes, as shown in the example below:

```vue
<CTabs :active-item-key="2">
  <CTabList variant="tabs">
    <CTab id="home-tab" aria-controls="home-tab-pane" :item-key="1">Home</CTab>
    <CTab id="profile-tab" aria-controls="profile-tab-pane" :item-key="2">Profile</CTab>
    <CTab id="contact-tab" aria-controls="contact-tab-pane" :item-key="3">Contact</CTab>
    <CTab id="disabled-tab" aria-controls="disabled-tab-pane" disabled :item-key="4">Disabled</CTab>
  </CTabList>
  <CTabContent>
    <CTabPanel id="home-tab-pane" class="p-4" aria-labelledby="home-tab" :item-key="1">
      Home tab content
    </CTabPanel>
    <CTabPanel id="profile-tab-pane" class="p-4" aria-labelledby="profile-tab" :item-key="2">
      Profile tab content
    </CTabPanel>
    <CTabPanel id="contact-tab-pane" class="p-4" aria-labelledby="contact-tab" :item-key="3">
      Contact tab content
    </CTabPanel>
    <CTabPanel id="disabled-tab-pane" class="p-4" aria-labelledby="disabled-tab" :item-key="4">
      Disabled tab content
    </CTabPanel>
  </CTabContent>
</CTabs>
```

Pass `id`, `aria-controls` and `aria-labelledby` only together, on the tab and on its panel: an attribute you pass replaces the one the component writes, so a value that points at no element leaves the tab without its panel and the panel without a name.

### Keyboard support
**When focus enters the tab list:**

<kbd>Tab</kbd>: It places focus on the active `tab` element. When the active item key matches no tab or the active tab is disabled, it places focus on the first tab that is not disabled, which then becomes active.

**When focus is on a tab element:**

<kbd>Tab</kbd>: Moves focus to the next element in the tab sequence, typically the tabpanel unless the first focusable element inside the tabpanel is found earlier.

<kbd>Left Arrow</kbd>: Moves focus to the previous tab. If on the first tab, it wraps around to the last tab.

<kbd>Right Arrow</kbd>: Moves focus to the next tab. If on the last tab, it wraps around to the first tab.

In a right-to-left layout <kbd>Left Arrow</kbd> and <kbd>Right Arrow</kbd> swap: <kbd>Left Arrow</kbd> moves to the next tab and <kbd>Right Arrow</kbd> to the previous one. An arrow, <kbd>Home</kbd> or <kbd>End</kbd> pressed with <kbd>Alt</kbd>, <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> is left to the browser.

<kbd>Home</kbd>: Moves focus to the first tab.

<kbd>End</kbd>: Moves focus to the last tab.

**When the page changes the active tab:**

Setting `activeItemKey` to another tab while focus is on the active tab or inside its panel moves focus to the newly active tab, unless that tab is disabled or hidden. Focus anywhere else on the page stays where it is, so a tab changed on page load or out of view does not take it.

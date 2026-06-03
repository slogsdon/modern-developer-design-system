# Component API

This document provides a detailed API reference for the components available in the Modern Developer Design System. All components are built as standard [Web Components (Custom Elements)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Components), which ensures they are framework-agnostic and interoperable.

## Table of Contents

- [Core Concepts](#core-concepts)
- [Forms](#forms)
  - [Button (`<dev-button>`)](#button-dev-button)
  - [Input (`<dev-input>`)](#input-dev-input)
  - [Checkbox (`<dev-checkbox>`)](#checkbox-dev-checkbox)
- [Data Display](#data-display)
  - [Accordion (`<dev-accordion>`)](#accordion-dev-accordion)
  - [Card (`<dev-card>`)](#card-dev-card)
- [Feedback](#feedback)
  - [Alert (`<dev-alert>`)](#alert-dev-alert)
  - [Modal (`<dev-modal>`)](#modal-dev-modal)
- [Navigation](#navigation)
  - [Tabs (`<dev-tabs>`)](#tabs-dev-tabs)
- [Layout](#layout)
  - [Stack (`<dev-stack>`)](#stack-dev-stack)

## Core Concepts

### Properties (Props)

Component behavior and appearance are configured using properties. These can be set as HTML attributes (in `kebab-case`) or directly as JavaScript properties (in `camelCase`).

```html
<!-- As an HTML attribute -->
<dev-button variant="secondary" size="lg"></dev-button>

<script>
  // As a JavaScript property
  const button = document.querySelector('dev-button');
  button.variant = 'secondary';
  button.size = 'lg';
</script>
```

Boolean properties are considered `true` if the attribute is present and `false` if it is absent.

```html
<!-- Disabled -->
<dev-button disabled></dev-button>

<!-- Not disabled -->
<dev-button></dev-button>
```

### Events

Components use standard `CustomEvent`s to notify your application of state changes or user interactions. These events bubble up through the DOM and are "composed," meaning they will cross Shadow DOM boundaries. You can listen for them using the standard `addEventListener` method.

Event details are passed in the `detail` property of the event object.

```html
<script>
  const input = document.querySelector('dev-input');
  input.addEventListener('dev-input:change', (event) => {
    // The event payload is in event.detail
    console.log('New value:', event.detail.value);
  });
</script>
```

### Slots

Components use the `<slot>` element to allow you to inject your own content. Some components have a single default slot, while others have named slots for specific areas like `header` or `footer`.

```html
<dev-card>
  <h3 slot="header">Card Header</h3>
  <p>This content goes into the default slot.</p>
  <div slot="footer">Card Footer</div>
</dev-card>
```

---

## Forms

### Button (`<dev-button>`)

A clickable button element available in multiple variants and sizes. It wraps the native `<button>` element and forwards click events.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `variant` | `variant` | `'primary'` \| `'secondary'` \| `'ghost'` | `'primary'` | The visual style of the button. |
| `size` | `size` | `'sm'` \| `'md'` \| `'lg'` | `'md'` | The size of the button. |
| `type` | `type` | `'button'` \| `'submit'` \| `'reset'` | `'button'` | The native button `type`. |
| `disabled` | `disabled` | `boolean` | `false` | Disables the button and prevents interaction. |
| `loading` | `loading` | `boolean` | `false` | Shows a loading spinner and disables the button. |

#### Slots

| Name | Description |
|---|---|
| (default) | The content of the button, such as text or an icon. |

#### Example Usage

```html
<dev-button variant="primary" size="lg">Primary Large</dev-button>
<dev-button variant="secondary" disabled>Secondary Disabled</dev-button>
<dev-button variant="ghost" loading>Ghost Loading</dev-button>
```

### Input (`<dev-input>`)

A flexible input component that can be a single-line text field or a multi-line textarea. It is form-associated and supports native validation.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `label` | `label` | `string` | `''` | Text for the `<label>` element above the input. |
| `value` | `value` | `string` | `''` | The current value of the input. |
| `name` | `name` | `string` | `''` | The `name` attribute, used for form submission. |
| `type` | `type` | `string` | `'text'` | The input type (e.g., `'text'`, `'email'`, `'password'`). |
| `placeholder` | `placeholder`| `string` | `''` | Placeholder text to display when the input is empty. |
| `state` | `state` | `'default'` \| `'success'` \| `'error'` | `'default'` | The validation state, affecting border color. |
| `error` | `error` | `string` | `''` | An error message to display. Setting this automatically sets `state` to `'error'`. |
| `description` | `description`| `string` | `''` | Additional help text to display below the input. |
| `multiline` | `multiline` | `boolean` | `false` | If `true`, renders a `<textarea>` instead of an `<input>`. |
| `rows` | `rows` | `number` | `3` | Number of rows for a multi-line input. |
| `required` | `required` | `boolean` | `false` | Marks the input as required for form submission. |
| `disabled` | `disabled` | `boolean` | `false` | Disables the input. |

#### Events

| Name | Payload (`event.detail`) | Description |
|---|---|---|
| `dev-input:input` | `{ value: string, name: string }` | Fired debounced as the user types. |
| `dev-input:change`| `{ value: string, name: string }` | Fired debounced when the input loses focus after its value has changed. |

#### Example Usage

```html
<dev-input
  label="Email Address"
  name="email"
  type="email"
  placeholder="you@example.com"
  required
  description="We'll never share your email."
></dev-input>
```

### Checkbox (`<dev-checkbox>`)

A checkbox control with a label. It is form-associated.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `checked` | `checked` | `boolean` | `false` | Whether the checkbox is checked. |
| `name` | `name` | `string` | `''` | The `name` attribute for form submission. |
| `value` | `value` | `string` | `'on'` | The `value` submitted with the form when checked. |
| `disabled` | `disabled` | `boolean` | `false` | Disables the checkbox. |

#### Events

| Name | Payload (`event.detail`) | Description |
|---|---|---|
| `dev-checkbox:change` | `{ checked: boolean }` | Fired when the checked state changes. |

#### Slots

| Name | Description |
|---|---|
| (default) | The label for the checkbox. |

#### Example Usage

```html
<dev-checkbox name="subscribe" checked>
  Subscribe to newsletter
</dev-checkbox>
```

---

## Data Display

### Accordion (`<dev-accordion>`)

A vertically stacked set of interactive headings that each reveal a section of content.

#### How to Use

Content for the accordion is defined by adding direct child elements to `<dev-accordion>`. The heading for each section is taken from the child's `data-label` attribute.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `multiple` | `multiple` | `boolean` | `false` | If `true`, allows multiple sections to be open simultaneously. |
| `open-indexes` | `openIndexes` | `string` | `'0'` | A comma-separated string of numbers representing the indexes of initially open sections. |

#### Events

| Name | Payload (`event.detail`) | Description |
|---|---|---|
| `dev-accordion:toggle` | `{ index: number, open: boolean }` | Fired when a section is opened or closed. |

#### Example Usage

```html
<dev-accordion>
  <div data-label="Section 1">
    <p>Content for the first section.</p>
  </div>
  <div data-label="Section 2">
    <p>Content for the second section.</p>
  </div>
</dev-accordion>
```

### Card (`<dev-card>`)

A flexible content container with options for elevation and padding.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `elevation` | `elevation` | `'subtle'` \| `'none'` | `'subtle'` | The shadow level to create a sense of depth. |
| `padding` | `padding` | `string` (key of spacing tokens) | `'6'` | The spacing token key for the card's internal padding. |

#### Slots

| Name | Description |
|---|---|
| `header` | Content to be placed at the top of the card. |
| (default) | The main content of the card. |
| `footer` | Content to be placed at the bottom of the card. |

#### Example Usage

```html
<dev-card padding="8">
  <h3 slot="header">Card Title</h3>
  <p>This is the body of the card.</p>
  <dev-button slot="footer">Action</dev-button>
</dev-card>
```

---

## Feedback

### Alert (`<dev-alert>`)

A component for displaying important, contextual messages.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `variant` | `variant` | `'info'` \| `'success'` \| `'warning'` \| `'danger'` \| `'neutral'`| `'info'` | The style and semantic meaning of the alert. |
| `heading` | `heading` | `string` | `''` | An optional bold heading for the alert. |
| `closable` | `closable`| `boolean` | `false` | If `true`, displays a close button. |

#### Events

| Name | Payload (`event.detail`) | Description |
|---|---|---|
| `dev-alert:close` | `{ reason: 'button' }` | Fired when the close button is clicked. The component removes itself after firing. |

#### Slots

| Name | Description |
|---|---|
| (default) | The main message of the alert. |

#### Example Usage

```html
<dev-alert variant="success" heading="Success!" closable>
  Your profile was updated.
</dev-alert>
```

### Modal (`<dev-modal>`)

A dialog that appears on top of the main content, disabling interaction with the rest of the page. It includes focus trapping and body scroll locking for accessibility.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `open` | `open` | `boolean` | `false` | Controls the visibility of the modal. |
| `title` | `title` | `string` | `''` | The title displayed in the modal's header. |
| `size` | `size` | `'sm'` \| `'md'` \| `'lg'` | `'md'` | The maximum width of the modal. |
| `closable`| `closable`| `boolean` | `true` | If `false`, the modal cannot be closed by the user (no close button, no escape key, no overlay click). |

#### Events

| Name | Payload (`event.detail`) | Description |
|---|---|---|
| `dev-modal:close` | `{ reason: 'escape' \| 'overlay' \| 'button' \| 'programmatic' }` | Fired when a request to close the modal occurs. You must listen for this event and set `open="false"` to close the modal. |

#### Slots

| Name | Description |
|---|---|
| (default) | The content for the modal's body. |

#### Example Usage

```html
<dev-button id="open-modal-btn">Open Modal</dev-button>

<dev-modal title="My Modal" id="my-modal">
  <p>This is the content of the modal.</p>
  <dev-button slot="footer" id="close-modal-btn">Close</dev-button>
</dev-modal>

<script>
  const modal = document.getElementById('my-modal');
  const openBtn = document.getElementById('open-modal-btn');
  const closeBtn = document.getElementById('close-modal-btn');

  openBtn.addEventListener('click', () => modal.open = true);
  closeBtn.addEventListener('click', () => modal.open = false);
  modal.addEventListener('dev-modal:close', () => modal.open = false);
</script>
```

---

## Navigation

### Tabs (`<dev-tabs>`)

A set of layered sections of content, known as tab panels, that are displayed one at a time.

#### How to Use

Like the Accordion, Tabs are created by adding direct child elements to `<dev-tabs>`. The tab's label is taken from the child's `data-label` attribute.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `selected-index`| `selectedIndex`| `number` | `0` | The index of the currently active tab. |

#### Events

| Name | Payload (`event.detail`) | Description |
|---|---|---|
| `dev-tabs:change` | `{ selectedIndex: number, previousIndex: number }` | Fired when the active tab changes. |

#### Example Usage

```html
<dev-tabs>
  <div data-label="Profile">
    <p>User profile content goes here.</p>
  </div>
  <div data-label="Settings">
    <p>Account settings form goes here.</p>
  </div>
  <div data-label="Billing">
    <p>Billing history and options.</p>
  </div>
</dev-tabs>
```

---

## Layout

### Stack (`<dev-stack>`)

A layout primitive for arranging a group of elements in a vertical line with a consistent gap between them.

#### Properties

| Attribute | JS Property | Type | Default | Description |
|---|---|---|---|---|
| `gap` | `gap` | `string` | (spacing token `4`) | The space between each child element. Accepts any valid CSS `gap` value. |
| `align` | `align` | `'start'` \| `'center'` \| `'end'` \| `'stretch'` | `'stretch'` | The horizontal alignment of the children (`align-items`). |

#### Slots

| Name | Description |
|---|---|
| (default) | The elements to be arranged in the stack. |

#### Example Usage

```html
<dev-stack gap="1rem" align="center">
  <dev-card>Item 1</dev-card>
  <dev-card>Item 2</dev-card>
  <dev-card>Item 3</dev-card>
</dev-stack>
```

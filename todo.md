# Design System Implementation Todo List

This document outlines the remaining work to align the project with the `design-system-a.md` specification.

## Recently Implemented (Latest Session)

The following components were implemented and are now available:

Documentation/demo coverage has been added for **Form**, **Menubar**, **Navigation Menu**, **Carousel**, **Resizable**, and **Item**.

### Forms
- **Date Picker** (`src/components/forms/DatePicker.ts`) - Input with calendar popover (single/multiple/range)
- **Button Group** (`src/components/forms/ButtonGroup.ts`) - Groups buttons with connected styling
- **Combobox** (`src/components/forms/Combobox.ts`) - Searchable select with filtering
- **Field** (`src/components/forms/Field.ts`) - Form field wrapper combining label, control, description, and error
- **Form** (`src/components/forms/Form.ts`) - Form wrapper with validation and state management
- **Input Group** (`src/components/forms/InputGroup.ts`) - Groups inputs with prefix/suffix elements
- **Input OTP** (`src/components/forms/InputOTP.ts`) - Multi-slot input for one-time passwords
- **Label** (`src/components/forms/Label.ts`) - Accessible form label with required indicator
- **Native Select** (`src/components/forms/NativeSelect.ts`) - Styled native select element
- **Select** (`src/components/forms/Select.ts`) - Custom select with keyboard navigation
- **Textarea** (`src/components/forms/Textarea.ts`) - Multi-line text input with auto-resize
- **Toggle Group** (`src/components/forms/ToggleGroup.ts`) - Group of toggle buttons with single/multiple selection

### Navigation
- **Menubar** (`src/components/navigation/Menubar.ts`) - Horizontal application menu with dropdowns
- **Navigation Menu** (`src/components/navigation/NavigationMenu.ts`) - Complex navigation menu with multi-level dropdowns

### Data Display
- **Calendar** (`src/components/data-display/Calendar.ts`) - Calendar grid with single/multiple/range selection
- **Aspect Ratio** (`src/components/data-display/AspectRatio.ts`) - Maintains consistent aspect ratio for content
- **Carousel** (`src/components/data-display/Carousel.ts`) - Content slider with auto-play and navigation
- **Chart** (`src/components/data-display/Chart.ts`) - Lightweight SVG line/bar/area chart
- **Data Table** (`src/components/data-display/DataTable.ts`) - Filterable, sortable, paginated table
- **Kbd** (`src/components/data-display/Kbd.ts`) - Keyboard shortcut display component
- **Typography** (`src/components/data-display/Typography.ts`) - Standardized text styles

### Feedback
- **Alert Dialog** (`src/components/feedback/AlertDialog.ts`) - Modal for destructive actions
- **Drawer** (`src/components/feedback/Drawer.ts`) - Slide-out panel from screen edges
- **Hover Card** (`src/components/feedback/HoverCard.ts`) - Rich content on hover with positioning
- **Popover** (`src/components/feedback/Popover.ts`) - Floating content anchored to trigger element
- **Sheet** (`src/components/feedback/Sheet.ts`) - Side/bottom sheet overlay
- **Skeleton** (`src/components/feedback/Skeleton.ts`) - Loading placeholder with animations
- **Spinner** (`src/components/feedback/Spinner.ts`) - Enhanced spinner with multiple animation variants

### Layout
- **Collapsible** (`src/components/layout/Collapsible.ts`) - Show/hide content with animation
- **Command** (`src/components/layout/Command.ts`) - Command palette for keyboard-driven navigation
- **Context Menu** (`src/components/layout/ContextMenu.ts`) - Right-click menu with customizable items
- **Item** (`src/components/layout/Item.ts`) - Generic list/menu item component
- **Resizable** (`src/components/layout/Resizable.ts`) - Resizable panel with drag handle
- **Scroll Area** (`src/components/layout/ScrollArea.ts`) - Scrollable container with custom-styled scrollbars
- **Separator** (`src/components/layout/Separator.ts`) - Horizontal/vertical divider

---

## I. Missing Core Components

### Forms
- [x] **Alert Dialog**: Implement a modal for destructive actions.
- [x] **Button Group**: Create a wrapper for grouping buttons.
- [x] **Combobox**: Implement a searchable select component.
- [x] **Field**: Create a form field wrapper for label, control, and description.
- [x] **Form**: Implement a form component to manage form state and submissions.
- [x] **Input Group**: Create a component for grouping inputs with other elements.
- [x] **Input OTP**: Implement a multi-slot input for one-time passwords.
- [x] **Label**: Create a form label component.
- [x] **Native Select**: Implement a styled native select element.
- [x] **Select**: Implement a custom select component.
- [x] **Textarea**: Implement a multi-line text input.
- [x] **Toggle Group**: Implement a group of toggle buttons.
- [x] **Date Picker**: Input with popover calendar for single/multiple/range.

### Navigation
- [x] **Menubar**: Implement a horizontal application menu.
- [x] **Navigation Menu**: Implement a complex navigation menu with dropdowns.
- [ ] **Steps**: Currently implemented as `Steps.ts`, but could be enhanced to match `design-system-a.md` if any discrepancy is found.

### Data Display
- [x] **Aspect Ratio**: Implement a component to maintain a fixed aspect ratio for content.
- [x] **Calendar**: Implement a date picker component.
- [x] **Carousel**: Implement a component for cycling through a series of content.
- [x] **Chart**: Implement a component for displaying charts.
- [x] **Data Table**: Implement a component for displaying and managing tabular data.
- [x] **Kbd**: Implement a component for displaying keyboard shortcuts.
- [x] **Typography**: Implement a component for standardized text styles.

### Feedback
- [x] **Drawer**: Implement a slide-out panel component.
- [x] **Hover Card**: Implement a popover that appears on hover.
- [x] **Popover**: Implement a popover component.
- [x] **Sheet**: Implement a side/bottom sheet overlay.
- [x] **Skeleton**: Implement a placeholder for loading content.
- [ ] **Sonner**: Integrate the `sonner` library for toasts, or build a similar toast system. `ToastStack` already exists as a toast system.
- [x] **Spinner**: Enhanced version created as `Spinner.ts` with multiple animation variants (border, dots, bars).

### Utility & Layout
- [x] **Collapsible**: Implement a component for showing and hiding content.
- [x] **Command**: Implement a command palette component.
- [x] **Context Menu**: Implement a right-click menu.
- [x] **Item**: Implement a generic list/menu item component.
- [x] **Resizable**: Implement a resizable panel component.
- [x] **Scroll Area**: Implement a scrollable container with custom scrollbars.
- [x] **Separator**: Implement a horizontal or vertical separator line.

## II. Existing Component Enhancements

- [ ] **Dropdown**: Deprecated in favor of `Select`; confirm no remaining gaps vs. Dropdown Menu patterns.
- [ ] **Modal**: Currently implemented as `Modal.ts`. This is likely a synonym for `Dialog`. Consider renaming to `Dialog` for consistency with `design-system-a.md` and review its functionality.
- [ ] **Switch**: `Toggle.ts` is implemented. Review if it covers all the functionality of `Switch` as per `design-system-a.md`.
- [ ] **ToastStack**: Currently implemented as `ToastStack.ts`. Review its functionality against `Toast` and `Sonner` from `design-system-a.md`.

## III. Implemented (Not Specified in Core Components)

These components are already implemented but are not explicitly listed in the "Core Components" section of `design-system-a.md`. No action is required, but they should be documented as part of the design system.

- `CodeBlock.ts`
- `Tag.ts` (Potentially a variant of `Badge`)
- `Callout.ts` (Potentially a variant of `Alert`)
- `CardLayout.ts`
- `Cluster.ts`
- `Grid.ts`
- `PageSection.ts`
- `SidebarShell.ts`
- `Spacer.ts`
- `Split.ts`
- `Stack.ts`
- `StickyFooter.ts`
- `Toolbar.ts`

## IV. Architecture and Patterns

- The project's architecture using **Web Components** and a **`BaseComponent`** is solid and should be continued.
- The use of **design tokens** is well-aligned with the design system and should be expanded as new components are added.
- The existing **layout components** are a valuable addition and should be documented and maintained.

## V. UI Blocks & Templates (from `design-system-a.md`)

These section-level blocks are not implemented as dedicated components yet. Track progress here.

- [x] Hero Section Block
- [x] Header / Navbar Block
- [x] Footer Block
- [x] Features Section Block
- [x] Stats Section Block
- [x] Testimonials Section
- [x] Pricing Section Block
- [x] FAQ Section Block
- [x] Gallery / Media Section
- [x] Logo Cloud Block
- [x] Team Section Block
- [x] Contact Section Block
- [x] Blog Preview Section
- [x] Auth – Login Block
- [x] Auth – Register Block
- [x] Auth – Forgot Password
- [x] Dashboard Overview Block
- [x] Sidebar Layout Block
- [x] Activity / Timeline Block
- [x] Kanban / List Blocks
- [x] Product Grid Block
- [x] Product Detail Block
- [x] Cart Panel Block
- [x] Checkout Layout Block
- [x] Error / 404 Page Block

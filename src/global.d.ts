import { h } from './catalog/jsx-factory.ts';
import type {
  AccordionProps,
  AspectRatioProps,
  AvatarGroupProps,
  AvatarProps,
  BadgeProps,
  CalendarProps,
  CardProps,
  CarouselProps,
  ChartProps,
  CodeBlockProps,
  DataTableProps,
  EmptyStateProps,
  KbdProps,
  TableProps,
  TagProps,
  TypographyProps,
} from './components/data-display';
import type {
  ButtonGroupProps,
  ButtonProps,
  CheckboxProps,
  ComboboxProps,
  DatePickerProps,
  FormProps,
  InputGroupProps,
  InputOtpProps,
  InputProps,
  LabelProps,
  NativeSelectProps,
  NumberStepperProps,
  RadioGroupProps,
  SelectProps,
  SliderProps,
  TextareaProps,
  ToggleGroupProps,
  ToggleProps,
} from './components/forms';
import type {
  AlertProps,
  CalloutProps,
  HoverCardProps,
  ModalProps,
  PopoverProps,
  ProgressProps,
  SheetProps,
  SkeletonProps,
  SpinnerProps,
  ToastStackProps,
  TooltipProps,
} from './components/feedback';
import type {
  CardLayoutProps,
  ClusterProps,
  CollapsibleProps,
  CommandProps,
  ContextMenuProps,
  GridProps,
  ItemProps,
  PageSectionProps,
  ResizableProps,
  ScrollAreaProps,
  SeparatorProps,
  SidebarShellProps,
  SpacerProps,
  SplitProps,
  StackProps,
  StickyFooterProps,
} from './components/layout';
import type {
  BreadcrumbsProps,
  MenubarProps,
  NavigationMenuProps,
  PaginationProps,
  StepsProps,
  TabsProps,
  ToolbarProps,
} from './components/navigation';

declare global {
  /**
   * Component Event Map - TypeScript definitions for all custom events emitted by design system components
   * Provides autocomplete and type safety when using addEventListener
   *
   * @example
   * ```typescript
   * const input = document.querySelector('dev-input');
   * input?.addEventListener('dev-input:change', (e) => {
   *   console.log(e.detail.value); // ✅ TypeScript knows detail shape
   *   console.log(e.detail.name);  // ✅ Autocomplete works!
   * });
   * ```
   */
  interface ComponentEventMap {
    // Form components
    'dev-checkbox:change': CustomEvent<{ checked: boolean }>;
    'dev-input:input': CustomEvent<{ value: string }>;
    'dev-input:change': CustomEvent<{ value: string; name: string }>;
    'dev-number-stepper:change': CustomEvent<{ value: number }>;
    'dev-radio-group:change': CustomEvent<{ value: string }>;
    'dev-slider:change': CustomEvent<{ value: number }>;
    'dev-toggle:change': CustomEvent<{ checked: boolean }>;
    'dev-toggle-group:change': CustomEvent<{ value: string | string[] }>;
    'dev-select:change': CustomEvent<{ value: string | string[] }>;
    'dev-combobox:change': CustomEvent<{ value: string; label: string }>;
    'dev-date-picker:change': CustomEvent<{ mode: string; selected: string | string[] }>;
    'dev-input-otp:change': CustomEvent<{ value: string }>;
    'dev-input-otp:complete': CustomEvent<{ value: string }>;
    'dev-textarea:input': CustomEvent<{ value: string; name: string }>;
    'dev-textarea:change': CustomEvent<{ value: string; name: string }>;
    'dev-textarea:focus': CustomEvent<{ value: string; name: string }>;
    'dev-textarea:blur': CustomEvent<{ value: string; name: string }>;
    'dev-native-select:change': CustomEvent<{ value: string }>;
    'dev-native-select:focus': CustomEvent<{ value: string }>;
    'dev-native-select:blur': CustomEvent<{ value: string }>;
    'dev-form:submit': CustomEvent<{ data: Record<string, unknown>; formData: FormData }>;
    'dev-form:reset': CustomEvent<Record<string, never>>;

    // Navigation components
    'dev-pagination:change': CustomEvent<{ page: number; previousPage: number }>;
    'dev-tabs:change': CustomEvent<{ selectedIndex: number; previousIndex: number }>;
    'dev-menubar:item-select': CustomEvent<{ item: HTMLElement }>;
    'dev-navigation-menu:navigate': CustomEvent<{ item: HTMLElement }>;

    // Feedback components
    'dev-alert:close': CustomEvent<{ reason: string }>;
    'dev-modal:close': CustomEvent<{ reason: 'escape' | 'overlay' | 'button' }>;
    'dev-drawer:close': CustomEvent<{ reason: 'escape' | 'overlay' | 'button' }>;
    'dev-sheet:close': CustomEvent<{ reason: 'escape' | 'overlay' | 'button' }>;
    'dev-alert-dialog:close': CustomEvent<{ reason: 'escape' | 'overlay' | 'button' }>;

    // Data display components
    'dev-accordion:toggle': CustomEvent<{ index: number; open: boolean }>;
    'dev-tag:dismiss': CustomEvent<Record<string, never>>;
    'dev-tag:toggle': CustomEvent<{ selected: boolean }>;
    'dev-carousel:change': CustomEvent<{ currentIndex: number; previousIndex: number }>;
    'dev-calendar:select': CustomEvent<{ mode: string; selected: string | string[] }>;

    // Layout components
    'dev-sidebar:toggle': CustomEvent<{ collapsed: boolean }>;
    'dev-resizable:resize': CustomEvent<{ width: number; height: number }>;
    'dev-resizable:resize-end': CustomEvent<{ width: number; height: number }>;
    'dev-item:click': CustomEvent<{ value: string; disabled: boolean }>;
    'dev-collapsible:change': CustomEvent<{ open: boolean }>;
    'dev-command:select': CustomEvent<{ item: HTMLElement }>;
    'dev-context-menu:item-select': CustomEvent<{ item: HTMLElement }>;
  }

  /**
   * Extend HTMLElementEventMap to make component events bubble up to document/window
   * This enables event delegation and global event listeners
   */
  interface HTMLElementEventMap extends ComponentEventMap {}

  namespace JSX {
    interface IntrinsicElements {
      // HTML
      div: h.IntrinsicElements['div'];
      p: h.IntrinsicElements['p'];
      h2: h.IntrinsicElements['h2'];
      h3: h.IntrinsicElements['h3'];
      script: h.IntrinsicElements['script'];
      span: h.IntrinsicElements['span'];
      strong: h.IntrinsicElements['strong'];
      option: h.IntrinsicElements['option'];
      input: h.IntrinsicElements['input'];
      a: h.IntrinsicElements['a'];

      // Custom Elements
      'dev-sheet': SheetProps;
      'dev-button': ButtonProps;
      'dev-alert': AlertProps;
      'dev-callout': CalloutProps;
      'dev-modal': ModalProps;
      'dev-progress': ProgressProps;
      'dev-skeleton': SkeletonProps;
      'dev-spinner': SpinnerProps;
      'dev-toast-stack': ToastStackProps;
      'dev-tooltip': TooltipProps;
      'dev-popover': PopoverProps;
      'dev-hover-card': HoverCardProps;
      'dev-stack': StackProps;
      'dev-input': InputProps;
      'dev-accordion': AccordionProps;
      'dev-aspect-ratio': AspectRatioProps;
      'dev-avatar': AvatarProps;
      'dev-avatar-group': AvatarGroupProps;
      'dev-badge': BadgeProps;
      'dev-calendar': CalendarProps;
      'dev-card': CardProps;
      'dev-carousel': CarouselProps;
      'dev-chart': ChartProps;
      'dev-code-block': CodeBlockProps;
      'dev-data-table': DataTableProps;
      'dev-empty-state': EmptyStateProps;
      'dev-kbd': KbdProps;
      'dev-table': TableProps;
      'dev-tag': TagProps;
      'dev-typography': TypographyProps;
      'dev-button-group': ButtonGroupProps;
      'dev-checkbox': CheckboxProps;
      'dev-combobox': ComboboxProps;
      'dev-date-picker': DatePickerProps;
      'dev-form': FormProps;
      'dev-input-group': InputGroupProps;
      'dev-input-otp': InputOtpProps;
      'dev-label': LabelProps;
      'dev-native-select': NativeSelectProps;
      'dev-number-stepper': NumberStepperProps;
      'dev-radio-group': RadioGroupProps;
      'dev-select': SelectProps;
      'dev-slider': SliderProps;
      'dev-textarea': TextareaProps;
      'dev-toggle': ToggleProps;
      'dev-toggle-group': ToggleGroupProps;
      'dev-card-layout': CardLayoutProps;
      'dev-cluster': ClusterProps;
      'dev-collapsible': CollapsibleProps;
      'dev-command': CommandProps;
      'dev-context-menu': ContextMenuProps;
      'dev-grid': GridProps;
      'dev-item': ItemProps;
      'dev-page-section': PageSectionProps;
      'dev-resizable': ResizableProps;
      'dev-scroll-area': ScrollAreaProps;
      'dev-separator': SeparatorProps;
      'dev-sidebar-shell': SidebarShellProps;
      'dev-spacer': SpacerProps;
      'dev-split': SplitProps;
      'dev-sticky-footer': StickyFooterProps;
      'dev-sidebar': SidebarShellProps;
      'dev-breadcrumbs': BreadcrumbsProps;
      'dev-menubar': MenubarProps;
      'dev-navigation-menu': NavigationMenuProps;
      'dev-pagination': PaginationProps;
      'dev-steps': StepsProps;
      'dev-tabs': TabsProps;
      'dev-toolbar': ToolbarProps;
    }
  }
}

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

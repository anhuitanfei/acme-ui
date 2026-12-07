import type {
  BadgeSize,
  BadgeVariant,
  ButtonSize,
  ButtonVariant,
  CardPadding,
  CardVariant,
  CheckboxSize,
  DialogSize,
  InputKind,
  InputSize,
  NavItem,
  NavLayout,
  RadioItem,
  RadioOrientation,
  RadioSize,
  SelectOption,
  SelectSize,
  TabItem,
  TableColumn,
  TableRow,
  TabsActivation,
  SwitchSize,
  TabsVariant,
  ToastVariant,
  TooltipPlacement,
} from '@ui-kit/core';
import type { DefineComponent } from 'vue';
import { createVueComponent } from './create-component.js';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

export const Button: DefineComponent<ButtonProps> = createVueComponent<ButtonProps>({
  tagName: 'ui-button',
  props: {
    variant: 'string',
    size: 'string',
    loading: 'boolean',
    disabled: 'boolean',
    type: 'string',
    fullWidth: 'boolean',
  },
});

export interface InputProps {
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  value?: string;
  type?: InputKind;
  name?: string;
  size?: InputSize;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  clearable?: boolean;
  autocomplete?: string;
  inputmode?: string;
  maxlength?: number;
  ariaLabel?: string;
}

export const Input: DefineComponent<InputProps> = createVueComponent<InputProps>({
  tagName: 'ui-input',
  props: {
    label: 'string',
    hint: 'string',
    error: 'string',
    placeholder: 'string',
    value: 'string',
    type: 'string',
    name: 'string',
    size: 'string',
    disabled: 'boolean',
    readonly: 'boolean',
    required: 'boolean',
    clearable: 'boolean',
    autocomplete: 'string',
    inputmode: 'string',
    maxlength: 'number',
    ariaLabel: 'string',
  },
  events: { 'ui-input': 'ui-input', 'ui-change': 'ui-change', 'ui-clear': 'ui-clear' },
});

export interface SelectProps {
  options?: SelectOption[];
  value?: string;
  placeholder?: string;
  label?: string;
  hint?: string;
  error?: string;
  size?: SelectSize;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  ariaLabel?: string;
  open?: boolean;
}

export const Select: DefineComponent<SelectProps> = createVueComponent<SelectProps>({
  tagName: 'ui-select',
  props: {
    options: 'array',
    value: 'string',
    placeholder: 'string',
    label: 'string',
    hint: 'string',
    error: 'string',
    size: 'string',
    disabled: 'boolean',
    required: 'boolean',
    name: 'string',
    ariaLabel: 'string',
    open: 'boolean',
  },
  events: { 'ui-change': 'ui-change' },
});

export interface DialogProps {
  open?: boolean;
  heading?: string;
  ariaLabel?: string;
  size?: DialogSize;
  dismissible?: boolean;
  hideClose?: boolean;
}

export const Dialog: DefineComponent<DialogProps> = createVueComponent<DialogProps>({
  tagName: 'ui-dialog',
  props: {
    open: 'boolean',
    heading: 'string',
    ariaLabel: 'string',
    size: 'string',
    dismissible: 'boolean',
    hideClose: 'boolean',
  },
  events: { 'ui-open': 'ui-open', 'ui-close': 'ui-close' },
});

export interface TableProps {
  columns?: TableColumn[];
  rows?: TableRow[];
  caption?: string;
  striped?: boolean;
  dense?: boolean;
  emptyText?: string;
  rowKey?: string | ((row: TableRow, index: number) => string | number);
}

export const Table: DefineComponent<TableProps> = createVueComponent<TableProps>({
  tagName: 'ui-table',
  props: {
    columns: 'array',
    rows: 'array',
    caption: 'string',
    striped: 'boolean',
    dense: 'boolean',
    emptyText: 'string',
    rowKey: 'function',
  },
});

export interface TabsProps {
  items?: TabItem[];
  value?: string;
  variant?: TabsVariant;
  activation?: TabsActivation;
  ariaLabel?: string;
}

export const Tabs: DefineComponent<TabsProps> = createVueComponent<TabsProps>({
  tagName: 'ui-tabs',
  props: {
    items: 'array',
    value: 'string',
    variant: 'string',
    activation: 'string',
    ariaLabel: 'string',
  },
  events: { 'ui-change': 'ui-change' },
});

export interface ToastProps {
  variant?: ToastVariant;
  heading?: string;
  message?: string;
  duration?: number;
  closable?: boolean;
  open?: boolean;
}

export const Toast: DefineComponent<ToastProps> = createVueComponent<ToastProps>({
  tagName: 'ui-toast',
  props: {
    variant: 'string',
    heading: 'string',
    message: 'string',
    duration: 'number',
    closable: 'boolean',
    open: 'boolean',
  },
  events: { 'ui-close': 'ui-close' },
});

export interface TooltipProps {
  content?: string;
  placement?: TooltipPlacement;
  delay?: number;
  disabled?: boolean;
  maxWidth?: string;
}

export const Tooltip: DefineComponent<TooltipProps> = createVueComponent<TooltipProps>({
  tagName: 'ui-tooltip',
  props: {
    content: 'string',
    placement: 'string',
    delay: 'number',
    disabled: 'boolean',
    maxWidth: 'string',
  },
  events: { 'ui-show': 'ui-show', 'ui-hide': 'ui-hide' },
});

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

export const Badge: DefineComponent<BadgeProps> = createVueComponent<BadgeProps>({
  tagName: 'ui-badge',
  props: { variant: 'string', size: 'string', dot: 'boolean' },
});

export interface CardProps {
  variant?: CardVariant;
  padding?: CardPadding;
}

export const Card: DefineComponent<CardProps> = createVueComponent<CardProps>({
  tagName: 'ui-card',
  props: { variant: 'string', padding: 'string' },
});

export interface PaginationProps {
  page?: number;
  pageSize?: number;
  total?: number;
  siblingCount?: number;
  disabled?: boolean;
  ariaLabel?: string;
}

export const Pagination: DefineComponent<PaginationProps> = createVueComponent<PaginationProps>({
  tagName: 'ui-pagination',
  props: {
    page: 'number',
    pageSize: 'number',
    total: 'number',
    siblingCount: 'number',
    disabled: 'boolean',
    ariaLabel: 'string',
  },
  events: { 'ui-change': 'ui-change' },
});

export interface NavProps {
  items?: NavItem[];
  value?: string;
  brand?: string;
  layout?: NavLayout;
  sticky?: boolean;
  ariaLabel?: string;
  mobileOpen?: boolean;
}

export const Nav: DefineComponent<NavProps> = createVueComponent<NavProps>({
  tagName: 'ui-nav',
  props: {
    items: 'array',
    value: 'string',
    brand: 'string',
    layout: 'string',
    sticky: 'boolean',
    ariaLabel: 'string',
    mobileOpen: 'boolean',
  },
  events: { 'ui-navigate': 'ui-navigate' },
});

export interface ConfigProviderProps {
  locale?: string;
}

export const ConfigProvider: DefineComponent<ConfigProviderProps> = createVueComponent<ConfigProviderProps>({
  tagName: 'ui-config-provider',
  props: { locale: 'string' },
});

export interface SwitchProps {
  checked?: boolean;
  disabled?: boolean;
  size?: SwitchSize;
  label?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
}

export const Switch: DefineComponent<SwitchProps> = createVueComponent<SwitchProps>({
  tagName: 'ui-switch',
  props: {
    checked: 'boolean',
    disabled: 'boolean',
    size: 'string',
    label: 'string',
    name: 'string',
    value: 'string',
    ariaLabel: 'string',
  },
  events: { 'ui-change': 'ui-change' },
});

export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  required?: boolean;
  size?: CheckboxSize;
  label?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
}

export const Checkbox: DefineComponent<CheckboxProps> = createVueComponent<CheckboxProps>({
  tagName: 'ui-checkbox',
  props: {
    checked: 'boolean',
    indeterminate: 'boolean',
    disabled: 'boolean',
    required: 'boolean',
    size: 'string',
    label: 'string',
    name: 'string',
    value: 'string',
    ariaLabel: 'string',
  },
  events: { 'ui-change': 'ui-change' },
});

export interface RadioGroupProps {
  items?: RadioItem[];
  value?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  size?: RadioSize;
  orientation?: RadioOrientation;
  ariaLabel?: string;
}

export const RadioGroup: DefineComponent<RadioGroupProps> = createVueComponent<RadioGroupProps>({
  tagName: 'ui-radio-group',
  props: {
    items: 'array',
    value: 'string',
    name: 'string',
    disabled: 'boolean',
    required: 'boolean',
    size: 'string',
    orientation: 'string',
    ariaLabel: 'string',
  },
  events: { 'ui-change': 'ui-change' },
});

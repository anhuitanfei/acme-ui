import type {
  BadgeSize,
  BadgeVariant,
  ButtonSize,
  ButtonVariant,
  CardPadding,
  CardVariant,
  CheckboxChangeDetail,
  CheckboxSize,
  DialogSize,
  InputKind,
  InputSize,
  NavItem,
  NavLayout,
  NavNavigateDetail,
  PaginationChangeDetail,
  RadioChangeDetail,
  RadioItem,
  RadioOrientation,
  RadioSize,
  SelectChangeDetail,
  SelectOption,
  SelectSize,
  TabItem,
  TableColumn,
  TableRow,
  TabsActivation,
  SwitchChangeDetail,
  SwitchSize,
  TabsVariant,
  ToastVariant,
  TooltipPlacement,
} from '@ui-kit/core';
import { createUiComponent, type BaseProps } from './create-component.js';

export type UiEventHandler<T = void> = (event: CustomEvent<T>) => void;

export interface ConfigProviderProps extends BaseProps {
  locale?: string;
}

export const ConfigProvider = createUiComponent<ConfigProviderProps>({
  tagName: 'ui-config-provider',
  properties: ['locale'],
});

export interface ButtonProps extends BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

export const Button = createUiComponent<ButtonProps>({
  tagName: 'ui-button',
  properties: ['variant', 'size', 'loading', 'disabled', 'type', 'fullWidth'],
});

export interface InputProps extends BaseProps {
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
  onUiInput?: UiEventHandler<{ value: string }>;
  onUiChange?: UiEventHandler<{ value: string }>;
  onUiClear?: UiEventHandler<{ value: string }>;
}

export const Input = createUiComponent<InputProps>({
  tagName: 'ui-input',
  properties: [
    'label',
    'hint',
    'error',
    'placeholder',
    'value',
    'type',
    'name',
    'size',
    'disabled',
    'readonly',
    'required',
    'clearable',
    'autocomplete',
    'inputmode',
    'maxlength',
    'ariaLabel',
  ],
  events: {
    'ui-input': 'onUiInput',
    'ui-change': 'onUiChange',
    'ui-clear': 'onUiClear',
  },
});

export interface SelectProps extends BaseProps {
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
  onUiChange?: UiEventHandler<SelectChangeDetail>;
}

export const Select = createUiComponent<SelectProps>({
  tagName: 'ui-select',
  properties: [
    'options',
    'value',
    'placeholder',
    'label',
    'hint',
    'error',
    'size',
    'disabled',
    'required',
    'name',
    'ariaLabel',
    'open',
  ],
  events: { 'ui-change': 'onUiChange' },
});

export interface DialogProps extends BaseProps {
  open?: boolean;
  heading?: string;
  ariaLabel?: string;
  size?: DialogSize;
  dismissible?: boolean;
  hideClose?: boolean;
  onUiOpen?: UiEventHandler;
  onUiClose?: UiEventHandler;
}

export const Dialog = createUiComponent<DialogProps>({
  tagName: 'ui-dialog',
  properties: ['open', 'heading', 'ariaLabel', 'size', 'dismissible', 'hideClose'],
  events: { 'ui-open': 'onUiOpen', 'ui-close': 'onUiClose' },
});

export interface TableProps extends BaseProps {
  columns?: TableColumn[];
  rows?: TableRow[];
  caption?: string;
  striped?: boolean;
  dense?: boolean;
  emptyText?: string;
  rowKey?: string | ((row: TableRow, index: number) => string | number);
}

export const Table = createUiComponent<TableProps>({
  tagName: 'ui-table',
  properties: ['columns', 'rows', 'caption', 'striped', 'dense', 'emptyText', 'rowKey'],
});

export interface TabsProps extends BaseProps {
  items?: TabItem[];
  value?: string;
  variant?: TabsVariant;
  activation?: TabsActivation;
  ariaLabel?: string;
  onUiChange?: UiEventHandler<{ value: string }>;
}

export const Tabs = createUiComponent<TabsProps>({
  tagName: 'ui-tabs',
  properties: ['items', 'value', 'variant', 'activation', 'ariaLabel'],
  events: { 'ui-change': 'onUiChange' },
});

export interface ToastProps extends BaseProps {
  variant?: ToastVariant;
  heading?: string;
  message?: string;
  duration?: number;
  closable?: boolean;
  open?: boolean;
  onUiClose?: UiEventHandler;
}

export const Toast = createUiComponent<ToastProps>({
  tagName: 'ui-toast',
  properties: ['variant', 'heading', 'message', 'duration', 'closable', 'open'],
  events: { 'ui-close': 'onUiClose' },
});

export interface TooltipProps extends BaseProps {
  content?: string;
  placement?: TooltipPlacement;
  delay?: number;
  disabled?: boolean;
  maxWidth?: string;
  onUiShow?: UiEventHandler;
  onUiHide?: UiEventHandler;
}

export const Tooltip = createUiComponent<TooltipProps>({
  tagName: 'ui-tooltip',
  properties: ['content', 'placement', 'delay', 'disabled', 'maxWidth'],
  events: { 'ui-show': 'onUiShow', 'ui-hide': 'onUiHide' },
});

export interface BadgeProps extends BaseProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

export const Badge = createUiComponent<BadgeProps>({
  tagName: 'ui-badge',
  properties: ['variant', 'size', 'dot'],
});

export interface CardProps extends BaseProps {
  variant?: CardVariant;
  padding?: CardPadding;
}

export const Card = createUiComponent<CardProps>({
  tagName: 'ui-card',
  properties: ['variant', 'padding'],
});

export interface PaginationProps extends BaseProps {
  page?: number;
  pageSize?: number;
  total?: number;
  siblingCount?: number;
  disabled?: boolean;
  ariaLabel?: string;
  onUiChange?: UiEventHandler<PaginationChangeDetail>;
}

export const Pagination = createUiComponent<PaginationProps>({
  tagName: 'ui-pagination',
  properties: ['page', 'pageSize', 'total', 'siblingCount', 'disabled', 'ariaLabel'],
  events: { 'ui-change': 'onUiChange' },
});

export interface SwitchProps extends BaseProps {
  checked?: boolean;
  disabled?: boolean;
  size?: SwitchSize;
  label?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
  onUiChange?: UiEventHandler<SwitchChangeDetail>;
}

export const Switch = createUiComponent<SwitchProps>({
  tagName: 'ui-switch',
  properties: ['checked', 'disabled', 'size', 'label', 'name', 'value', 'ariaLabel'],
  events: { 'ui-change': 'onUiChange' },
});

export interface CheckboxProps extends BaseProps {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  required?: boolean;
  size?: CheckboxSize;
  label?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
  onUiChange?: UiEventHandler<CheckboxChangeDetail>;
}

export const Checkbox = createUiComponent<CheckboxProps>({
  tagName: 'ui-checkbox',
  properties: [
    'checked',
    'indeterminate',
    'disabled',
    'required',
    'size',
    'label',
    'name',
    'value',
    'ariaLabel',
  ],
  events: { 'ui-change': 'onUiChange' },
});

export interface RadioGroupProps extends BaseProps {
  items?: RadioItem[];
  value?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  size?: RadioSize;
  orientation?: RadioOrientation;
  ariaLabel?: string;
  onUiChange?: UiEventHandler<RadioChangeDetail>;
}

export const RadioGroup = createUiComponent<RadioGroupProps>({
  tagName: 'ui-radio-group',
  properties: [
    'items',
    'value',
    'name',
    'disabled',
    'required',
    'size',
    'orientation',
    'ariaLabel',
  ],
  events: { 'ui-change': 'onUiChange' },
});

export interface NavProps extends BaseProps {
  items?: NavItem[];
  value?: string;
  brand?: string;
  layout?: NavLayout;
  sticky?: boolean;
  ariaLabel?: string;
  mobileOpen?: boolean;
  onUiNavigate?: UiEventHandler<NavNavigateDetail>;
}

export const Nav = createUiComponent<NavProps>({
  tagName: 'ui-nav',
  properties: ['items', 'value', 'brand', 'layout', 'sticky', 'ariaLabel', 'mobileOpen'],
  events: { 'ui-navigate': 'onUiNavigate' },
});

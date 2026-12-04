import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Input',
  component: 'ui-input',
  tags: ['autodocs'],
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    hint: 'We only use this for account notifications.',
    value: '',
    disabled: false,
    required: false,
    clearable: true,
    size: 'md',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    onUiInput: { action: 'ui-input' },
  },
  render: (args) => html`
    <div style="max-width: 26rem">
      <ui-input
        .label=${args.label}
        .placeholder=${args.placeholder}
        .hint=${args.hint}
        .error=${args.error ?? ''}
        .value=${args.value}
        size=${args.size}
        ?disabled=${args.disabled}
        ?required=${args.required}
        ?clearable=${args.clearable}
        @ui-input=${action('ui-input')}
        @ui-change=${action('ui-change')}
      ></ui-input>
    </div>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const WithPrefixAndSuffix: Story = {
  render: () => html`
    <div style="max-width: 26rem">
      <ui-input label="Search" placeholder="Search components…" clearable>
        <svg slot="prefix" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="9" cy="9" r="5.5" />
          <path d="M13.5 13.5L17 17" />
        </svg>
        <span slot="suffix">⌘K</span>
      </ui-input>
    </div>
  `,
};

export const WithError: Story = {
  args: {
    label: 'Work email',
    value: 'not-an-email',
    error: 'Enter a valid email address.',
    hint: undefined,
  },
};

export const Disabled: Story = {
  args: { label: 'Read only field', value: 'Locked value', disabled: true },
};

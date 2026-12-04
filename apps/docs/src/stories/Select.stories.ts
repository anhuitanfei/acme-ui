import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const options = [
  { label: 'Engineering', value: 'engineering' },
  { label: 'Design', value: 'design' },
  { label: 'Product', value: 'product' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Sales (unavailable)', value: 'sales', disabled: true },
];

const meta: Meta = {
  title: 'Components/Select',
  component: 'ui-select',
  tags: ['autodocs'],
  args: {
    label: 'Team',
    placeholder: 'Choose a team',
    options,
    value: 'design',
    hint: 'On narrow containers the list opens as a bottom sheet.',
    disabled: false,
  },
  render: (args) => html`
    <div style="max-width: 26rem; min-height: 18rem">
      <ui-select
        .options=${args.options}
        .value=${args.value}
        .label=${args.label}
        .placeholder=${args.placeholder}
        .hint=${args.hint}
        .error=${args.error ?? ''}
        ?disabled=${args.disabled}
        @ui-change=${action('ui-change')}
      ></ui-select>
    </div>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const MobileBottomSheet: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => html`
    <div style="max-width: 22rem; border: 1px dashed var(--ui-color-border-strong); border-radius: 12px; padding: 12px">
      <p class="ui-demo-muted" style="margin: 0 0 8px">
        At phone viewport widths (≤640px) the popup becomes a bottom sheet with a backdrop.
      </p>
      <ui-select label="Team" placeholder="Choose a team" .options=${options}></ui-select>
    </div>
  `,
};

export const WithError: Story = {
  args: {
    value: '',
    error: 'Select a team to continue.',
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};

import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Checkbox',
  component: 'ui-checkbox',
  tags: ['autodocs'],
  args: {
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'md',
    label: 'Remember this device',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: (args) => html`
    <ui-checkbox
      ?checked=${args.checked}
      ?indeterminate=${args.indeterminate}
      ?disabled=${args.disabled}
      size=${args.size}
      label=${args.label || ''}
      @ui-change=${action('ui-change')}
    ></ui-checkbox>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const Checked: Story = { args: { checked: true, label: 'Send me product updates' } };

export const Indeterminate: Story = { args: { indeterminate: true, label: 'Some items selected' } };

export const States: Story = {
  render: () => html`
    <div class="ui-demo-stack" style="align-items: flex-start; flex-direction: column">
      <ui-checkbox label="Unchecked"></ui-checkbox>
      <ui-checkbox label="Checked (drawn check)" checked></ui-checkbox>
      <ui-checkbox label="Indeterminate" indeterminate></ui-checkbox>
      <ui-checkbox label="Disabled" disabled></ui-checkbox>
      <ui-checkbox label="Disabled checked" disabled checked></ui-checkbox>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div class="ui-demo-stack">
      <ui-checkbox size="sm" label="Small" checked></ui-checkbox>
      <ui-checkbox size="md" label="Medium" checked></ui-checkbox>
    </div>
  `,
};

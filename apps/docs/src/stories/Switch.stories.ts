import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Switch',
  component: 'ui-switch',
  tags: ['autodocs'],
  args: {
    checked: false,
    disabled: false,
    size: 'md',
    label: 'Email notifications',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: (args) => html`
    <ui-switch
      ?checked=${args.checked}
      ?disabled=${args.disabled}
      size=${args.size}
      label=${args.label || ''}
      @ui-change=${action('ui-change')}
    ></ui-switch>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const On: Story = { args: { checked: true, label: 'Marketing emails' } };

export const Sizes: Story = {
  render: () => html`
    <div class="ui-demo-stack" style="align-items: flex-start; flex-direction: column">
      <ui-switch size="sm" label="Small" checked></ui-switch>
      <ui-switch size="md" label="Medium" checked></ui-switch>
      <ui-switch size="md" label="Drag the thumb or press Space"></ui-switch>
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div class="ui-demo-stack">
      <ui-switch label="Off"></ui-switch>
      <ui-switch label="On" checked></ui-switch>
      <ui-switch label="Disabled" disabled></ui-switch>
      <ui-switch label="Disabled on" disabled checked></ui-switch>
    </div>
  `,
};

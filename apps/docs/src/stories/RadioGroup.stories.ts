import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const items = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale' },
];

const meta: Meta = {
  title: 'Components/RadioGroup',
  component: 'ui-radio-group',
  tags: ['autodocs'],
  args: {
    value: 'growth',
    disabled: false,
    size: 'md',
    orientation: 'vertical',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
  },
  render: (args) => html`
    <ui-radio-group
      .items=${items}
      value=${args.value}
      ?disabled=${args.disabled}
      size=${args.size}
      orientation=${args.orientation}
      aria-label="Plan"
      @ui-change=${action('ui-change')}
    ></ui-radio-group>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const Horizontal: Story = {
  args: { orientation: 'horizontal', value: 'scale' },
};

export const States: Story = {
  render: () => html`
    <div class="ui-demo-grid">
      <ui-radio-group
        .items=${items}
        value="starter"
        orientation="horizontal"
        aria-label="Enabled"
      ></ui-radio-group>
      <ui-radio-group
        .items=${items}
        value="growth"
        orientation="horizontal"
        disabled
        aria-label="Disabled"
      ></ui-radio-group>
    </div>
  `,
};

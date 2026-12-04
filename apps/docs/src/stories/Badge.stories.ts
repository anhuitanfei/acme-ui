import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Badge',
  component: 'ui-badge',
  tags: ['autodocs'],
  args: { label: 'Active', variant: 'success', size: 'sm', dot: true },
  argTypes: {
    variant: { control: 'select', options: ['neutral', 'primary', 'success', 'warning', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: (args) => html`
    <ui-badge variant=${args.variant} size=${args.size} ?dot=${args.dot}>${args.label}</ui-badge>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const Variants: Story = {
  render: () => html`
    <div class="ui-demo-stack">
      <ui-badge variant="neutral">Draft</ui-badge>
      <ui-badge variant="primary">Beta</ui-badge>
      <ui-badge variant="success" dot>Active</ui-badge>
      <ui-badge variant="warning" dot>Degraded</ui-badge>
      <ui-badge variant="danger" dot>Failed</ui-badge>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div class="ui-demo-stack">
      <ui-badge size="sm">Small</ui-badge>
      <ui-badge size="md">Medium</ui-badge>
    </div>
  `,
};

import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Card',
  component: 'ui-card',
  tags: ['autodocs'],
  args: { variant: 'outlined', padding: 'md' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['outlined', 'elevated', 'flat'] },
    padding: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg'] },
  },
  render: (args) => html`
    <ui-card variant=${args.variant} padding=${args.padding} style="max-width: 28rem">
      <span slot="header">Deployment</span>
      <span slot="header-actions"><ui-badge variant="success" dot>Live</ui-badge></span>
      <p style="margin: 0">Build #248 was deployed 4 minutes ago by Ada.</p>
      <p style="margin: 8px 0 0; color: var(--ui-color-text-muted)">
        The card header stacks its actions when the card container is narrower than 420px.
      </p>
      <div slot="footer">
        <ui-button size="sm" variant="secondary">View logs</ui-button>
      </div>
    </ui-card>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const Elevated: Story = {
  args: { variant: 'elevated' },
};

export const Narrow: Story = {
  render: () => html`
    <ui-card variant="outlined" style="inline-size: 320px">
      <span slot="header">Narrow card</span>
      <span slot="header-actions"><ui-badge variant="warning">Action</ui-badge></span>
      <p style="margin: 0">Header actions wrap below the title at this container width.</p>
    </ui-card>
  `,
};

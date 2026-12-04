import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const items = [
  { id: 'overview', label: 'Overview' },
  { id: 'activity', label: 'Activity', badge: 12 },
  { id: 'settings', label: 'Settings' },
  { id: 'billing', label: 'Billing', disabled: true },
];

const meta: Meta = {
  title: 'Components/Tabs',
  component: 'ui-tabs',
  tags: ['autodocs'],
  args: { items, value: 'overview', variant: 'line', activation: 'auto' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['line', 'pills'] },
    activation: { control: 'inline-radio', options: ['auto', 'manual'] },
  },
  render: (args) => html`
    <ui-tabs
      .items=${args.items}
      .value=${args.value}
      variant=${args.variant}
      activation=${args.activation}
      @ui-change=${action('ui-change')}
    >
      <p slot="panel-overview">
        Overview panel. Use the arrow keys to move between tabs; Home/End jump to the edges.
      </p>
      <p slot="panel-activity">Activity panel with a badge count.</p>
      <p slot="panel-settings">Settings panel.</p>
      <p slot="panel-billing">Billing panel (tab disabled in this example).</p>
    </ui-tabs>
  `,
};

export default meta;
type Story = StoryObj;

export const Line: Story = {};

export const Pills: Story = {
  args: { variant: 'pills', value: 'activity' },
};

export const ScrollableMobile: Story = {
  render: () => html`
    <div style="inline-size: 340px; border: 1px dashed var(--ui-color-border-strong); border-radius: 12px; padding: 12px">
      <p class="ui-demo-muted" style="margin: 0 0 12px">Narrow container → tab list scrolls horizontally.</p>
      <ui-tabs
        .items=${[
          ...items,
          { id: 'history', label: 'History' },
          { id: 'integrations', label: 'Integrations' },
          { id: 'members', label: 'Members' },
        ]}
        value="activity"
      >
        <p slot="panel-overview">Overview</p>
        <p slot="panel-activity">Activity</p>
        <p slot="panel-settings">Settings</p>
        <p slot="panel-history">History</p>
        <p slot="panel-integrations">Integrations</p>
        <p slot="panel-members">Members</p>
      </ui-tabs>
    </div>
  `,
};

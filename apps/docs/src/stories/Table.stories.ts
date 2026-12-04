import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@ui-kit/core';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
  { key: 'lastActive', label: 'Last active' },
];

const rows = [
  { name: 'Ada Lovelace', role: 'Engineering', status: 'Active', lastActive: '2 min ago' },
  { name: 'Grace Hopper', role: 'Engineering', status: 'Active', lastActive: '1 hour ago' },
  { name: 'Alan Turing', role: 'Research', status: 'Invited', lastActive: 'Yesterday' },
  { name: 'Katherine Johnson', role: 'Data', status: 'Away', lastActive: '3 days ago' },
];

const meta: Meta = {
  title: 'Components/Table',
  component: 'ui-table',
  tags: ['autodocs'],
  args: { columns, rows, caption: 'Workspace members', striped: false, dense: false },
  render: (args) => html`
    <ui-table
      .columns=${args.columns}
      .rows=${args.rows}
      .caption=${args.caption}
      .emptyText=${args.emptyText ?? 'No data'}
      ?striped=${args.striped}
      ?dense=${args.dense}
    ></ui-table>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const StripedDense: Story = {
  args: { striped: true, dense: true },
};

export const MobileCards: Story = {
  render: () => html`
    <div style="inline-size: 360px; border: 1px dashed var(--ui-color-border-strong); border-radius: 12px; padding: 12px">
      <p class="ui-demo-muted" style="margin: 0 0 12px">Container width 360px → table becomes cards.</p>
      <ui-table .columns=${columns} .rows=${rows} caption="Workspace members"></ui-table>
    </div>
  `,
};

export const ContainerQuerySideBySide: Story = {
  render: () => html`
    <div style="display: grid; gap: 20px">
      <div style="inline-size: 100%; border: 1px dashed var(--ui-color-border-strong); border-radius: 12px; padding: 12px">
        <p class="ui-demo-muted" style="margin: 0 0 12px">Wide container → table layout</p>
        <ui-table .columns=${columns} .rows=${rows}></ui-table>
      </div>
      <div style="inline-size: 360px; border: 1px dashed var(--ui-color-border-strong); border-radius: 12px; padding: 12px">
        <p class="ui-demo-muted" style="margin: 0 0 12px">Narrow container → card layout</p>
        <ui-table .columns=${columns} .rows=${rows}></ui-table>
      </div>
    </div>
  `,
};

export const Empty: Story = {
  args: { rows: [], emptyText: 'No members yet' },
};

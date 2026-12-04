import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const items = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'components', label: 'Components' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'releases', label: 'Releases', badge: 3 },
  { id: 'settings', label: 'Settings', disabled: true },
];

const meta: Meta = {
  title: 'Components/Nav',
  component: 'ui-nav',
  tags: ['autodocs'],
  args: { items, value: 'dashboard', brand: 'Acme UI', layout: 'top', sticky: false },
  argTypes: {
    layout: { control: 'inline-radio', options: ['top', 'side'] },
  },
  render: (args) => html`
    <div style="min-height: 320px">
      <ui-nav
        .items=${args.items}
        .value=${args.value}
        .brand=${args.brand}
        layout=${args.layout}
        ?sticky=${args.sticky}
        @ui-navigate=${action('ui-navigate')}
      ></ui-nav>
    </div>
  `,
};

export default meta;
type Story = StoryObj;

export const Topbar: Story = {};

export const MobileDrawer: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => html`
    <div style="min-height: 320px">
      <p class="ui-demo-muted" style="margin: 0 0 8px">
        Nav switches on a viewport media query (&lt;768px): open the story in the mobile viewport, then
        click the hamburger to reveal the drawer.
      </p>
      <ui-nav .items=${items} value="dashboard" brand="Acme UI" layout="top"></ui-nav>
    </div>
  `,
};

export const Sidebar: Story = {
  render: () => html`
    <div style="display: flex; min-height: 380px; border: 1px solid var(--ui-color-border); border-radius: 12px; overflow: hidden">
      <div style="inline-size: 240px; flex: none">
        <ui-nav .items=${items} value="components" brand="Acme UI" layout="side"></ui-nav>
      </div>
      <div style="padding: 24px">
        <h3 style="margin: 0 0 8px; font-size: var(--ui-text-lg)">Content area</h3>
        <p class="ui-demo-muted" style="margin: 0">
          At container width ≥768px the nav renders as a vertical sidebar; below it becomes a drawer.
        </p>
      </div>
    </div>
  `,
};

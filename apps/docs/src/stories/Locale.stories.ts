import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { getLocale, setLocale } from '@ui-kit/core';
import '@ui-kit/core';

const planOptions = [
  { value: 'starter', label: 'Starter / 入门' },
  { value: 'growth', label: 'Growth / 成长' },
  { value: 'scale', label: 'Scale / 规模' },
];

const sample = () => html`
  <div style="display: grid; gap: 16px">
    <ui-input label="Email" value="ada@example.com" clearable></ui-input>
    <ui-select .options=${planOptions} label="Plan"></ui-select>
    <ui-pagination page="2" pageSize="10" total="48"></ui-pagination>
    <ui-table
      .columns=${[{ key: 'name', label: 'Name' }]}
      .rows=${[]}
    ></ui-table>
    <ui-switch label="Notifications"></ui-switch>
  </div>
`;

const meta: Meta = {
  title: 'Foundations/Locale',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'All user-visible strings come from built-in zh-CN / en-US catalogs. ' +
          'Use the Locale toolbar to switch every story, wrap content in ' +
          '`<ui-config-provider locale="…">` for scoped locales, or call `setLocale()` at runtime. ' +
          'Missing entries fall back to zh-CN and log a dev-only warning.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Compare: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px">
      <section style="padding: 20px; background: var(--ui-color-surface); border: 1px solid var(--ui-color-border-subtle); border-radius: var(--ui-radius-lg)">
        <h3 style="margin: 0 0 12px">中文 · zh-CN</h3>
        <ui-config-provider locale="zh-CN">${sample()}</ui-config-provider>
      </section>
      <section style="padding: 20px; background: var(--ui-color-surface); border: 1px solid var(--ui-color-border-subtle); border-radius: var(--ui-radius-lg)">
        <h3 style="margin: 0 0 12px">English · en-US</h3>
        <ui-config-provider locale="en-US">${sample()}</ui-config-provider>
      </section>
    </div>
  `,
};

export const RuntimeSwitch: Story = {
  render: () => html`
    <div style="display: grid; gap: 20px; max-inline-size: 420px">
      <div class="ui-demo-stack">
        <ui-button size="sm" variant="secondary" @click=${() => setLocale('zh-CN')}>中文</ui-button>
        <ui-button size="sm" variant="secondary" @click=${() => setLocale('en-US')}>English</ui-button>
        <span class="ui-demo-muted">getLocale(): ${getLocale()}</span>
      </div>
      ${sample()}
    </div>
  `,
};

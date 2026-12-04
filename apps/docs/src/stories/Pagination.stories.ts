import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Pagination',
  component: 'ui-pagination',
  tags: ['autodocs'],
  args: { page: 7, pageSize: 10, total: 240, siblingCount: 1, disabled: false },
  render: (args) => html`
    <ui-pagination
      .page=${args.page}
      .pageSize=${args.pageSize}
      .total=${args.total}
      .siblingCount=${args.siblingCount}
      ?disabled=${args.disabled}
      @ui-change=${action('ui-change')}
    ></ui-pagination>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const FirstPage: Story = {
  args: { page: 1 },
};

export const CompactMobile: Story = {
  render: () => html`
    <div style="inline-size: 320px; border: 1px dashed var(--ui-color-border-strong); border-radius: 12px; padding: 12px">
      <p class="ui-demo-muted" style="margin: 0 0 12px">Narrow container → “Page x of y” with prev/next.</p>
      <ui-pagination .page=${7} .total=${240}></ui-pagination>
    </div>
  `,
};

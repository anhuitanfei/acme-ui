import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Tooltip',
  component: 'ui-tooltip',
  tags: ['autodocs'],
  args: { content: 'Tooltips appear on hover and keyboard focus.', placement: 'top', delay: 100 },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] },
  },
  render: (args) => html`
    <div style="padding: 60px; display: flex; justify-content: center">
      <ui-tooltip
        .content=${args.content}
        placement=${args.placement}
        .delay=${args.delay}
        @ui-show=${action('ui-show')}
        @ui-hide=${action('ui-hide')}
      >
        <ui-button variant="secondary">Hover or focus me</ui-button>
      </ui-tooltip>
    </div>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const Placements: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 72px; padding: 72px 40px">
      ${(['top', 'right', 'bottom', 'left'] as const).map(
        (placement) => html`
          <ui-tooltip content=${`Placement: ${placement}`} placement=${placement} delay="0">
            <ui-button variant="secondary" size="sm">${placement}</ui-button>
          </ui-tooltip>
        `,
      )}
    </div>
  `,
};

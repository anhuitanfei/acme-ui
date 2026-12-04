import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import { showToast, type ToastVariant } from '@ui-kit/core';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Toast',
  component: 'ui-toast',
  tags: ['autodocs'],
  args: {
    variant: 'info',
    heading: 'Heads up',
    message: 'Your changes are saved automatically.',
    duration: 0,
    closable: true,
    open: true,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger'] },
  },
  render: (args) => html`
    <div style="max-width: 24rem">
      <ui-toast
        variant=${args.variant}
        .heading=${args.heading}
        .message=${args.message}
        .duration=${args.duration}
        ?closable=${args.closable}
        ?open=${args.open}
        @ui-close=${action('ui-close')}
      ></ui-toast>
    </div>
  `,
};

export default meta;
type Story = StoryObj;

export const Info: Story = {};

export const Variants: Story = {
  render: () => html`
    <div style="display: grid; gap: 12px; max-width: 24rem">
      <ui-toast duration="0" variant="info" heading="Sync running" message="Fetching the latest changes."></ui-toast>
      <ui-toast duration="0" variant="success" heading="Deployed" message="Production is on build #248."></ui-toast>
      <ui-toast duration="0" variant="warning" heading="Quota at 80%" message="Consider upgrading your plan."></ui-toast>
      <ui-toast duration="0" variant="danger" heading="Upload failed" message="The file exceeds 25 MB."></ui-toast>
    </div>
  `,
};

export const Programmatic: Story = {
  render: () => html`
    <div class="ui-demo-stack">
      ${(['info', 'success', 'warning', 'danger'] as ToastVariant[]).map(
        (variant) => html`
          <ui-button
            variant=${variant === 'danger' ? 'danger' : 'secondary'}
            @click=${() =>
              showToast({
                variant,
                heading: `${variant[0].toUpperCase()}${variant.slice(1)} toast`,
                message: 'Created through showToast() and auto-dismisses in 4 seconds.',
                duration: 4000,
              })}
          >
            Show ${variant}
          </ui-button>
        `,
      )}
    </div>
    <p class="ui-demo-muted" style="margin-block-start: 12px">
      Toasts mount into a shared fixed <code>&lt;ui-toaster&gt;</code> at the end of the document.
    </p>
  `,
};

import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Dialog',
  component: 'ui-dialog',
  tags: ['autodocs'],
  args: {
    open: true,
    heading: 'Invite teammate',
    size: 'md',
    dismissible: true,
  },
  render: (args) => html`
    <ui-dialog
      .open=${args.open}
      .heading=${args.heading}
      .size=${args.size}
      ?dismissible=${args.dismissible}
      @ui-open=${action('ui-open')}
      @ui-close=${action('ui-close')}
    >
      <p style="margin: 0 0 12px">
        Invite a teammate to your workspace. They will receive an email with a join link.
      </p>
      <ui-input label="Email address" placeholder="teammate@example.com"></ui-input>
      <div slot="footer">
        <ui-button variant="secondary">Cancel</ui-button>
        <ui-button variant="primary">Send invite</ui-button>
      </div>
    </ui-dialog>
  `,
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const Large: Story = {
  args: { size: 'lg', heading: 'Project settings' },
};

export const NotDismissible: Story = {
  args: { dismissible: false, heading: 'Review required' },
  render: (args) => html`
    <ui-dialog
      .open=${args.open}
      .heading=${args.heading}
      .size=${args.size}
      ?dismissible=${args.dismissible}
    >
      <p style="margin: 0">Escape and backdrop clicks are disabled until you choose an option.</p>
      <div slot="footer">
        <ui-button variant="primary">Acknowledge</ui-button>
      </div>
    </ui-dialog>
  `,
};

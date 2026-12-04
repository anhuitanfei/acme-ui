import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { action } from '@storybook/addon-actions';
import '@ui-kit/core';

const meta: Meta = {
  title: 'Components/Button',
  component: 'ui-button',
  tags: ['autodocs'],
  args: {
    label: 'Save changes',
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    fullWidth: false,
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  render: (args) => html`
    <ui-button
      variant=${args.variant}
      size=${args.size}
      ?loading=${args.loading}
      ?disabled=${args.disabled}
      ?full-width=${args.fullWidth}
      @click=${action('click')}
    >
      ${args.label}
    </ui-button>
  `,
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {};

export const Variants: Story = {
  render: () => html`
    <div class="ui-demo-stack">
      <ui-button variant="primary">Primary</ui-button>
      <ui-button variant="secondary">Secondary</ui-button>
      <ui-button variant="ghost">Ghost</ui-button>
      <ui-button variant="danger">Delete</ui-button>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div class="ui-demo-stack">
      <ui-button size="sm">Small</ui-button>
      <ui-button size="md">Medium</ui-button>
      <ui-button size="lg">Large</ui-button>
    </div>
  `,
};

export const WithIcon: Story = {
  render: () => html`
    <div class="ui-demo-stack">
      <ui-button variant="primary">
        <svg slot="icon-start" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 10.5l4 4 8-9" />
        </svg>
        Confirm
      </ui-button>
      <ui-button variant="secondary">
        Download
        <svg slot="icon-end" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 3v10m0 0l4-4m-4 4L6 9M4 16h12" />
        </svg>
      </ui-button>
    </div>
  `,
};

export const Loading: Story = {
  args: { loading: true, label: 'Saving…' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const FullWidth: Story = {
  args: { fullWidth: true, label: 'Full width on narrow screens' },
};

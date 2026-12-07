import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../examples/vue-demo';

const meta: Meta = {
  title: 'Framework adapters/Vue',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A real Vue 3 SFC mounted with createApp, consuming @ui-kit/vue-v2 wrappers (legacy ui-* API). ' +
          'Props become element properties, ui-* events are re-emitted as Vue events, and named slots are forwarded.',
      },
    },
  },
  render: () => html`<vue-demo></vue-demo>`,
};

export default meta;
type Story = StoryObj;

export const Usage: Story = {};

import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../examples/react-demo';

const meta: Meta = {
  title: 'Framework adapters/React',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A real React 19 tree mounted via react-dom, consuming @ui-kit/react-v2 wrappers (legacy ui-* API). ' +
          'Props are assigned to custom element properties, and ui-* DOM events are exposed as onUi* props.',
      },
    },
  },
  render: () => html`<react-demo></react-demo>`,
};

export default meta;
type Story = StoryObj;

export const Usage: Story = {};

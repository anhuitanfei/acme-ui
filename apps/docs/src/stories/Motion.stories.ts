import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@ui-kit/core';

const replay = (event: Event) => {
  const root = (event.currentTarget as HTMLElement).closest('.motion-demo');
  if (!root) return;
  const bounce = root.querySelector<HTMLElement>('.bounce-host');
  const toggle = root.querySelector<HTMLElement & { checked: boolean }>('ui-switch');
  const check = root.querySelector<HTMLElement & { checked: boolean }>('ui-checkbox');
  const button = root.querySelector<HTMLElement & { click: () => void }>('ui-button');
  if (bounce) {
    bounce.classList.remove('play');
    void bounce.offsetWidth;
    bounce.classList.add('play');
  }
  if (toggle) toggle.checked = false;
  if (check) check.checked = false;
  window.setTimeout(() => {
    if (toggle) toggle.checked = true;
    if (check) check.checked = true;
    button?.click();
  }, 140);
};

const durations = [
  ['--ui-duration-fast', '120ms', '120ms'],
  ['--ui-duration-base', '200ms', '200ms'],
  ['--ui-duration-slow', '320ms', '320ms'],
  ['--ui-duration-slower', '480ms', '480ms'],
] as const;

const meta: Meta = {
  title: 'Foundations/Motion',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Motion tokens: fast 120 / base 200 / slow 320 / slower 480, with standard, emphasized and spring ' +
          'easings. Every component transition reads these tokens. With `prefers-reduced-motion: reduce` ' +
          'movement collapses to an instant state change (no bounce).',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const MicroInteractions: Story = {
  render: () => html`
    <style>
      .motion-demo .bounce-host {
        display: inline-block;
        border-radius: var(--ui-radius-md);
      }
      .motion-demo .bounce-host.play {
        animation: demo-button-bounce var(--ui-duration-slow) var(--ui-ease-spring);
      }
      @keyframes demo-button-bounce {
        0% { transform: scale(1); }
        35% { transform: scale(0.94); }
        70% { transform: scale(1.015); }
        100% { transform: scale(1); }
      }
      .motion-demo .surface {
        display: grid;
        gap: 20px;
        padding: 24px;
        background: var(--ui-color-surface);
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        box-shadow: var(--ui-shadow-2);
      }
      .motion-demo .row {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
      }
      .motion-demo .hint {
        color: var(--ui-color-text-muted);
        font-size: var(--ui-text-sm);
      }
      .motion-demo .pulse {
        display: block;
        block-size: 8px;
        border-radius: 9999px;
        background: var(--ui-color-primary);
        animation: demo-pulse var(--ui-duration-base) var(--ui-ease-standard) infinite alternate;
      }
      @media (prefers-reduced-motion: reduce) {
        .motion-demo .bounce-host.play,
        .motion-demo .pulse {
          animation: none;
        }
      }
    </style>
    <div class="motion-demo" style="display: grid; gap: 24px; max-inline-size: 760px">
      <section class="surface">
        <div class="row">
          <span class="bounce-host"><ui-button>Press / ripple</ui-button></span>
          <ui-switch label="Spring thumb" checked></ui-switch>
          <ui-checkbox label="Draw check" checked></ui-checkbox>
          <ui-button variant="secondary" @click=${replay}>Replay</ui-button>
        </div>
        <p class="hint">
          Replay bounces the button, flips the switch thumb with the spring curve, redraws the
          checkbox stroke and fires a center ripple through a keyboard-style click.
        </p>
      </section>

      <section class="surface">
        <h3 style="margin: 0">Durations</h3>
        <div class="row">
          ${durations.map(
            ([token, , label]) => html`
              <div style="display: grid; gap: 6px; inline-size: 120px">
                <span class="pulse" style="animation-duration: var(${token})"></span>
                <code style="font-size: var(--ui-text-xs); color: var(--ui-color-text-subtle)">${label}</code>
              </div>
            `,
          )}
        </div>
        <p class="hint">
          Easing tokens: <code>--ui-ease-standard</code>, <code>--ui-ease-emphasized</code>,
          <code>--ui-ease-spring</code> (cubic-bezier(0.34, 1.56, 0.64, 1)).
        </p>
      </section>
    </div>
    <style>
      @keyframes demo-pulse {
        from { transform: scaleX(0.2); transform-origin: left center; }
        to { transform: scaleX(1); transform-origin: left center; }
      }
    </style>
  `,
};

import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@ui-kit/core';

const colorTokens = [
  ['Primary', '--ui-color-primary'],
  ['Success', '--ui-color-success'],
  ['Warning', '--ui-color-warning'],
  ['Danger', '--ui-color-danger'],
  ['Neutral', '--ui-color-neutral'],
  ['Surface', '--ui-color-surface'],
  ['Surface raised', '--ui-color-surface-raised'],
  ['Surface muted', '--ui-color-surface-muted'],
  ['Background', '--ui-color-bg'],
  ['Text', '--ui-color-text'],
  ['Muted text', '--ui-color-text-muted'],
  ['Border', '--ui-color-border'],
  ['Border subtle', '--ui-color-border-subtle'],
] as const;

const intents = ['primary', 'success', 'warning', 'danger', 'neutral'] as const;

const fontSizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const;
const spaces = ['1', '2', '3', '4', '6', '8', '10', '12'] as const;
const radii = ['sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;
const shadows = ['0', '1', '2', '3', '4'] as const;
const durations = ['fast', 'base', 'slow', 'slower'] as const;

const meta: Meta = {
  title: 'Foundations/Tokens',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Tokens are authored in packages/tokens/src/tokens.json and compiled into CSS variables. ' +
          'Switch theme + brand from the toolbar (data-theme / data-brand on <html>).',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Colors: Story = {
  render: () => html`
    <div style="display: grid; gap: 24px">
      <section>
        <h3 style="margin: 0 0 12px">Semantic colors</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px">
          ${colorTokens.map(
            ([label, token]) => html`
              <div style="border: 1px solid var(--ui-color-border); border-radius: 10px; overflow: hidden">
                <div style="block-size: 56px; background: var(${token})"></div>
                <div style="padding: 8px 10px; font-size: var(--ui-text-xs)">
                  <strong>${label}</strong><br /><code>${token}</code>
                </div>
              </div>
            `,
          )}
        </div>
      </section>

      <section>
        <h3 style="margin: 0 0 12px">Intent scales (base / hover / active / disabled / soft)</h3>
        <div style="display: grid; gap: 8px">
          ${intents.map(
            (intent) => html`
              <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap">
                <strong style="inline-size: 80px; font-size: var(--ui-text-xs); text-transform: capitalize">${intent}</strong>
                ${['', '-hover', '-active', '-disabled', '-soft', '-soft-hover'].map(
                  (suffix) => html`
                    <span
                      style="inline-size: 56px; block-size: 32px; border-radius: 6px; border: 1px solid var(--ui-color-border); background: var(--ui-color-${intent}${suffix})"
                      title="--ui-color-${intent}${suffix}"
                    ></span>
                  `,
                )}
              </div>
            `,
          )}
        </div>
      </section>
    </div>
  `,
};

export const TypographyAndSpacing: Story = {
  render: () => html`
    <div style="display: grid; gap: 28px">
      <section>
        <h3 style="margin: 0 0 12px">Type scale</h3>
        ${fontSizes.map(
          (size) => html`
            <div style="display: flex; align-items: baseline; gap: 16px; margin-block-end: 6px">
              <code style="inline-size: 90px; color: var(--ui-color-text-subtle)">text-${size}</code>
              <span style="font-size: var(--ui-text-${size}); line-height: var(--ui-leading-tight); letter-spacing: var(--ui-tracking-tight)">
                Design tokens keep every framework consistent
              </span>
            </div>
          `,
        )}
      </section>

      <section>
        <h3 style="margin: 0 0 12px">Spacing</h3>
        ${spaces.map(
          (space) => html`
            <div style="display: flex; align-items: center; gap: 12px; margin-block-end: 6px">
              <code style="inline-size: 90px; color: var(--ui-color-text-subtle)">space-${space}</code>
              <span style="block-size: 12px; inline-size: var(--ui-space-${space}); background: var(--ui-color-primary)"></span>
            </div>
          `,
        )}
      </section>

      <section>
        <h3 style="margin: 0 0 12px">Radius</h3>
        <div style="display: flex; gap: 12px; flex-wrap: wrap">
          ${radii.map(
            (radius) => html`
              <div style="text-align: center">
                <div
                  style="inline-size: 72px; block-size: 48px; background: var(--ui-color-primary-soft); border: 1px solid var(--ui-color-primary-border); border-radius: var(--ui-radius-${radius})"
                ></div>
                <code style="font-size: 11px">${radius}</code>
              </div>
            `,
          )}
        </div>
      </section>

      <section>
        <h3 style="margin: 0 0 12px">Elevation (0–4)</h3>
        <div style="display: flex; gap: 20px; flex-wrap: wrap">
          ${shadows.map(
            (shadow) => html`
              <div
                style="inline-size: 120px; block-size: 64px; background: var(--ui-color-surface); border-radius: var(--ui-radius-lg); box-shadow: var(--ui-shadow-${shadow}); display: grid; place-items: center"
              >
                <code style="font-size: 11px">elevation ${shadow}</code>
              </div>
            `,
          )}
        </div>
        <p class="ui-demo-muted" style="margin: 12px 0 0">
          Dark mode remaps shadows and lifts surfaces instead of stacking heavier black.
        </p>
      </section>

      <section>
        <h3 style="margin: 0 0 12px">Motion</h3>
        <div style="display: flex; gap: 20px; flex-wrap: wrap">
          ${durations.map(
            (duration) => html`
              <div style="display: grid; gap: 6px; inline-size: 140px">
                <span style="block-size: 8px; border-radius: 9999px; background: var(--ui-color-primary); inline-size: var(--ui-duration-${duration})"></span>
                <code style="font-size: 11px">--ui-duration-${duration}</code>
              </div>
            `,
          )}
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-block-start: 12px">
          ${['standard', 'emphasized', 'spring'].map(
            (ease) => html`
              <code style="padding: 6px 10px; border-radius: 8px; background: var(--ui-color-surface-muted)">
                --ui-ease-${ease}
              </code>
            `,
          )}
        </div>
      </section>
    </div>
  `,
};

export const ThemeSwitch: Story = {
  render: () => html`
    <div style="display: grid; gap: 12px; max-width: 560px">
      <p class="ui-demo-muted" style="margin: 0">
        Uses <code>setTheme()</code> from @ui-kit/core to write <code>data-theme</code> /
        <code>data-brand</code> on the document root.
      </p>
      <div class="ui-demo-stack">
        <ui-button
          @click=${() => {
            const root = document.documentElement;
            root.setAttribute('data-theme', 'light');
            root.setAttribute('data-brand', 'indigo');
          }}
        >
          Light / indigo
        </ui-button>
        <ui-button
          @click=${() => {
            const root = document.documentElement;
            root.setAttribute('data-theme', 'dark');
            root.setAttribute('data-brand', 'indigo');
          }}
        >
          Dark / indigo
        </ui-button>
        <ui-button
          @click=${() => {
            const root = document.documentElement;
            root.setAttribute('data-theme', 'light');
            root.setAttribute('data-brand', 'violet');
          }}
        >
          Light / violet
        </ui-button>
        <ui-button
          @click=${() => {
            const root = document.documentElement;
            root.setAttribute('data-theme', 'light');
            root.setAttribute('data-brand', 'teal');
          }}
        >
          Light / teal
        </ui-button>
      </div>
      <div style="padding: 16px; border: 1px solid var(--ui-color-border-subtle); border-radius: 16px; background: var(--ui-color-surface); box-shadow: var(--ui-shadow-2)">
        <ui-button variant="primary">Primary action</ui-button>
      </div>
    </div>
  `,
};

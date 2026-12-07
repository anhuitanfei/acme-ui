import { LitElement, css, type CSSResultGroup } from 'lit';

export const baseStyles = css`
  :host {
    box-sizing: border-box;
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-body);
    line-height: var(--ui-leading-body);
    letter-spacing: var(--ui-tracking-body);
    color: var(--ui-color-label);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    -webkit-tap-highlight-color: transparent;
    -webkit-text-size-adjust: 100%;
  }

  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }

  :host([hidden]) {
    display: none !important;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  button {
    margin: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  button:disabled {
    cursor: default;
  }

  :focus-visible {
    outline: 2px solid var(--ui-color-primary);
    outline-offset: 2px;
  }

  ::selection {
    background: color-mix(in srgb, var(--ui-color-primary) 22%, transparent);
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-delay: 0ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
    }
  }
`;

export const srOnly = css`
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`;

export const sharedStyles: CSSResultGroup = [baseStyles, srOnly];

export const touchTarget = css`
  button,
  [role='button'] {
    min-height: 44px;
  }
`;

const warned = new Set<string>();

export class MobileElement extends LitElement {
  protected emit<T>(name: string, detail: T): void {
    const legacy = name.startsWith('d-');
    const eventName = legacy ? `m-${name.slice(2)}` : name;
    this.dispatchEvent(new CustomEvent(eventName, { detail, bubbles: true, composed: true }));
    if (!legacy) return;
    if (!warned.has(name)) {
      warned.add(name);
      if (!(globalThis as { __UI_KIT_SILENCE_DEPRECATIONS__?: boolean }).__UI_KIT_SILENCE_DEPRECATIONS__) {
        console.warn(`[ui-kit] ${name} on mobile is deprecated; listen for ${eventName} instead.`);
      }
    }
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }
}

export const chevronDown = (size = 12): string =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;

export const checkMark = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"/></svg>`;

export const cx = (...values: Array<string | false | null | undefined>): string =>
  values.filter(Boolean).join(' ');

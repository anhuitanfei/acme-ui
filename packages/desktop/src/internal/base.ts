import { LitElement, css, type CSSResultGroup } from 'lit';

export const baseStyles = css`
  :host {
    box-sizing: border-box;
    font-family: var(--ui-font-sans);
    font-size: var(--ui-text-body-dense);
    line-height: var(--ui-leading-body-dense);
    color: var(--ui-color-text);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    -webkit-tap-highlight-color: transparent;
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

  /* (0,1,0): 组件内覆盖焦点样式必须在 :focus-visible 上重置，元素选择器特异性不足。 */
  :focus-visible {
    outline: 2px solid var(--ui-color-primary);
    outline-offset: 2px;
    box-shadow: 0 0 0 4px var(--ui-color-focus-ring);
  }

  ::selection {
    background: color-mix(in srgb, var(--ui-color-primary) 22%, transparent);
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-delay: 0ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      transition-delay: 0ms !important;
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

export class DesktopElement extends LitElement {
  protected emit<T>(name: string, detail: T): void {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }
}

export const chevronDown = (size = 12): string =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;

export const checkMark = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"/></svg>`;

export const cx = (...values: Array<string | false | null | undefined>): string =>
  values.filter(Boolean).join(' ');

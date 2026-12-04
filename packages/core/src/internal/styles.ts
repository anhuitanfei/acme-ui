import { css, type CSSResultGroup } from 'lit';

export const baseStyles = css`
  :host {
    box-sizing: border-box;
    font-family: var(--ui-font-sans, system-ui, -apple-system, 'Segoe UI', sans-serif);
    color: var(--ui-color-text, #0f172a);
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

  /*
   * Motion tokens drive every transition. When the user asks for reduced motion we
   * keep the end state but remove perceptible movement: animations collapse to a
   * single near-instant frame and transitions become instant switches.
   */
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

export const visuallyHidden = css`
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

export const focusRing = css`
  .focus-ring:focus-visible {
    outline: 2px solid var(--ui-color-primary, #2563eb);
    outline-offset: 2px;
  }
`;

export const sharedStyles: CSSResultGroup = [baseStyles, visuallyHidden];

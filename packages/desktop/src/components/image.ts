import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-image')
export class DImage extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        max-width: 100%;
      }
      .frame {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--w, 100%);
        height: var(--h, auto);
        min-height: 60px;
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-muted);
        overflow: hidden;
      }
      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: var(--fit, cover);
      }
      .placeholder {
        width: 100%;
        height: 100%;
        min-height: 120px;
        background: var(--ui-color-gradient-hero);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        color: var(--ui-color-text-subtle);
        font-size: 11px;
      }
      .zoom {
        position: absolute;
        right: 8px;
        bottom: 8px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 24px;
        padding: 0 8px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 62%, transparent);
        color: var(--ui-color-bg);
        font-size: 10px;
        opacity: 0.55;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
        backdrop-filter: blur(4px);
      }
      .frame:hover .zoom,
      .zoom:focus-visible {
        opacity: 1;
      }
      .skeleton {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          90deg,
          var(--ui-color-surface-muted),
          color-mix(in srgb, var(--ui-color-text) 6%, var(--ui-color-surface-muted)),
          var(--ui-color-surface-muted)
        );
        background-size: 200% 100%;
        animation: shimmer 1.4s var(--ui-ease-standard) infinite;
      }
      @keyframes shimmer {
        to {
          background-position: -200% 0;
        }
      }
      .overlay {
        position: fixed;
        z-index: var(--ui-z-modal);
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 40px;
        background: color-mix(in srgb, var(--ui-color-bg) 68%, transparent);
        backdrop-filter: blur(14px);
        animation: fade var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
      }
      .overlay img {
        max-width: min(1040px, 92vw);
        max-height: 84vh;
        width: auto;
        height: auto;
        border-radius: var(--ui-radius-card);
        box-shadow: var(--ui-shadow-4);
      }
      .close {
        position: absolute;
        top: 18px;
        right: 18px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-surface);
        color: var(--ui-color-text);
        box-shadow: var(--ui-shadow-2);
      }
      .close:hover {
        background: var(--ui-color-surface-muted);
      }
      @media (prefers-reduced-motion: reduce) {
        .skeleton {
          animation: none;
        }
        .overlay {
          animation: none;
        }
      }
    `,
  ];

  @property() src = '';
  @property() alt = '';
  @property() width = '';
  @property() height = '';
  @property() fit: 'cover' | 'contain' = 'cover';
  @property({ type: Boolean, reflect: true }) preview = true;

  @state() private open = false;
  @state() private loaded = false;

  private onDocumentKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') this.close();
  };

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this.onDocumentKey);
  }

  private openPreview() {
    if (!this.preview || !this.src) return;
    this.open = true;
    document.addEventListener('keydown', this.onDocumentKey);
    requestAnimationFrame(() => this.renderRoot.querySelector<HTMLElement>('.close')?.focus());
  }

  private close() {
    if (!this.open) return;
    this.open = false;
    document.removeEventListener('keydown', this.onDocumentKey);
    this.renderRoot.querySelector<HTMLElement>('.zoom')?.focus();
  }

  override render() {
    return html`
      <div class="frame" part="frame" style=${`--w:${this.width || '100%'};--h:${this.height || 'auto'};--fit:${this.fit}`}>
        ${this.src
          ? html`<img part="image" src=${this.src} alt=${this.alt} @load=${() => (this.loaded = true)} />`
          : html`<div class="placeholder">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="9" cy="10" r="1.6"></circle><path d="m4 18 5-5 4 4 3-3 4 4"></path>
              </svg>
              <span>${this.alt || 'Image'}</span>
            </div>`}
        ${!this.loaded && this.src ? html`<div class="skeleton"></div>` : nothing}
        ${this.preview && this.src
          ? html`<button class="zoom" type="button" aria-label="Preview image" @click=${this.openPreview}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m16.5 16.5 4 4M11 8v6M8 11h6"></path></svg>
              Preview
            </button>`
          : nothing}
      </div>
      ${this.open
        ? html`<div class="overlay" role="dialog" aria-modal="true" aria-label=${this.alt || 'Image preview'} @click=${(event: MouseEvent) => event.target === event.currentTarget && this.close()}>
            <img src=${this.src} alt=${this.alt} />
            <button class="close" type="button" aria-label="Close preview" @click=${this.close}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
            </button>
          </div>`
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-image': DImage;
  }
}

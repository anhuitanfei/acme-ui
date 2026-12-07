import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-avatar')
export class MAvatar extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .avatar {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--avatar-size, 44px);
        height: var(--avatar-size, 44px);
        border-radius: 50%;
        background: color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
        color: color-mix(in srgb, var(--ui-color-primary) 55%, var(--ui-color-text));
        font-size: calc(var(--avatar-size, 44px) * 0.34);
        font-weight: 600;
        flex: none;
        user-select: none;
      }
      img {
        width: 100%;
        height: 100%;
        border-radius: inherit;
        object-fit: cover;
      }
      .status {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        border: 2px solid var(--ui-color-surface);
        background: var(--ui-color-success);
      }
    `,
  ];

  @property() name = '';
  @property() src = '';
  @property({ type: Number }) size = 44;
  @property() status: '' | 'online' = '';

  private initials(): string {
    const parts = this.name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return [...parts[0]].slice(0, 2).join('').toUpperCase();
    return `${[...parts[0]][0]}${[...parts[parts.length - 1]][0]}`.toUpperCase();
  }

  override render() {
    return html`<span
      class="avatar"
      role="img"
      aria-label=${this.name || 'Avatar'}
      style=${`--avatar-size:${this.size}px`}
    >
      ${this.src ? html`<img src=${this.src} alt="" />` : this.initials()}
      ${this.status ? html`<span class="status" aria-hidden="true"></span>` : nothing}
    </span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-avatar': MAvatar;
  }
}

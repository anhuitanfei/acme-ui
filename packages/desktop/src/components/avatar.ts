import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

const tints: Record<string, string> = {
  indigo: 'var(--ui-palette-indigo-500)',
  teal: 'var(--ui-palette-teal-500)',
  violet: 'var(--ui-palette-violet-500)',
  orange: 'var(--ui-palette-orange-500)',
  pink: 'var(--ui-palette-pink-500)',
};

const families = ['indigo', 'teal', 'violet', 'orange', 'pink'];

@customElement('d-avatar')
export class DAvatar extends DesktopElement {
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
        width: var(--avatar-size, 32px);
        height: var(--avatar-size, 32px);
        border-radius: 50%;
        background: var(--avatar-bg, var(--ui-color-surface-muted));
        color: var(--avatar-fg, var(--ui-color-text-muted));
        font-size: calc(var(--avatar-size, 32px) * 0.36);
        font-weight: 600;
        letter-spacing: 0.01em;
        overflow: visible;
        flex: none;
        user-select: none;
      }
      img {
        width: 100%;
        height: 100%;
        border-radius: inherit;
        object-fit: cover;
        display: block;
      }
      :host([shape='square']) .avatar {
        border-radius: 8px;
      }
      .status {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 2px solid var(--ui-color-surface);
        background: var(--ui-color-success);
      }
      .status.away {
        background: var(--ui-color-warning);
      }
      .status.busy {
        background: var(--ui-color-danger);
      }
      .status.offline {
        background: var(--ui-color-text-subtle);
      }
    `,
  ];

  @property() name = '';
  @property() src = '';
  @property({ type: Number }) size = 32;
  @property() status: '' | 'online' | 'away' | 'busy' | 'offline' = '';
  @property({ reflect: true }) shape: 'circle' | 'square' = 'circle';

  private initials(): string {
    const parts = this.name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return [...parts[0]].slice(0, 2).join('').toUpperCase();
    return `${[...parts[0]][0]}${[...parts[parts.length - 1]][0]}`.toUpperCase();
  }

  private tint(): string {
    const sum = [...this.name].reduce((total, char) => total + (char.codePointAt(0) ?? 0), 0);
    const family = families[sum % families.length];
    return tints[family];
  }

  override render() {
    const family = this.tint();
    return html`
      <span
        class="avatar"
        role="img"
        aria-label=${this.name || 'Avatar'}
        style=${`--avatar-size:${this.size}px;--avatar-bg:color-mix(in srgb, ${family} 15%, transparent);--avatar-fg:color-mix(in srgb, ${family} 55%, var(--ui-color-text))`}
      >
        ${this.src ? html`<img src=${this.src} alt="" />` : this.initials()}
        ${this.status ? html`<span class=${`status ${this.status === 'online' ? '' : this.status}`} aria-hidden="true"></span>` : ''}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-avatar': DAvatar;
  }
}

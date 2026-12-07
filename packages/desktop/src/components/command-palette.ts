import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';
import { activeElementDeep, lockScroll, restoreFocus, trapTab, unlockScroll } from '../internal/overlay.js';

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  group?: string;
  shortcut?: string;
  keywords?: string;
}

const plural = (count: number): string => `${count} result${count === 1 ? '' : 's'}`;

@customElement('d-command-palette')
export class DCommandPalette extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: contents;
      }
      :host(:not([open])) .scrim {
        display: none;
      }
      .scrim {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 14vh;
        background: rgb(0 0 0 / 0.18);
        backdrop-filter: blur(30px) saturate(180%);
        -webkit-backdrop-filter: blur(30px) saturate(180%);
        animation: scrim-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes scrim-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        width: 640px;
        max-width: calc(100vw - 48px);
        border-radius: 16px;
        border: 1px solid color-mix(in srgb, var(--ui-color-primary) 18%, var(--ui-color-border-subtle));
        background: linear-gradient(180deg, color-mix(in srgb, var(--ui-color-primary) 5%, var(--ui-color-surface-raised)), var(--ui-color-surface-raised) 96px);
        box-shadow: var(--ui-shadow-4);
        overflow: hidden;
        animation: panel-in var(--ui-duration-base) var(--ui-ease-standard);
      }
      @keyframes panel-in {
        from {
          opacity: 0;
          transform: translateY(-6px) scale(0.98);
        }
      }
      .search {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        height: 52px;
        padding: 0 var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-border-subtle);
      }
      .search svg {
        color: var(--ui-color-text-subtle);
        flex: none;
      }
      input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: none;
        background: transparent;
        font-size: var(--ui-text-body-dense);
      }
      input::placeholder {
        color: var(--ui-color-text-subtle);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      kbd {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 20px;
        min-width: 20px;
        padding: 0 5px;
        border-radius: 5px;
        border: 1px solid var(--ui-color-border);
        background: var(--ui-color-surface-muted);
        font-family: var(--ui-font-sans);
        font-size: 10px;
        color: var(--ui-color-text-subtle);
      }
      .results {
        max-height: 352px;
        overflow-y: auto;
        padding: var(--ui-space-2);
      }
      .group-title {
        padding: 8px 10px 4px;
        font-size: 10px;
        line-height: 1;
        font-weight: 500;
        letter-spacing: var(--ui-tracking-caps);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
      }
      .item {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        width: 100%;
        min-height: 44px;
        padding: 6px 10px;
        border-radius: var(--ui-radius-sm);
        text-align: left;
        color: var(--ui-color-text);
      }
      .item[data-active='true'] {
        background: linear-gradient(
          90deg,
          color-mix(in srgb, var(--ui-color-primary) 14%, transparent),
          color-mix(in srgb, var(--ui-color-accent-pink) 5%, transparent)
        );
      }
      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        flex: none;
        border-radius: 7px;
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text-muted);
      }
      .item[data-active='true'] .icon {
        background: var(--ui-color-gradient-brand);
        color: var(--ui-color-primary-on);
      }
      .body {
        min-width: 0;
        flex: 1;
      }
      .label {
        display: block;
        font-size: 13px;
        font-weight: 500;
        line-height: 18px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      mark {
        border-radius: 3px;
        background: var(--ui-color-accent-lemon-soft);
        color: var(--ui-color-accent-lemon);
        padding: 0 1px;
      }
      .description {
        display: block;
        font-size: 12px;
        line-height: 16px;
        color: var(--ui-color-text-subtle);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .empty {
        padding: 32px 8px;
        text-align: center;
        font-size: 13px;
        color: var(--ui-color-text-subtle);
      }
      .footer {
        display: flex;
        align-items: center;
        gap: var(--ui-space-4);
        height: 38px;
        padding: 0 var(--ui-space-4);
        border-top: 1px solid var(--ui-color-border-subtle);
        font-size: 11px;
        color: var(--ui-color-text-subtle);
      }
      .footer span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .footer .count {
        margin-left: auto;
      }
      .glyph {
        color: var(--ui-color-text-muted);
      }
      @media (max-width: 640px) {
        .scrim {
          padding-top: 0;
          align-items: stretch;
        }
        .panel {
          width: 100%;
          max-width: none;
          height: 100%;
          border-radius: 0;
          border: 0;
          display: flex;
          flex-direction: column;
        }
        .results {
          flex: 1;
          max-height: none;
        }
        .search {
          height: 58px;
        }
      }
    `,
  ];

  @property({ attribute: false }) items: CommandItem[] = [];
  @property({ attribute: 'empty-text' }) emptyText = 'No matching commands';
  @property({ attribute: 'recent-label' }) recentLabel = 'Recent';
  @property({ type: Boolean, reflect: true }) open = false;
  @property() placeholder = 'Search components, commands, and settings';

  @state() private query = '';
  @state() private active = 0;
  @state() private recents: string[] = [];
  private returnFocus: HTMLElement | null = null;
  private scrollLocked = false;

  override connectedCallback(): void {
    super.connectedCallback();
    try {
      const stored = JSON.parse(localStorage.getItem('acme-ui:recent-commands') ?? '[]');
      if (Array.isArray(stored)) this.recents = stored.filter((id): id is string => typeof id === 'string').slice(0, 5);
    } catch {
      this.recents = [];
    }
  }

  private filtered(): CommandItem[] {
    const term = this.query.trim().toLowerCase();
    if (!term) return this.items;
    return this.items.filter((item) =>
      [item.label, item.description, item.keywords, item.group]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term)),
    );
  }

  private results(): CommandItem[] {
    const base = this.filtered();
    if (this.query.trim()) return base;
    const recent = this.recents
      .map((id) => base.find((item) => item.id === id))
      .filter((item): item is CommandItem => Boolean(item));
    const rest = base.filter((item) => !this.recents.includes(item.id));
    return [...recent, ...rest];
  }

  private highlight(text: string | undefined) {
    if (!text) return '';
    const term = this.query.trim();
    if (!term) return text;
    const index = text.toLowerCase().indexOf(term.toLowerCase());
    if (index < 0) return text;
    return html`${text.slice(0, index)}<mark>${text.slice(index, index + term.length)}</mark>${text.slice(index + term.length)}`;
  }

  private remember(id: string): void {
    const next = [id, ...this.recents.filter((item) => item !== id)].slice(0, 5);
    this.recents = next;
    try {
      localStorage.setItem('acme-ui:recent-commands', JSON.stringify(next));
    } catch {
      /* storage is optional */
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this.onDocumentKey);
    if (this.scrollLocked) {
      unlockScroll();
      this.scrollLocked = false;
    }
  }

  private onDocumentKey = (event: KeyboardEvent) => {
    if (!this.open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }
    trapTab(event, this);
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.active = 0;
        this.returnFocus = activeElementDeep();
        lockScroll();
        this.scrollLocked = true;
        document.addEventListener('keydown', this.onDocumentKey);
        requestAnimationFrame(() => {
          this.renderRoot.querySelector<HTMLInputElement>('input')?.focus();
        });
      } else {
        document.removeEventListener('keydown', this.onDocumentKey);
        if (this.scrollLocked) {
          unlockScroll();
          this.scrollLocked = false;
        }
        restoreFocus(this.returnFocus);
        this.returnFocus = null;
        this.query = '';
      }
    }
  }

  private close = () => {
    this.open = false;
    this.emit('d-close', {});
  };

  private choose(item: CommandItem | undefined) {
    if (!item) return;
    this.remember(item.id);
    this.emit('d-command', { id: item.id, item });
    this.close();
  }

  private onKey(event: KeyboardEvent) {
    const results = this.results();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.active = results.length ? (this.active + 1) % results.length : 0;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.active = results.length ? (this.active - 1 + results.length) % results.length : 0;
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.choose(results[this.active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.active = 0;
    } else if (event.key === 'End') {
      event.preventDefault();
      this.active = Math.max(0, results.length - 1);
    }
  }

  override render() {
    const results = this.results();
    const recentCount = this.query.trim() ? 0 : results.filter((item) => this.recents.includes(item.id)).length;
    let lastName: string | undefined;
    return html`
      <div class="scrim" part="scrim" @pointerdown=${(event: PointerEvent) => {
        if (event.target === event.currentTarget) this.close();
      }}>
        <div class="panel" role="dialog" aria-modal="true" aria-label="Command palette" part="panel">
          <div class="search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5"></circle>
              <path d="m16 16 4 4"></path>
            </svg>
            <input
              type="text"
              .value=${this.query}
              placeholder=${this.placeholder}
              aria-label="Command search"
              role="combobox"
              aria-expanded="true"
              aria-controls="command-results"
              @input=${(event: Event) => {
                this.query = (event.target as HTMLInputElement).value;
                this.active = 0;
              }}
              @keydown=${this.onKey}
            />
            <kbd>esc</kbd>
          </div>
          <div class="results" id="command-results" role="listbox">
            ${results.length === 0
              ? html`<div class="empty">${this.emptyText}</div>`
              : results.map((item, index) => {
                  const groupTitle = index < recentCount ? this.recentLabel : item.group;
                  const showGroup = groupTitle && groupTitle !== lastName;
                  lastName = groupTitle;
                  return html`${showGroup ? html`<div class="group-title">${groupTitle}</div>` : nothing}
                    <button
                      class="item"
                      type="button"
                      role="option"
                      aria-selected=${this.active === index ? 'true' : 'false'}
                      data-active=${this.active === index ? 'true' : 'false'}
                      @pointerenter=${() => (this.active = index)}
                      @click=${() => this.choose(item)}
                    >
                      <span class="icon" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                          <path d="m9 18-6-6 6-6"></path>
                          <path d="m15 6 6 6-6 6"></path>
                        </svg>
                      </span>
                      <span class="body">
                        <span class="label">${this.highlight(item.label)}</span>
                        ${item.description ? html`<span class="description">${this.highlight(item.description)}</span>` : nothing}
                      </span>
                      ${item.shortcut ? html`<kbd>${item.shortcut}</kbd>` : nothing}
                    </button>`;
                })}
          </div>
          <div class="footer">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>↵</kbd> open</span>
            <span><kbd>esc</kbd> close</span>
            <span class="count">${plural(results.length)}</span>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-command-palette': DCommandPalette;
  }
}

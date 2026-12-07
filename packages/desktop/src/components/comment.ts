import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface CommentItem {
  id: string;
  author: string;
  time?: string;
  avatar?: string;
  content: string;
  likes?: number;
  replies?: CommentItem[];
}

@customElement('d-comment')
export class DComment extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .thread + .thread {
        margin-top: var(--ui-space-4);
      }
      .comment {
        display: grid;
        grid-template-columns: 32px minmax(0, 1fr);
        gap: var(--ui-space-3);
      }
      .avatar {
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-primary) 12%, var(--ui-color-surface));
        color: var(--ui-color-primary);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.02em;
        overflow: hidden;
      }
      .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .body {
        min-width: 0;
      }
      .head {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: var(--ui-space-2);
        font-size: 12px;
      }
      .head strong {
        color: var(--ui-color-text);
        font-weight: 600;
      }
      .head time {
        color: var(--ui-color-text-subtle);
        font-size: 11px;
      }
      .content {
        margin: 3px 0 0;
        font-size: 13px;
        line-height: var(--ui-leading-body-dense);
        color: var(--ui-color-text);
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        margin-top: 6px;
      }
      .actions button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 24px;
        padding: 0 6px;
        margin-left: -6px;
        border-radius: 6px;
        font-size: 11px;
        color: var(--ui-color-text-subtle);
        transition: color var(--ui-duration-fast) var(--ui-ease-standard),
          background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .actions button:hover {
        color: var(--ui-color-text);
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .actions button:active {
        transform: scale(0.96);
      }
      .actions svg {
        width: 13px;
        height: 13px;
      }
      .actions .liked {
        color: var(--ui-color-primary);
      }
      .replies {
        margin-top: var(--ui-space-3);
        padding-left: var(--ui-space-4);
        border-left: 2px solid var(--ui-color-separator);
      }
      .replies .comment + .comment {
        margin-top: var(--ui-space-3);
      }
    `,
  ];

  @property({ attribute: false }) comments: CommentItem[] = [];
  @property({ attribute: 'reply-label' }) replyLabel = 'Reply';
  @property({ attribute: 'like-label' }) likeLabel = 'Like';

  private initials(name: string): string {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('');
  }

  private renderComment(item: CommentItem, nested = false): unknown {
    const avatar = item.avatar ?? '';
    const isImage = /^(https?:|data:|\/)/.test(avatar);
    return html`
      <article class="comment" aria-label=${item.author}>
        <span class="avatar" aria-hidden="true">
          ${isImage ? html`<img src=${avatar} alt="" />` : this.initials(item.author)}
        </span>
        <div class="body">
          <header class="head">
            <strong>${item.author}</strong>
            ${item.time ? html`<time>${item.time}</time>` : nothing}
          </header>
          <p class="content">${item.content}</p>
          <div class="actions">
            <button
              type="button"
              aria-label=${`${this.replyLabel} ${item.author}`}
              @click=${() => this.emit('d-reply', { id: item.id, author: item.author })}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 17 4 12l5-5"/><path d="M4 12h9a7 7 0 0 1 7 7v1"/></svg>
              ${this.replyLabel}
            </button>
            <button
              type="button"
              class=${item.likes ? 'liked' : ''}
              aria-label=${`${this.likeLabel} ${item.author}${item.likes ? ` ${item.likes}` : ''}`}
              @click=${() => this.emit('d-like', { id: item.id, likes: item.likes ?? 0 })}
            >
              <svg viewBox="0 0 24 24" fill=${item.likes ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1Z"/></svg>
              ${item.likes ? item.likes : this.likeLabel}
            </button>
          </div>
          ${!nested && item.replies?.length
            ? html`
                <div class="replies">
                  ${item.replies.map((reply) => html`${this.renderComment(reply, true)}`)}
                </div>
              `
            : nothing}
        </div>
      </article>
    `;
  }

  override render() {
    return html`
      ${this.comments.map((item) => html`<div class="thread">${this.renderComment(item)}</div>`)}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-comment': DComment;
  }
}

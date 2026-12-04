import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface UploadFile {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: 'uploading' | 'done' | 'error';
  error?: string;
  preview?: string;
  type?: string;
}

const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

@customElement('d-upload')
export class DUpload extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .zone {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        min-height: 140px;
        padding: var(--ui-space-5);
        border: 1px dashed var(--ui-color-border-strong);
        border-radius: var(--ui-radius-lg);
        background: color-mix(in srgb, var(--ui-color-text) 1.5%, var(--ui-color-surface));
        color: var(--ui-color-text-muted);
        text-align: center;
        transition:
          border-color var(--ui-duration-hover) var(--ui-ease-standard),
          background-color var(--ui-duration-hover) var(--ui-ease-standard),
          transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .zone:hover:not(:disabled),
      .zone.dragging {
        border-color: var(--ui-color-primary-border);
        background: color-mix(in srgb, var(--ui-color-primary) 4%, var(--ui-color-surface));
      }
      .zone.dragging {
        transform: scale(0.995);
      }
      .zone:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
      }
      .title {
        font-size: 13px;
        line-height: 18px;
        font-weight: 500;
        color: var(--ui-color-text);
      }
      .title em {
        font-style: normal;
        color: var(--ui-color-primary);
      }
      .hint {
        font-size: 11px;
        line-height: 16px;
        color: var(--ui-color-text-subtle);
      }
      .files {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: var(--ui-space-3);
      }
      .file {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface);
        animation: file-in var(--ui-duration-popover) var(--ui-ease-standard);
      }
      @keyframes file-in {
        from {
          opacity: 0;
          transform: translateY(-3px);
        }
      }
      .file-icon {
        display: inline-flex;
        flex: none;
        color: var(--ui-color-text-subtle);
      }
      .file.done .file-icon {
        color: var(--ui-color-success);
      }
      .file.error .file-icon {
        color: var(--ui-color-danger);
      }
      .file-body {
        flex: 1;
        min-width: 0;
      }
      .file-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      .name {
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .size {
        flex: none;
        font-size: 10px;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .error-text {
        font-size: 11px;
        line-height: 16px;
        color: var(--ui-color-danger);
        margin-top: 1px;
      }
      .track {
        height: 3px;
        margin-top: 5px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 8%, transparent);
        overflow: hidden;
      }
      .track span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: var(--ui-color-primary);
        transition: width var(--ui-duration-fast) linear;
      }
      .file.done .track {
        display: none;
      }
      .remove {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 6px;
        color: var(--ui-color-text-subtle);
      }
      .remove:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
      input {
        display: none;
      }
      .picture-root {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 8px;
      }
      .zone.picture {
        width: 88px;
        height: 88px;
        min-height: 0;
        padding: 0;
        gap: 4px;
      }
      .zone.picture .icon {
        width: 28px;
        height: 28px;
        border: 0;
        background: transparent;
      }
      .zone.picture .icon svg {
        width: 16px;
        height: 16px;
      }
      .zone.picture .title {
        font-size: 11px;
        line-height: 14px;
        font-weight: 400;
        color: var(--ui-color-text-muted);
      }
      .zone.picture .hint {
        display: none;
      }
      .files.picture {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 0;
      }
      .file.picture {
        position: relative;
        display: block;
        width: 88px;
        height: 88px;
        padding: 0;
        overflow: hidden;
        border-radius: var(--ui-radius-md);
        background: var(--ui-color-surface-muted);
      }
      .file.picture img.thumb {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .file.picture .file-icon {
        display: grid;
        place-items: center;
        width: 100%;
        height: 100%;
        color: var(--ui-color-text-subtle);
      }
      .file.picture .file-icon svg {
        width: 22px;
        height: 22px;
      }
      .file.picture .file-body {
        position: absolute;
        inset: auto 0 0;
        padding: 14px 6px 5px;
        background: linear-gradient(to top, color-mix(in srgb, var(--ui-color-text) 62%, transparent), transparent);
      }
      .file.picture .name {
        color: var(--ui-color-text-inverse);
        font-size: 10px;
        line-height: 13px;
        text-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
      }
      .file.picture .size {
        display: none;
      }
      .file.picture .track {
        position: absolute;
        left: 4px;
        right: 4px;
        bottom: 2px;
        margin: 0;
        background: color-mix(in srgb, var(--ui-color-text-inverse) 30%, transparent);
      }
      .file.picture .remove {
        position: absolute;
        top: 4px;
        right: 4px;
        background: color-mix(in srgb, var(--ui-color-text) 55%, transparent);
        color: var(--ui-color-text-inverse);
        opacity: 0;
        transition: opacity var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .file.picture:hover .remove,
      .file.picture .remove:focus-visible {
        opacity: 1;
      }
      .file.picture.error {
        box-shadow: inset 0 0 0 1px var(--ui-color-danger);
      }
      .file.picture .error-text {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        padding: 6px;
        margin: 0;
        background: var(--ui-color-danger-soft);
        font-size: 10px;
        line-height: 13px;
        text-align: center;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) multiple = true;
  @property() accept = '';
  @property({ type: Number, attribute: 'max-size' }) maxSize = 0;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() label = 'Drag files here, or click to browse';
  @property() hint = 'PNG, JPG or PDF up to 10 MB';
  @property({ type: Boolean, reflect: true, attribute: 'auto-upload' }) autoUpload = true;
  @property({ type: String, reflect: true }) variant: 'list' | 'picture' = 'list';

  @property({ attribute: false }) files: UploadFile[] = [];
  @state() private dragging = false;

  #input: HTMLInputElement | null = null;
  #timers = new Map<string, number>();
  #urls = new Map<string, string>();
  #next = 1;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#timers.forEach((timer) => window.clearInterval(timer));
    this.#timers.clear();
    this.#urls.forEach((url) => URL.revokeObjectURL(url));
    this.#urls.clear();
  }

  private pick() {
    if (this.disabled) return;
    this.#input ??= this.renderRoot.querySelector<HTMLInputElement>('input');
    this.#input?.click();
  }

  private add(fileList: FileList | File[]) {
    if (this.disabled) return;
    const incoming = Array.from(fileList);
    const next = this.multiple ? incoming : incoming.slice(0, 1);
    const mapped = next.map((file) => {
      const id = `file-${this.#next++}`;
      const tooLarge = this.maxSize > 0 && file.size > this.maxSize;
      let preview: string | undefined;
      if (file.type.startsWith('image/')) {
        preview = URL.createObjectURL(file);
        this.#urls.set(id, preview);
      }
      const entry: UploadFile = {
        id,
        name: file.name,
        size: file.size,
        progress: tooLarge ? 0 : 4,
        status: tooLarge ? 'error' : 'uploading',
        error: tooLarge ? `Larger than ${formatSize(this.maxSize)}` : undefined,
        preview,
        type: file.type,
      };
      if (!tooLarge && this.autoUpload) this.simulate(id);
      return entry;
    });
    this.files = this.multiple ? [...this.files, ...mapped] : mapped;
    this.emitFiles();
  }

  private simulate(id: string) {
    const timer = window.setInterval(() => {
      const file = this.files.find((entry) => entry.id === id);
      if (!file) {
        window.clearInterval(timer);
        return;
      }
      const progress = Math.min(100, file.progress + 9 + Math.random() * 12);
      this.files = this.files.map((entry) =>
        entry.id === id
          ? { ...entry, progress, status: progress >= 100 ? 'done' : 'uploading' }
          : entry,
      );
      if (progress >= 100) {
        window.clearInterval(timer);
        this.#timers.delete(id);
        this.emitFiles();
      }
    }, 140);
    this.#timers.set(id, timer);
  }

  private emitFiles() {
    this.emit('d-files', { files: this.files.map(({ id, name, size, progress, status }) => ({ id, name, size, progress, status })) });
  }

  private removeFile(id: string) {
    const timer = this.#timers.get(id);
    if (timer) window.clearInterval(timer);
    this.#timers.delete(id);
    const url = this.#urls.get(id);
    if (url) URL.revokeObjectURL(url);
    this.#urls.delete(id);
    this.files = this.files.filter((file) => file.id !== id);
    this.emitFiles();
  }

  private onDrop(event: DragEvent) {
    event.preventDefault();
    this.dragging = false;
    if (event.dataTransfer?.files?.length) this.add(event.dataTransfer.files);
  }

  override render() {
    return html`
      <div class=${this.variant === 'picture' ? 'picture-root' : ''}>
        <button
          class=${`zone ${this.dragging ? 'dragging' : ''} ${this.variant === 'picture' ? 'picture' : ''}`}
          type="button"
          ?disabled=${this.disabled}
          aria-label=${this.label}
          @click=${this.pick}
          @dragenter=${(event: DragEvent) => {
            event.preventDefault();
            this.dragging = true;
          }}
          @dragover=${(event: DragEvent) => {
            event.preventDefault();
            this.dragging = true;
          }}
          @dragleave=${() => (this.dragging = false)}
          @drop=${this.onDrop}
        >
          <span class="icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 16V4M7.5 8.5 12 4l4.5 4.5"></path>
              <path d="M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"></path>
            </svg>
          </span>
          <span class="title">${this.label}</span>
          <span class="hint">${this.hint}</span>
        </button>
        <input
          type="file"
          ?multiple=${this.multiple}
          accept=${this.accept || nothing}
          @change=${(event: Event) => {
            const input = event.target as HTMLInputElement;
            if (input.files?.length) this.add(input.files);
            input.value = '';
          }}
        />
        ${this.files.length
          ? html`<div class=${`files ${this.variant === 'picture' ? 'picture' : ''}`} part="files">
              ${this.files.map(
                (file) =>
                  this.variant === 'picture'
                    ? html`<div class=${`file picture ${file.status}`} data-file=${file.id}>
                        ${file.preview
                          ? html`<img class="thumb" src=${file.preview} alt=${file.name} />`
                          : html`<span class="file-icon" aria-hidden="true">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h7l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"></path><path d="M13 3.5V8h4"></path></svg>
                            </span>`}
                        <span class="file-body">
                          <span class="name">${file.name}</span>
                        </span>
                        ${file.status === 'error'
                          ? html`<span class="error-text">${file.error}</span>`
                          : file.status === 'uploading'
                            ? html`<span class="track"><span style=${`width:${Math.round(file.progress)}%`}></span></span>`
                            : nothing}
                        <button class="remove" type="button" aria-label=${`Remove ${file.name}`} @click=${() => this.removeFile(file.id)}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
                        </button>
                      </div>`
                    : html`<div class=${`file ${file.status}`} data-file=${file.id}>
                        <span class="file-icon" aria-hidden="true">
                          ${file.status === 'done'
                            ? html`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"></circle><path d="m8.5 12 2.3 2.3 4.7-4.8"></path></svg>`
                            : file.status === 'error'
                              ? html`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 8v4.5M12 16h.01"></path></svg>`
                              : html`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h7l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"></path><path d="M13 3.5V8h4"></path></svg>`}
                        </span>
                        <span class="file-body">
                          <span class="file-head">
                            <span class="name">${file.name}</span>
                            <span class="size">${formatSize(file.size)}</span>
                          </span>
                          ${file.status === 'error'
                            ? html`<span class="error-text">${file.error}</span>`
                            : file.status === 'uploading'
                              ? html`<span class="track"><span style=${`width:${Math.round(file.progress)}%`}></span></span>`
                              : ''}
                        </span>
                        <button class="remove" type="button" aria-label=${`Remove ${file.name}`} @click=${() => this.removeFile(file.id)}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
                        </button>
                      </div>`,
              )}
            </div>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-upload': DUpload;
  }
}

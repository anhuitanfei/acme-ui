import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

const CAPACITY = [
  { version: 1, data: 19, ec: 7 },
  { version: 2, data: 34, ec: 10 },
  { version: 3, data: 55, ec: 15 },
  { version: 4, data: 80, ec: 20 },
  { version: 5, data: 108, ec: 26 },
];

const ALIGNMENT: Record<number, number[]> = {
  2: [6, 18],
  3: [6, 22],
  4: [6, 26],
  5: [6, 30],
};

const EXP: number[] = [];
const LOG: number[] = [];

(() => {
  let value = 1;
  for (let i = 0; i < 512; i += 1) {
    EXP[i] = value;
    LOG[value] = i;
    value <<= 1;
    if (value & 0x100) value ^= 0x11d;
  }
})();

const gfMul = (a: number, b: number): number => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

function generator(degree: number): number[] {
  let poly = [1];
  for (let i = 0; i < degree; i += 1) {
    const next = new Array<number>(poly.length + 1).fill(0);
    poly.forEach((coefficient, index) => {
      next[index] ^= coefficient;
      next[index + 1] ^= gfMul(coefficient, EXP[i]);
    });
    poly = next;
  }
  return poly;
}

function ecc(data: number[], degree: number): number[] {
  const gen = generator(degree);
  const remainder = new Array<number>(degree).fill(0);
  data.forEach((byte) => {
    const factor = byte ^ remainder[0];
    remainder.shift();
    remainder.push(0);
    for (let i = 0; i < degree; i += 1) remainder[i] ^= gfMul(gen[i + 1], factor);
  });
  return remainder;
}

function formatBits(mask: number): number {
  const data = (1 << 3) | mask;
  let rem = data << 10;
  for (let i = 14; i >= 10; i -= 1) {
    if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

export interface QrMatrix {
  size: number;
  modules: boolean[][];
}

export function encodeQr(text: string): QrMatrix | null {
  const bytes = Array.from(new TextEncoder().encode(text));
  const spec = CAPACITY.find((item) => bytes.length + 2 <= item.data);
  if (!spec) return null;
  const { version, data: capacity, ec } = spec;
  const bits: number[] = [];
  const push = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i -= 1) bits.push((value >> i) & 1);
  };
  push(0b0100, 4);
  push(bytes.length, 8);
  bytes.forEach((byte) => push(byte, 8));
  push(0, Math.min(4, capacity * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j += 1) byte = (byte << 1) | (bits[i + j] ?? 0);
    data.push(byte);
  }
  let pad = true;
  while (data.length < capacity) {
    data.push(pad ? 0xec : 0x11);
    pad = !pad;
  }
  const message = [...data, ...ecc(data, ec)];
  const size = version * 4 + 17;
  const modules: Array<Array<boolean | null>> = Array.from({ length: size }, () => new Array<boolean | null>(size).fill(null));
  const reserved: boolean[][] = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));

  const set = (row: number, col: number, value: boolean) => {
    if (row < 0 || col < 0 || row >= size || col >= size) return;
    modules[row][col] = value;
    reserved[row][col] = true;
  };

  for (const [r0, c0] of [
    [0, 0],
    [0, size - 7],
    [size - 7, 0],
  ]) {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const inFinder = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const dark = inFinder && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        set(r0 + r, c0 + c, dark);
      }
    }
  }

  for (let i = 8; i < size - 8; i += 1) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }

  const centers = ALIGNMENT[version];
  if (centers) {
    for (const row of centers) {
      for (const col of centers) {
        const nearFinder = (row === 6 && col === 6) || (row === 6 && col === size - 7) || (row === size - 7 && col === 6);
        if (nearFinder) continue;
        for (let r = -2; r <= 2; r += 1) {
          for (let c = -2; c <= 2; c += 1) {
            set(row + r, col + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
          }
        }
      }
    }
  }

  for (let i = 0; i < 6; i += 1) {
    set(8, i, false);
    set(i, 8, false);
  }
  set(8, 7, false);
  set(8, 8, false);
  set(7, 8, false);
  for (let i = 0; i < 7; i += 1) set(size - 1 - i, 8, false);
  for (let i = 0; i < 8; i += 1) set(8, size - 1 - i, false);
  set(size - 8, 8, true);

  let bitIndex = 0;
  const nextBit = () => {
    if (bitIndex >= message.length * 8) return false;
    const byte = message[bitIndex >> 3];
    const bit = ((byte >> (7 - (bitIndex & 7))) & 1) === 1;
    bitIndex += 1;
    return bit;
  };
  let upward = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col = 5;
    for (let i = 0; i < size; i += 1) {
      const row = upward ? size - 1 - i : i;
      for (const c of [col, col - 1]) {
        if (modules[row][c] === null) {
          const dark = nextBit();
          modules[row][c] = (row + c) % 2 === 0 ? !dark : dark;
        }
      }
    }
    upward = !upward;
  }

  const format = formatBits(0);
  for (let i = 0; i < 15; i += 1) {
    const dark = ((format >> i) & 1) === 1;
    if (i < 6) set(i, 8, dark);
    else if (i < 8) set(i + 1, 8, dark);
    else set(size - 15 + i, 8, dark);
    if (i < 8) set(8, size - 1 - i, dark);
    else if (i === 8) set(8, 7, dark);
    else set(8, 14 - i, dark);
  }
  set(size - 8, 8, true);

  return {
    size,
    modules: modules.map((row) => row.map((cell) => Boolean(cell))),
  };
}

@customElement('d-qrcode')
export class DQrcode extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }
      .card {
        display: inline-flex;
        padding: 12px;
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface);
      }
      svg {
        display: block;
        width: var(--qr-size, 132px);
        height: var(--qr-size, 132px);
        shape-rendering: crispEdges;
        color: var(--ui-color-text);
      }
      .label {
        max-width: 200px;
        font-size: 11px;
        line-height: 15px;
        color: var(--ui-color-text-muted);
        text-align: center;
        overflow-wrap: anywhere;
      }
      .error {
        max-width: 180px;
        padding: 14px;
        border-radius: var(--ui-radius-lg);
        background: color-mix(in srgb, var(--ui-color-danger) 8%, var(--ui-color-surface));
        color: var(--ui-color-danger);
        font-size: 11px;
        text-align: center;
      }
    `,
  ];

  @property() value = '';
  @property({ type: Number }) size = 132;
  @property() label = '';
  @property() caption = '';

  @state() private matrix: QrMatrix | null = null;

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('value')) this.matrix = this.value ? encodeQr(this.value) : null;
  }

  override render() {
    if (!this.value) {
      return html`<div class="card"><svg viewBox="0 0 21 21" aria-hidden="true"><rect width="21" height="21" fill="none" /></svg></div>`;
    }
    if (!this.matrix) {
      return html`<div class="error">Text is too long for a 5-version QR code.</div>`;
    }
    const quiet = 4;
    const total = this.matrix.size + quiet * 2;
    let path = '';
    this.matrix.modules.forEach((row, r) => {
      row.forEach((dark, c) => {
        if (dark) path += `M${c + quiet} ${r + quiet}h1v1h-1z`;
      });
    });
    return html`
      <div class="card" part="card" style=${`--qr-size:${this.size}px`}>
        <svg viewBox=${`0 0 ${total} ${total}`} role="img" aria-label=${this.label || `QR code for ${this.value}`}>
          <path d=${path} fill="currentColor"></path>
        </svg>
      </div>
      ${this.caption || this.label ? html`<span class="label">${this.caption || this.label}</span>` : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-qrcode': DQrcode;
  }
}

const TABBABLE =
  'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]';

function isTabbable(element: HTMLElement): boolean {
  if (element.hasAttribute('disabled')) return false;
  if (element.getAttribute('aria-hidden') === 'true') return false;
  const tabindex = element.getAttribute('tabindex');
  if (tabindex !== null && Number(tabindex) < 0) return false;
  const style = getComputedStyle(element);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  return element.getClientRects().length > 0;
}

function walkElement(element: Element, out: HTMLElement[]): void {
  if (element instanceof HTMLElement && element.matches(TABBABLE) && isTabbable(element)) out.push(element);
  if (element.shadowRoot) {
    walkTree(element.shadowRoot, out);
    return;
  }
  for (const child of Array.from(element.children)) walkElement(child, out);
}

function walkTree(root: ParentNode, out: HTMLElement[]): void {
  for (const child of Array.from(root.children)) {
    if (child instanceof HTMLSlotElement) {
      for (const assigned of child.assignedElements({ flatten: true })) walkElement(assigned, out);
      continue;
    }
    walkElement(child, out);
  }
}

export function focusableIn(host: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  if (host.shadowRoot) walkTree(host.shadowRoot, out);
  else for (const child of Array.from(host.children)) walkElement(child, out);
  return out;
}

export function activeElementDeep(): HTMLElement | null {
  let active: Element | null = document.activeElement;
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  return active instanceof HTMLElement ? active : null;
}

export function trapTab(event: KeyboardEvent, host: HTMLElement): void {
  if (event.key !== 'Tab') return;
  const focusables = focusableIn(host);
  const active = activeElementDeep();
  if (!focusables.length) {
    event.preventDefault();
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const index = active ? focusables.indexOf(active) : -1;
  if (event.shiftKey) {
    if (index <= 0) {
      event.preventDefault();
      last.focus();
    }
    return;
  }
  if (index === -1 || index === focusables.length - 1) {
    event.preventDefault();
    first.focus();
  }
}

export function restoreFocus(element: HTMLElement | null): void {
  if (element?.isConnected) element.focus({ preventScroll: true });
}

let locks = 0;
let previousOverflow = '';
let previousPadding = '';

export function lockScroll(): void {
  if (locks++ > 0) return;
  previousOverflow = document.body.style.overflow;
  previousPadding = document.body.style.paddingRight;
  const gap = window.innerWidth - document.documentElement.clientWidth;
  if (gap > 0) document.body.style.paddingRight = `${gap}px`;
  document.body.style.overflow = 'hidden';
}

export function unlockScroll(): void {
  if (locks === 0) return;
  if (--locks > 0) return;
  document.body.style.overflow = previousOverflow;
  document.body.style.paddingRight = previousPadding;
}

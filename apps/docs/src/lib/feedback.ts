export function showToast(message: string, tone: 'neutral' | 'success' | 'danger' = 'neutral'): void {
  const stack = document.getElementById('docs-toast') as
    | (HTMLElement & { push: (message: string, options?: { tone?: string }) => number })
    | null;
  stack?.push(message, { tone });
  window.dispatchEvent(new CustomEvent('docs-toast', { detail: { message, tone } }));
}

export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

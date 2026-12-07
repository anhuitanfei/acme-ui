import '@ui-kit/desktop/button';

window.__subpath = {
  button: Boolean(customElements.get('d-button')),
  input: Boolean(customElements.get('d-input')),
  table: Boolean(customElements.get('d-table')),
  tokens: document.querySelectorAll('#ui-kit-tokens').length,
};

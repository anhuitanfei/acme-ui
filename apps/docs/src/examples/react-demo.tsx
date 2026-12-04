import { StrictMode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { ReactDemo } from './ReactDemo.js';

class ReactDemoElement extends HTMLElement {
  private root?: Root;

  connectedCallback(): void {
    const mountPoint = document.createElement('div');
    this.append(mountPoint);
    this.root = createRoot(mountPoint);
    this.root.render(
      <StrictMode>
        <ReactDemo />
      </StrictMode>,
    );
  }

  disconnectedCallback(): void {
    this.root?.unmount();
    this.root = undefined;
  }
}

if (!customElements.get('react-demo')) {
  customElements.define('react-demo', ReactDemoElement);
}

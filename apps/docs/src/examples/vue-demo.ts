import { createApp, type App } from 'vue';
import VueDemo from './VueDemo.vue';

class VueDemoElement extends HTMLElement {
  private app?: App;

  connectedCallback(): void {
    const mountPoint = document.createElement('div');
    this.append(mountPoint);
    this.app = createApp(VueDemo);
    this.app.mount(mountPoint);
  }

  disconnectedCallback(): void {
    this.app?.unmount();
    this.app = undefined;
  }
}

if (!customElements.get('vue-demo')) {
  customElements.define('vue-demo', VueDemoElement);
}

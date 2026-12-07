export interface UiKitVueAppConfig {
  compilerOptions?: {
    isCustomElement?: (tag: string) => boolean;
  };
}

export interface UiKitVueApp {
  config: UiKitVueAppConfig;
}

/** Everything `d-*` / `m-*` should stay a native custom element. */
export const isCustomElement = (tag: string): boolean => tag.startsWith('d-') || tag.startsWith('m-');

/** Spread into `@vitejs/plugin-vue`: `vue({ template: { compilerOptions: uiKitVueConfig } })`. */
export const uiKitVueConfig = { isCustomElement };

/** `app.use(uiKitVuePlugin)` for apps that compile templates at runtime. */
export const uiKitVuePlugin = {
  install(app: UiKitVueApp): void {
    app.config.compilerOptions ??= {};
    app.config.compilerOptions.isCustomElement = isCustomElement;
  },
};

export default uiKitVuePlugin;

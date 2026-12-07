import {
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
  watchEffect,
  type ComponentObjectPropsOptions,
  type DefineComponent,
} from 'vue';

export interface VueModelConfig {
  /** Element property bound to `v-model`. */
  prop: 'value' | 'checked';
  /** Key read from `event.detail`. */
  detailKey: string;
  /** Events that carry a new value, e.g. `['d-input', 'd-change']`. */
  events: string[];
}

type MethodKeys<E> = {
  [K in keyof E]: E[K] extends (...args: never[]) => unknown ? K : never;
}[keyof E];

type ReservedKeys = 'children' | 'class' | 'style';

export type VueElementProps<E extends HTMLElement> = {
  [K in Exclude<keyof E, MethodKeys<E> | ReservedKeys>]?: E[K];
} & {
  class?: unknown;
  style?: unknown;
  modelValue?: unknown;
};

const toEventName = (prop: string): string =>
  prop
    .replace(/^on/, '')
    .replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)
    .replace(/^-/, '');

/**
 * Wraps a custom element for Vue 3. Declared Lit properties are assigned as
 * element properties (booleans and objects keep their type), `onDChange`-style
 * attrs become `d-change` listeners, and an optional `model` config turns the
 * component into a `v-model` target.
 */
export function createVueElement<E extends HTMLElement>(
  tag: string,
  propertyNames: readonly string[],
  model?: VueModelConfig,
): DefineComponent<VueElementProps<E>> {
  const properties = new Set(propertyNames);
  const name = tag.replace(/(^|-)(\w)/g, (_match, _dash, char: string) => char.toUpperCase());
  const propsOption: ComponentObjectPropsOptions = model ? { modelValue: { default: undefined } } : {};
  const emitsOption: string[] = model ? ['update:modelValue'] : [];

  const component = defineComponent({
    name,
    inheritAttrs: false,
    props: propsOption,
    emits: emitsOption,
    setup(props, { attrs, slots, emit }) {
      const element = ref<E | null>(null);
      let attached: Array<[string, EventListener]> = [];

      const detach = () => {
        const el = element.value;
        if (el) for (const [event, listener] of attached) el.removeEventListener(event, listener);
        attached = [];
      };

      const listen = (el: E, event: string, listener: (payload: Event) => void) => {
        const wrapped = listener as EventListener;
        el.addEventListener(event, wrapped);
        attached.push([event, wrapped]);
      };

      const sync = () => {
        const el = element.value;
        if (!el) return;
        detach();
        const target = el as unknown as Record<string, unknown>;
        for (const [key, value] of Object.entries(attrs)) {
          if (value === undefined || value === null) continue;
          if (/^on[A-Z]/.test(key) && typeof value === 'function') {
            listen(el, toEventName(key), value as (event: Event) => void);
            continue;
          }
          if (!properties.has(key)) continue;
          const current = target[key];
          target[key] = typeof current === 'boolean' ? value !== '' && value !== false && value !== 'false' : value;
        }
        if (model) {
          for (const event of model.events) {
            listen(el, event, (payload) => {
              const value = (payload as CustomEvent<Record<string, unknown>>).detail?.[model.detailKey];
              if (value !== undefined) emit('update:modelValue', value);
            });
          }
        }
      };

      if (model) {
        watchEffect(() => {
          const el = element.value;
          const modelValue = (props as Record<string, unknown>).modelValue;
          if (el && modelValue !== undefined) {
            (el as unknown as Record<string, unknown>)[model.prop] = modelValue;
          }
        });
      }

      onMounted(sync);
      onUpdated(sync);
      onBeforeUnmount(detach);

      return () => {
        const domAttrs: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(attrs)) {
          if (/^on[A-Z]/.test(key) || properties.has(key)) continue;
          domAttrs[key] = value;
        }
        const vnodeProps: Record<string, unknown> = { ref: element, ...domAttrs };
        return h(tag, vnodeProps, slots.default ? slots.default() : undefined);
      };
    },
  });

  return component as unknown as DefineComponent<VueElementProps<E>>;
}

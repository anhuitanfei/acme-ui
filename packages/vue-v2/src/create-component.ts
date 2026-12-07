import {
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  watchEffect,
  type ComponentObjectPropsOptions,
  type DefineComponent,
  type PropType,
  type VNode,
} from 'vue';
import '@ui-kit/core';

export type VuePropKind = 'string' | 'number' | 'boolean' | 'array' | 'object' | 'function';

export interface VueComponentConfig {
  tagName: string;
  props: Readonly<Record<string, VuePropKind>>;
  /** DOM event -> Vue emit name (used with `@ui-change` etc). */
  events?: Readonly<Record<string, string>>;
}

const NAMED_SLOTS = [
  'brand',
  'header',
  'header-actions',
  'footer',
  'action',
  'content',
  'icon-start',
  'icon-end',
  'prefix',
  'suffix',
  'title',
];

/**
 * Thin Vue wrapper around a custom element: declared props are written to the
 * element as properties, `ui-*` DOM events are re-emitted as Vue events, and
 * named Vue slots are forwarded to the matching named web-component slots.
 */
export function createVueComponent<P extends object>(
  config: VueComponentConfig,
): DefineComponent<P> {
  const runtimeProps: ComponentObjectPropsOptions = {};
  for (const [name, kind] of Object.entries(config.props)) {
    const type =
      kind === 'string'
        ? String
        : kind === 'number'
          ? Number
          : kind === 'boolean'
            ? Boolean
            : kind === 'array'
              ? Array
              : kind === 'object'
                ? Object
                : Function;
    runtimeProps[name] = {
      type: type as PropType<unknown>,
      default: undefined,
    };
  }

  const emitNames = config.events ? Object.values(config.events) : [];

  const Component = defineComponent({
    name: `Ui${config.tagName.replace(/^ui-/, '')}`,
    inheritAttrs: false,
    props: runtimeProps,
    emits: emitNames,
    setup(rawProps, { slots, attrs, emit }) {
      const element = ref<HTMLElement | null>(null);
      const listeners: Array<[string, EventListener]> = [];

      onMounted(() => {
        const node = element.value;
        if (!node || !config.events) return;
        for (const [eventName, emitName] of Object.entries(config.events)) {
          const listener: EventListener = (event) => emit(emitName, event);
          node.addEventListener(eventName, listener);
          listeners.push([eventName, listener]);
        }
      });

      onBeforeUnmount(() => {
        const node = element.value;
        if (!node) return;
        for (const [eventName, listener] of listeners) {
          node.removeEventListener(eventName, listener);
        }
        listeners.length = 0;
      });

      watchEffect(() => {
        const node = element.value;
        if (!node) return;
        for (const name of Object.keys(config.props)) {
          const value = (rawProps as Record<string, unknown>)[name];
          if (value !== undefined) {
            (node as unknown as Record<string, unknown>)[name] = value;
          }
        }
      });

      return () => {
        const children: VNode[] = [];
        if (slots.default) children.push(...slots.default());
        for (const name of NAMED_SLOTS) {
          if (slots[name]) {
            children.push(
              h(
                'span',
                { slot: name, style: 'display: contents' },
                slots[name]?.(),
              ),
            );
          }
        }
        return h(config.tagName, { ref: element, ...attrs }, children);
      };
    },
  });

  return Component as unknown as DefineComponent<P>;
}

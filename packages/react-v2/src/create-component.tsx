import {
  createElement,
  forwardRef,
  useEffect,
  useRef,
  type ForwardRefExoticComponent,
  type PropsWithoutRef,
  type ReactNode,
  type RefAttributes,
  type CSSProperties,
  type MouseEventHandler,
  type FocusEventHandler,
  type MutableRefObject,
} from 'react';
import '@ui-kit/core';

export interface BaseProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  slot?: string;
  role?: string;
  title?: string;
  tabIndex?: number;
  'aria-label'?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  onFocus?: FocusEventHandler<HTMLElement>;
  onBlur?: FocusEventHandler<HTMLElement>;
}

interface ComponentConfig {
  tagName: string;
  /** Lit properties that must be set on the element instance, not as attributes. */
  properties: readonly string[];
  /** DOM event name -> React handler prop name. */
  events?: Readonly<Record<string, string>>;
}

const PASSTHROUGH = [
  'id',
  'slot',
  'role',
  'title',
  'tabIndex',
  'onClick',
  'onFocus',
  'onBlur',
  'aria-label',
] as const;

/**
 * Creates a thin React wrapper around a custom element: object props become
 * element properties, `ui-*` events become `onUi*` props, and attributes stay
 * on the host so ARIA and layout props keep working.
 */
export function createUiComponent<P extends BaseProps>(
  config: ComponentConfig,
): ForwardRefExoticComponent<PropsWithoutRef<P> & RefAttributes<HTMLElement>> {
  const UiComponent = forwardRef<HTMLElement, P>(function UiComponent(props, forwardedRef) {
    const elementRef = useRef<HTMLElement | null>(null);
    const previous = useRef<Record<string, unknown>>({});

    const setRef = (node: HTMLElement | null) => {
      elementRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        (forwardedRef as MutableRefObject<HTMLElement | null>).current = node;
      }
    };

    useEffect(() => {
      const element = elementRef.current;
      if (!element) return;
      for (const name of config.properties) {
        const value = (props as Record<string, unknown>)[name];
        if (value === undefined) continue;
        if (previous.current[name] !== value) {
          (element as unknown as Record<string, unknown>)[name] = value;
          previous.current[name] = value;
        }
      }
    });

    useEffect(() => {
      const element = elementRef.current;
      if (!element || !config.events) return;
      const listeners: Array<[string, EventListener]> = [];
      for (const [eventName, propName] of Object.entries(config.events)) {
        const handler = (props as Record<string, unknown>)[propName];
        if (typeof handler !== 'function') continue;
        const listener = (event: Event) => handler(event);
        element.addEventListener(eventName, listener);
        listeners.push([eventName, listener]);
      }
      return () => {
        for (const [eventName, listener] of listeners) {
          element.removeEventListener(eventName, listener);
        }
      };
    });

    const domProps: Record<string, unknown> = {
      ref: setRef,
      className: props.className,
      style: props.style,
    };
    for (const key of PASSTHROUGH) {
      if (key in props) domProps[key] = props[key];
    }

    return createElement(config.tagName, domProps, props.children);
  });

  UiComponent.displayName = `Ui${config.tagName.replace(/^ui-/, '')}`;
  return UiComponent as ForwardRefExoticComponent<
    PropsWithoutRef<P> & RefAttributes<HTMLElement>
  >;
}

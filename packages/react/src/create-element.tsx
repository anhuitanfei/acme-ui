import {
  createElement,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type Ref,
} from 'react';

export type UiEventHandler<T = Record<string, unknown>> = (event: CustomEvent<T>) => void;

type MethodKeys<E> = {
  [K in keyof E]: E[K] extends (...args: never[]) => unknown ? K : never;
}[keyof E];

type ReservedKeys = 'children' | 'style' | 'className' | 'ref' | 'dangerouslySetInnerHTML';

export type UiElementProps<E extends HTMLElement> = {
  [K in Exclude<keyof E, MethodKeys<E> | ReservedKeys>]?: E[K];
} & {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<E>;
  id?: string;
  slot?: string;
  role?: string;
  title?: string;
  hidden?: boolean;
  tabIndex?: number;
};

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const toEventName = (prop: string): string =>
  prop
    .replace(/^on/, '')
    .replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)
    .replace(/^-/, '');

/**
 * Wraps a custom element for React 18 and 19. Declared Lit properties are
 * always written as element properties (so booleans and object values are not
 * stringified), `onDChange`-style props become `d-change` listeners, and every
 * other primitive prop is rendered as an attribute for SSR-friendly markup.
 */
export function createUiElement<E extends HTMLElement, P extends object>(
  tag: string,
  propertyNames: readonly string[],
) {
  const properties = new Set(propertyNames);

  return forwardRef<E, P>(function UiElement(props, forwardedRef) {
    const {
      children,
      className,
      style,
      ...rest
    } = props as P & { children?: ReactNode; className?: string; style?: CSSProperties };

    const elementRef = useRef<E | null>(null);
    useImperativeHandle(forwardedRef, () => elementRef.current as E, []);

    const handlers = useRef(new Map<string, (event: Event) => void>());
    handlers.current = new Map();

    const attributes: Record<string, string | number> = {};
    const propertyValues: Array<[string, unknown]> = [];
    const instanceValues: Array<[string, unknown]> = [];

    for (const [key, value] of Object.entries(rest as Record<string, unknown>)) {
      if (value === undefined) continue;
      if (/^on[A-Z]/.test(key) && typeof value === 'function') {
        handlers.current.set(toEventName(key), value as (event: Event) => void);
        continue;
      }
      if (properties.has(key)) {
        propertyValues.push([key, value]);
        if (typeof value === 'string' || typeof value === 'number') attributes[key] = value;
        else if (value === true) attributes[key] = '';
        continue;
      }
      if (typeof value === 'string' || typeof value === 'number') {
        attributes[key] = value;
      } else if (typeof value === 'boolean') {
        if (value) attributes[key] = '';
      } else {
        instanceValues.push([key, value]);
      }
    }

    const eventKey = [...handlers.current.keys()].sort().join(' ');

    useIsomorphicLayoutEffect(() => {
      const element = elementRef.current as unknown as Record<string, unknown> | null;
      if (!element) return;
      for (const [key, value] of propertyValues) element[key] = value;
      for (const [key, value] of instanceValues) element[key] = value;
    });

    useEffect(() => {
      const element = elementRef.current;
      if (!element) return;
      const names = eventKey ? eventKey.split(' ') : [];
      const attached = names.map((name) => {
        const listener = (event: Event) => handlers.current.get(name)?.(event);
        element.addEventListener(name, listener);
        return [name, listener] as const;
      });
      return () => {
        for (const [name, listener] of attached) element.removeEventListener(name, listener);
      };
    }, [eventKey]);

    return createElement(tag, { ref: elementRef, class: className, style, ...attributes }, children);
  });
}

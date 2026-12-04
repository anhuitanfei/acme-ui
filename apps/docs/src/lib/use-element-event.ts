import { useEffect, useRef, type RefObject } from 'react';

export function useElementEvent<T extends HTMLElement>(
  ref: RefObject<T | null>,
  name: string,
  handler: (event: Event) => void,
): void {
  const saved = useRef(handler);
  saved.current = handler;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const listener = (event: Event) => saved.current(event);
    element.addEventListener(name, listener);
    return () => element.removeEventListener(name, listener);
  }, [ref, name]);
}

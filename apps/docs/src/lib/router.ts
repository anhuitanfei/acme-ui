import { useEffect, useState } from 'react';
import type * as React from 'react';

const current = (): string => {
  const hash = window.location.hash.replace(/^#/, '');
  return hash || '/';
};

export function useHashRoute(): string {
  const [path, setPath] = useState(current);

  useEffect(() => {
    const onChange = () => setPath(current());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return path;
}

export function navigate(path: string): void {
  if (window.location.hash.replace(/^#/, '') === path) return;
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function hrefFor(path: string): string {
  return `#${path}`;
}

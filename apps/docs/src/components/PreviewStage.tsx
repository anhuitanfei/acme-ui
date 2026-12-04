import type { ReactNode } from 'react';

export function PreviewStage({
  platform,
  theme,
  locale,
  component,
  children,
}: {
  platform: 'desktop' | 'mobile';
  theme: 'light' | 'dark';
  locale: 'zh' | 'en';
  component?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`preview-stage preview-${platform}`}
      data-theme={theme}
      data-component={component}
      lang={locale === 'zh' ? 'zh-CN' : 'en'}
      data-testid="preview-stage"
    >
      {platform === 'desktop' ? (
        <div className="preview-window" data-testid="preview-desktop">
          <div className="preview-chrome" aria-hidden="true">
            <span className="chrome-dots">
              <i></i>
              <i></i>
              <i></i>
            </span>
            <span className="chrome-url">acme.design / projects</span>
            <span className="chrome-size">1440</span>
          </div>
          <div className="preview-canvas">{children}</div>
        </div>
      ) : (
        <div className="phone" data-testid="preview-mobile">
          <div className="phone-status" aria-hidden="true">
            <span className="phone-time">9:41</span>
            <span className="phone-signal">
              <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
                <rect x="0" y="7" width="3" height="4" rx="1"></rect>
                <rect x="4.5" y="5" width="3" height="6" rx="1"></rect>
                <rect x="9" y="2.5" width="3" height="8.5" rx="1"></rect>
                <rect x="13.5" y="0" width="3" height="11" rx="1"></rect>
              </svg>
              <svg width="15" height="11" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M2 6.5a15 15 0 0 1 20 0M6 10.5a9.5 9.5 0 0 1 12 0M10 14.5a4 4 0 0 1 4 0"></path>
              </svg>
              <svg width="22" height="11" viewBox="0 0 25 12" fill="none" aria-hidden="true">
                <rect x="0.5" y="0.5" width="20" height="11" rx="3" stroke="currentColor" opacity="0.4"></rect>
                <rect x="2" y="2" width="15" height="8" rx="1.8" fill="currentColor"></rect>
                <rect x="22" y="4" width="2" height="4" rx="1" fill="currentColor" opacity="0.4"></rect>
              </svg>
            </span>
          </div>
          <div className="phone-body">{children}</div>
          <div className="phone-home" aria-hidden="true"></div>
        </div>
      )}
    </div>
  );
}

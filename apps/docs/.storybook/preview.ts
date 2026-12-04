import type { Preview } from '@storybook/web-components';
import { setLocale } from '@ui-kit/core';
import '@ui-kit/tokens/tokens.css';

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'canvas',
      values: [
        { name: 'canvas', value: '#faf9f7' },
        { name: 'white', value: '#ffffff' },
        { name: 'dark', value: '#141210' },
      ],
    },
    options: {
      storySort: {
        order: ['Foundations', 'Components', 'Framework adapters'],
      },
    },
  },
  globalTypes: {
    locale: {
      description: 'UI language',
      defaultValue: 'zh-CN',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: [
          { value: 'zh-CN', title: '中文 (zh-CN)' },
          { value: 'en-US', title: 'English (en-US)' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Design token theme',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light / blue' },
          { value: 'dark', title: 'Dark / blue' },
          { value: 'violet', title: 'Light / violet' },
          { value: 'green', title: 'Light / green' },
          { value: 'dark-violet', title: 'Dark / violet' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (story, context) => {
      const root = document.documentElement;
      const theme = String(context.globals.theme ?? 'light');
      const [mode, brand] = theme.startsWith('dark') ? ['dark', theme.split('-')[1] ?? 'blue'] : ['light', theme];
      root.setAttribute('data-theme', mode);
      root.setAttribute('data-brand', brand);
      const locale = String(context.globals.locale ?? 'zh-CN');
      setLocale(locale);
      root.setAttribute('lang', locale);
      root.setAttribute('data-locale', locale);
      const canvas = document.querySelector('.sb-show-main');
      if (canvas instanceof HTMLElement) {
        canvas.style.background = 'var(--ui-color-bg)';
        canvas.style.color = 'var(--ui-color-text)';
        canvas.style.fontFamily = 'var(--ui-font-sans)';
      }
      return story();
    },
  ],
};

export default preview;

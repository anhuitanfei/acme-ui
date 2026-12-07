import { useMemo, useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import { DocsShell, type TocItem } from '../components/DocsShell';
import { eventRows } from '../data/events.generated';
import { useApp } from '../lib/app-context';

const toc: TocItem[] = [
  { id: 'entries', zh: '包与入口', en: 'Packages and entries' },
  { id: 'tokens', zh: '样式与 token', en: 'Styles and tokens' },
  { id: 'vanilla', zh: '原生 HTML', en: 'Vanilla HTML' },
  { id: 'react', zh: 'React', en: 'React' },
  { id: 'vue', zh: 'Vue 3', en: 'Vue 3' },
  { id: 'events', zh: '事件表', en: 'Event table' },
  { id: 'limits', zh: '已知限制', en: 'Known limits' },
];

const vanillaCode = `<!doctype html>
<html lang="zh-CN" data-theme="light">
  <head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="./node_modules/@ui-kit/tokens/base.css" />
  </head>
  <body>
    <d-input id="name" label="名称" placeholder="请输入"></d-input>
    <d-switch id="enabled" label="启用"></d-switch>
    <d-button id="save" variant="primary">保存</d-button>

    <script type="module">
      import '@ui-kit/desktop/input';
      import '@ui-kit/desktop/switch';
      import '@ui-kit/desktop/button';

      const name = document.querySelector('#name');
      const enabled = document.querySelector('#enabled');
      const save = document.querySelector('#save');

      name.addEventListener('d-input', (event) => {
        console.log(event.detail.value);
      });
      enabled.addEventListener('d-change', (event) => {
        console.log(event.detail.checked);
      });
      save.addEventListener('click', () => {
        console.log(name.value, enabled.checked);
      });
    </script>
  </body>
</html>`;

const reactCode = `import { useState } from 'react';
import { DButton, DInput, DSwitch, DTable } from '@ui-kit/react';
import type { TableColumn, TableRow } from '@ui-kit/desktop';

const columns: TableColumn[] = [
  { key: 'name', label: '名称' },
  { key: 'status', label: '状态' },
];
const rows: TableRow[] = [{ id: '1', name: 'Acme', status: '运行中' }];

export function SettingsForm() {
  const [name, setName] = useState('');
  const [enabled, setEnabled] = useState(false);

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <DInput
        label="名称"
        value={name}
        clearable
        onDInput={(event) => setName(event.detail.value)}
      />
      <DSwitch
        label="启用"
        checked={enabled}
        onDChange={(event) => setEnabled(event.detail.checked)}
      />
      <DTable columns={columns} rows={rows} />
      <DButton variant="primary" disabled={!name} type="submit">
        保存
      </DButton>
    </form>
  );
}`;

const vueCode = `<script setup lang="ts">
import { ref } from 'vue';
import { DButton, DInput, DSwitch, DTable } from '@ui-kit/vue';
import type { TableColumn, TableRow } from '@ui-kit/desktop';

const name = ref('');
const enabled = ref(false);
const columns: TableColumn[] = [
  { key: 'name', label: '名称' },
  { key: 'status', label: '状态' },
];
const rows: TableRow[] = [{ id: '1', name: 'Acme', status: '运行中' }];
</script>

<template>
  <DInput v-model="name" label="名称" clearable />
  <DSwitch v-model="enabled" label="启用" />
  <DTable :columns="columns" :rows="rows" />
  <DButton variant="primary" :disabled="!name">保存</DButton>
</template>`;

const viteVueCode = `import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { uiKitVueConfig } from '@ui-kit/vue';

export default defineConfig({
  plugins: [vue({ template: { compilerOptions: uiKitVueConfig } })],
});`;

export function GuidePage() {
  const { t } = useApp();
  const [pkg, setPkg] = useState('all');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return eventRows.filter((row) => {
      if (pkg !== 'all' && row.package !== pkg) return false;
      if (!needle) return true;
      return `${row.tag} ${row.event} ${row.legacy} ${row.detail}`.toLowerCase().includes(needle);
    });
  }, [pkg, query]);

  return (
    <DocsShell path="/guide" toc={toc}>
      <article className="prose">
        <header className="page-head">
          <span className="eyebrow">{t('接入指南', 'Setup guide')}</span>
          <h1>{t('把 d-* 与 m-* 接进现有项目', 'Bring d-* and m-* into an existing app')}</h1>
          <p className="lead">
            {t(
              'v5.2 补齐了按需入口、token 自动注入、React 与 Vue 适配层和统一事件名。下面三段代码均可直接运行，属性与事件与源码一一对应。',
              'v5.2 adds per-component entries, automatic token injection, React and Vue adapters, and unified event names. All three snippets below run as written and match the source exactly.',
            )}
          </p>
        </header>

        <section id="entries" className="doc-section">
          <h2>{t('包与入口', 'Packages and entries')}</h2>
          <p>
            {t(
              '组件包根入口会注册全部元素；每个组件也都有独立子路径，只加载并注册自身依赖。React 与 Vue 适配层按平台拆成 desktop 与 mobile 两个命名空间。',
              'The package root registers every element; each component also has its own subpath that loads and registers only its dependencies. The React and Vue adapters expose desktop and mobile namespaces separately.',
            )}
          </p>
          <CodeBlock
            label="entries.ts"
            code={`import '@ui-kit/desktop';                 // 全部 73 个 d-* 元素 + 自动 token
import '@ui-kit/desktop/button';          // 只注册 d-button
import '@ui-kit/desktop/without-tokens';  // 全部元素，不自动注入 token
import '@ui-kit/mobile/picker';           // 只注册 m-picker

import { DInput, DButton } from '@ui-kit/react';
import { DInput as VInput } from '@ui-kit/vue';`}
          />
          <ul className="check-list">
            <li>{t('子路径名称等于组件文件名，例如 ./table、./sheet、./search-field。', 'Subpath names match the component file name, such as ./table, ./sheet, ./search-field.')}</li>
            <li>{t('全量入口约 82 KB gzip（含 Lit 与自动 token）；单组件应用约 12.9 KB，其中组件自身约 1.5 KB。', 'The full entry is about 82 KB gzip including Lit and auto tokens; a single-component app is about 12.9 KB, with roughly 1.5 KB of component code.')}</li>
            <li>{t('适配层从 @ui-kit/react-v2 / @ui-kit/vue-v2 区分开，旧的 ui-* 封装只保留在带 -v2 的包里。', 'The adapters are distinct from @ui-kit/react-v2 / @ui-kit/vue-v2; the legacy ui-* wrappers live only in the -v2 packages.')}</li>
          </ul>
        </section>

        <section id="tokens" className="doc-section">
          <h2>{t('样式与 token', 'Styles and tokens')}</h2>
          <p>
            {t(
              '导入组件包时会自动插入一份 token 变量样式，重复导入只注入一次；Node 与 SSR 环境下不执行，也不会报错。需要自己控制时有两种关闭方式。',
              'Importing a component package injects the token variables once, and repeat imports are no-ops. Nothing runs in Node or SSR, so the import never throws. Two ways to opt out:',
            )}
          </p>
          <CodeBlock
            label="tokens.ts"
            code={`// 方式一：使用 without-tokens 入口
import '@ui-kit/desktop/without-tokens';
import '@ui-kit/tokens/tokens.css';
import '@ui-kit/tokens/base.css';    // 可选但推荐

// 方式二：在应用脚本之前的内联脚本里关闭
// <script>globalThis.__UI_KIT_NO_AUTO_TOKENS__ = true;</script>`}
          />
          <p>
            {t(
              'base.css 只设置 box-sizing、body 背景/字体/颜色和 :focus-visible 基线，不带 !important，可以和现有全局样式共存。组件内部通过 CSS 变量、::part() 与组件级变量（如 --d-table-height）定制。',
              'base.css only sets box-sizing, body background/type/color and a :focus-visible baseline. It uses no !important and coexists with existing global styles. Customize components through CSS variables, ::part() and component-level variables such as --d-table-height.',
            )}
          </p>
          <CodeBlock
            label="theme.css"
            code={`.brand-table {
  --d-table-height: 520px;
}
.brand-table::part(wrap) {
  border-radius: var(--ui-radius-lg);
}
:root { --ui-color-primary: #5b4bdc; }`}
          />
          <p className="note">
            {t(
              '焦点基线注意：baseStyles 里的 :focus-visible 特异性是 (0,1,0)，高于 input { outline: none } 这类元素选择器 (0,0,1)。只改元素选择器不会生效，圆角容器里会多出方角 outline + 4px 阴影。要移除内层焦点框，必须在 :focus-visible 上同时重置 outline 和 box-shadow，再由容器 .field:focus-within 提供圆角焦点环。',
              'Focus baseline: the shared :focus-visible rule has specificity (0,1,0), which outranks bare element selectors such as input { outline: none } at (0,0,1). An element-only override does not win and leaves a square outline plus 4px shadow inside a rounded field. Reset both outline and box-shadow on :focus-visible, then let the rounded container’s .field:focus-within draw the focus ring.',
            )}
          </p>
          <CodeBlock
            label="focus.css"
            code={`.field:focus-within {
  box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
}
input:focus-visible {
  outline: none;
  box-shadow: none;
}`}
          />
        </section>

        <section id="vanilla" className="doc-section">
          <h2>{t('原生 HTML', 'Vanilla HTML')}</h2>
          <p>
            {t(
              '不需要构建框架的页面可以直接引用元素，事件名与 detail 结构见下方事件表。',
              'Pages without a framework can use the elements directly. Event names and detail shapes are in the table below.',
            )}
          </p>
          <CodeBlock label="index.html" code={vanillaCode} />
        </section>

        <section id="react" className="doc-section">
          <h2>React</h2>
          <p>
            {t(
              '适配层同时支持 React 18 与 19：boolean 属性写成 property，对象与数组不会变成字符串，自定义事件映射为 onDInput / onDChange 等驼峰属性。',
              'The adapter supports React 18 and 19: boolean props are written as properties, objects and arrays are never stringified, and custom events map to camelCase props such as onDInput / onDChange.',
            )}
          </p>
          <CodeBlock label="SettingsForm.tsx" code={reactCode} />
          <p className="note">
            {t(
              '每个组件一个导出，类型来自元素本身；只引用单个组件时可用 @ui-kit/react/desktop/input 这类子路径。',
              'Each component has its own export typed from the element. Import @ui-kit/react/desktop/input to pull a single component.',
            )}
          </p>
        </section>

        <section id="vue" className="doc-section">
          <h2>Vue 3</h2>
          <p>
            {t(
              '在 Vite 里把 d-* 与 m-* 标记为自定义元素，适配层组件支持 v-model（内部监听组件真实事件）。',
              'Mark d-* and m-* as custom elements in Vite; the adapter components support v-model by listening to the real element events.',
            )}
          </p>
          <CodeBlock label="vite.config.ts" code={viteVueCode} />
          <CodeBlock label="SettingsForm.vue" code={vueCode} />
          <p className="note">
            {t(
              'v-model 覆盖 input、switch、select、checkbox、slider、picker 等带 value 或 checked 属性的组件；其余组件仍可直接使用标签或适配层组件。',
              'v-model covers input, switch, select, checkbox, slider, picker and other components with a value or checked property. Other components still work as tags or adapter components.',
            )}
          </p>
        </section>

        <section id="events" className="doc-section">
          <h2>{t('事件表', 'Event table')}</h2>
          <p>
            {t(
              '规则：d-* 组件只发 d-* 事件，m-* 组件只发 m-* 事件。移动端旧事件名保留一个版本作为兼容别名，并输出一次弃用警告。',
              'Rule: d-* components emit d-* events, m-* components emit m-* events. Legacy mobile names stay for one release as aliases and log a deprecation warning once.',
            )}
          </p>
          <div className="guide-filters">
            <select value={pkg} onChange={(event) => setPkg(event.target.value)} aria-label={t('筛选包', 'Filter package')}>
              <option value="all">{t('全部包', 'All packages')}</option>
              <option value="@ui-kit/desktop">@ui-kit/desktop</option>
              <option value="@ui-kit/mobile">@ui-kit/mobile</option>
            </select>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('搜索元素或事件', 'Search element or event')}
              aria-label={t('搜索事件', 'Search events')}
            />
            <span className="guide-count">{rows.length} / {eventRows.length}</span>
          </div>
          <div className="event-table-scroll">
            <table className="props-table event-table">
              <thead>
                <tr>
                  <th>{t('元素', 'Element')}</th>
                  <th>{t('事件', 'Event')}</th>
                  <th>{t('兼容别名', 'Alias')}</th>
                  <th>event.detail</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={`${row.tag}-${row.event}`}>
                    <td><code>{row.tag}</code></td>
                    <td><code>{row.event}</code></td>
                    <td>{row.legacy ? <code>{row.legacy}</code> : '—'}</td>
                    <td><code>{row.detail}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="limits" className="doc-section">
          <h2>{t('已知限制', 'Known limits')}</h2>
          <ul className="check-list">
            <li>{t('构建目标为 ES2022，需要 Custom Elements、Shadow DOM 与 color-mix()，不内置 polyfill。', 'Built for ES2022 and relies on Custom Elements, Shadow DOM and color-mix(); no polyfills are bundled.')}</li>
            <li>{t('SSR 只输出宿主标签，组件内部结构在客户端升级后出现。', 'SSR renders only the host tags; shadow content appears after the client upgrades the elements.')}</li>
            <li>{t('事件通过 addEventListener 或适配层的 onD* 属性接收，不使用 React 的原生 on* 映射。', 'Listen with addEventListener or the adapter onD* props; native React on* mapping is not used.')}</li>
            <li>{t('移动端组件必须从 @ui-kit/mobile 引入，桌面包不会注册 m-*。', 'Mobile components must come from @ui-kit/mobile; the desktop package never registers m-*.')}</li>
          </ul>
        </section>
      </article>
    </DocsShell>
  );
}

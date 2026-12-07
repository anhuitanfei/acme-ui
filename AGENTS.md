# AGENTS.md — Acme UI Kit

面向编码助手的硬约束。写代码前先读本文件；查组件先读 `components.manifest.json` 或 `apps/docs/public/llms-full.txt`，不要凭印象猜 props。

## 这是什么

双平台 Web Components 组件库，Lit 3 实现，原生自定义元素，无框架运行时依赖。

| 包 | 负责 | 标签 |
| --- | --- | --- |
| `@ui-kit/desktop` | 桌面外壳、表格、表单、导航、浮层（71 个入口） | `d-*` |
| `@ui-kit/mobile` | iOS 风格导航栏、标签栏、列表、Picker、Sheet（29 个入口） | `m-*` |
| `@ui-kit/tokens` | CSS 变量、`base.css`、自动注入 | — |
| `@ui-kit/react` | React 18/19 适配层（可选） | `DButton`、`MInput` |
| `@ui-kit/vue` | Vue 3 适配层、`isCustomElement`、`v-model`（可选） | `DButton`、`MInput` |

不要用 `@ui-kit/react-v2` / `@ui-kit/vue-v2` 写新代码，它们只服务旧版标签。

## 安装与入口

本地 tarball（仓库 `release-v5.2/`，两个组件包都会带 `@ui-kit/tokens`）：

```bash
npm i ./release-v5.2/ui-kit-tokens-0.2.0.tgz \
      ./release-v5.2/ui-kit-desktop-0.2.0.tgz \
      ./release-v5.2/ui-kit-mobile-0.2.0.tgz
# React / Vue 适配层按需追加
npm i ./release-v5.2/ui-kit-react-0.2.0.tgz   # 或 ui-kit-vue-0.2.0.tgz
```

按需入口优先；导入即注册，并自动注入 token 变量：

```js
import '@ui-kit/desktop/button';   // 只注册 d-button
import '@ui-kit/desktop/input';    // 只注册 d-input
import '@ui-kit/mobile/picker';    // 只注册 m-picker
import '@ui-kit/desktop';          // 全量，体积最大
```

需要自己控制 token 时才用 `@ui-kit/desktop/without-tokens` + `@ui-kit/tokens/tokens.css`。
`@ui-kit/tokens/base.css` 可选但推荐：box-sizing、body 字体/背景、`:focus-visible`。

## 属性：property 还是 attribute

- 数组、对象、数字、布尔一律走 **property**：`el.columns = [...]`；模板里 `.columns=${columns}`（Lit/原生）、`:columns="columns"`（Vue）、`columns={columns}`（React）。
- 字符串可以走 attribute：`label="Email"`、`variant="primary"`。
- 布尔属性只在 true 时书写：`<d-button disabled>`；**不要写 `checked="false"`**，字符串 `"false"` 是真值。
- 属性名在 HTML 用 kebab-case（`empty-title`），JS property 用 camelCase（`emptyTitle`）。

## 事件

- 桌面组件发 `d-*`，移动组件发 `m-*`；都由 `emit` 派发，`bubbles: true, composed: true`。
- 监听：`el.addEventListener('d-input', (e) => e.detail.value)`；React `onDInput` / `onDChange`，Vue `@d-input`。
- 移动端旧 `d-*` 事件（如 `d-confirm`）只是 deprecated 别名，新代码用 `m-confirm`。
- detail 结构以源码为准，例如：`d-input → { value: string }`、`d-change`（switch）`→ { checked: boolean }`、`m-confirm`（picker）`→ { value: string[] }`。
- 完整事件表：`docs/EVENTS.md`。

## 常见错误

1. 把 `columns` / `rows` 写成 attribute —— 会变成字符串，表格空白。
2. `checked="false"`、`disabled="false"` —— 布尔属性存在即为真。
3. 移动端监听 `d-confirm` —— 能用但已废弃，改用 `m-confirm`。
4. Vue 里不配置 `isCustomElement` —— 控制台报 unknown custom element；用 `uiKitVueConfig` 或 `uiKitVuePlugin`。
5. 同时导入组件包和 `tokens.css` —— token 会重复；除非显式用了 `without-tokens`。
6. 用媒体查询把 `d-*` 缩成移动布局 —— 移动端请直接用 `m-*`。
7. 给 `d-button` 找 `d-click` —— 它没有自定义 click；监听原生 `click` 即可。

## 硬规则

- **先查清单再写代码**：`components.manifest.json`（83 个组件，props/events/slots/since）→ 找不到就不要用。
- 不新增、不猜测组件名、属性或事件；清单里没有就是没有。
- 不自己实现按钮、输入框、弹层等基础组件，先用库里的。
- 桌面代码只用 `d-*` 与 `@ui-kit/desktop`，移动代码只用 `m-*` 与 `@ui-kit/mobile`，不要互相替代。
- 按需导入子路径，不要为了一个按钮 import 整包。
- **焦点样式不要靠低特异性覆盖**：`baseStyles` 的 `:focus-visible` 特异性是 `(0,1,0)`，会压过组件里 `input { outline: none }` 这类 `(0,0,1)` 规则，圆角容器里就会出现方角 outline + 4px 阴影。要移除内层焦点框，必须写 `input:focus-visible { outline: none; box-shadow: none }`，把可见焦点环交给容器的 `.field:focus-within`；只改元素选择器无效。
- 保持可访问性：标签、键盘、`disabled`、焦点样式都走组件内置行为，不要用 `opacity` 模拟禁用。

## 最小正确示例

原生（≤15 行）：

```html
<script type="module">
  import '@ui-kit/desktop/input';
  import '@ui-kit/desktop/button';
  document.querySelector('d-input')
    .addEventListener('d-input', (e) => console.log(e.detail.value));
</script>
<d-input label="Email" placeholder="you@example.com" clearable></d-input>
<d-button variant="primary">Save</d-button>
```

React（≤15 行）：

```tsx
import { useState } from 'react';
import { DInput, DButton } from '@ui-kit/react';

export function SaveForm() {
  const [email, setEmail] = useState('');
  return (
    <>
      <DInput label="Email" value={email} clearable onDInput={(e) => setEmail(e.detail.value)} />
      <DButton variant="primary" onClick={() => console.log(email)}>Save</DButton>
    </>
  );
}
```

Vue 3（≤15 行，Vite 需 `uiKitVueConfig`）：

```vue
<script setup>
import { ref } from 'vue';
import { DInput, DSwitch } from '@ui-kit/vue';
const email = ref('');
const enabled = ref(false);
</script>
<template>
  <DInput v-model="email" label="Email" clearable />
  <DSwitch v-model="enabled" label="Enabled" />
</template>
```

更多：`docs/AI-USAGE.md`、`apps/docs/public/llms.txt`、文档站 `/#/guide`。

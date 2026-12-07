# Acme UI v5.2 — 接入修复

v5.2 只做接入层修复，不重写组件。六个问题逐条对应下面六节，每节包含改法与迁移提示。所有数字来自本仓库实测（Node 22 / Chromium / Vite 6 / esbuild）。

## 1. 按需入口

**问题**：`exports` 只有 `"."`，导入包根会注册全部元素，无法 tree-shake。

**改法**
- `packages/desktop` 与 `packages/mobile` 改为多入口 Rollup 构建：`entries/index.ts`、`entries/without-tokens.ts`、每个组件文件一个 `entries/<name>.ts`，由 `scripts/generate-package-entries.mjs` 生成，构建前自动运行。
- `package.json` 的 `exports` 由同一脚本同步：`"."`、`"./without-tokens"`、`"./<component>"`（desktop 71 个子路径 / mobile 29 个子路径）、`"./package.json"`。每个子路径的 `types` 指向 `dist/types/components/<name>.d.ts`。
- 子路径入口只 `export *` 对应组件模块，Lit 仍为外部依赖，多个子路径共享运行时。

**实测（Vite 生产构建）**
| 入口 | raw | gzip |
| --- | --- | --- |
| `@ui-kit/desktop`（全量） | 454,472 B | 82,567 B |
| `@ui-kit/desktop/button`（单个 + Lit + 自动 token） | 55,951 B | 13,360 B |
| `dist/chunks/button-*.js`（组件自身） | 4.7 kB | 1,498 B |

浏览器实测：只导入 `@ui-kit/desktop/button` 时 `customElements.get('d-button')` 为真，`d-input`、`d-table` 均未注册（见 `verify/v5.2` 的 `subpath` 检查）。

**迁移**：包根行为不变；要减小体积，把 `import '@ui-kit/desktop'` 换成具体子路径。

## 2. tokens 自动兜底

**问题**：组件内 1646 处 `var(--ui-*)` 全部没有 fallback，用户必须手动引 `tokens.css`。

**改法**
- `@ui-kit/tokens` 新增 `./auto`：导入时把 `tokens.css` 注入 `<style id="ui-kit-tokens">`。重复导入由 `#ui-kit-tokens` 与 `globalThis.__UI_KIT_TOKENS_INJECTED__` 双重去重。
- `typeof document === 'undefined'` 时直接跳过，Node / SSR 下 import 不报错，也不注入。
- 每个组件子入口与包根入口都先 `import '@ui-kit/tokens/auto'`；`@ui-kit/desktop/without-tokens` / `@ui-kit/mobile/without-tokens` 不做这一步。
- 两个关闭开关：`globalThis.__UI_KIT_NO_AUTO_TOKENS__ = true`（需在应用脚本前设置），或改用 `without-tokens` 入口。另提供 `removeAutoTokens()` / `injectAutoTokens()` 便于测试。
- `@ui-kit/tokens` 增加 `sideEffects: ["./dist/auto.js"]`，避免被错误 tree-shake。

**迁移**：可以删除 `import '@ui-kit/tokens/tokens.css'`；想保持显式控制就改用 `without-tokens` 入口。SSR 页面若需要首屏就有变量，请在 HTML 里直接引用 `@ui-kit/tokens/tokens.css`。

## 3. 基础样式 base.css

**问题**：库没有提供文档级默认样式，用户要自己抄 box-sizing / body 规则。

**改法**：新增 `packages/tokens/src/base.css`，构建时复制到 `dist/base.css`，exports 增加 `"./base.css"`。内容只有：
- `*` / `::before` / `::after` 的 `box-sizing: border-box`
- `html` 的 `text-size-adjust`
- `body` 的 margin、背景、字体、字号、行高、抗锯齿
- `:focus-visible` 的 2px 主色轮廓

不使用 `!important`，不覆盖组件内部样式。取值与文档站 `apps/docs/src/styles.css:3-20` 一致，两者同时存在不会互相改变结果（文档站新增的接入页直接复用了这套基线）。README / 文档站标注为「可选但推荐」。

**迁移**：`import '@ui-kit/tokens/base.css'` 即可，已有全局 reset 的项目可以不加。

## 4. React 适配层

**问题**：`@ui-kit/react` 是 v2 `ui-*` 兼容层，不能用于 `d-*` / `m-*`；直接用标签时 boolean 与复杂属性容易被字符串化。

**改法**
- 旧的 v2 适配层改名：`packages/react` → `packages/react-v2`（包名 `@ui-kit/react-v2`），`packages/vue` → `packages/vue-v2`（`@ui-kit/vue-v2`），文档站示例同步改名。
- 新建 `@ui-kit/react`：
  - `scripts/generate-adapters.mjs` 扫描组件源码，生成 `src/desktop/<name>.tsx` 与 `src/mobile/<name>.tsx`，每个组件一个文件、一个 `.d.ts`；导出名为 `DButton`、`MInput`。
  - props 类型直接来自元素类（`UiElementProps<DButton>`），boolean / 数组 / 对象一律通过 `element[key] = value` 赋值，不再走属性字符串。
  - 事件属性 `onDInput` / `onDChange` / `onMConfirm` 在 effect 中转换为真实的 `d-input` / `d-change` / `m-confirm` 监听器，React 18 与 19 行为一致；同时保留 `onClick` 等原生事件。
  - 服务端渲染只输出宿主标签与可序列化属性，布尔 false 不写属性，避免 `checked="false"` 陷阱。
  - 子路径：`@ui-kit/react/desktop/button`、`@ui-kit/react/mobile/picker`，同时提供 `./desktop`、`./mobile` 聚合入口。
- 每个生成文件带 `import '@ui-kit/desktop/<name>'` 副作用，导入适配层组件即完成注册。

**实测**：React 18.3.1 与 React 19 两个独立工程（`verify/v5.2/react18`、`react19`）通过：输入事件、开关、表格、`m-picker`、外部状态回写、控制台零错误。

**迁移**：把 `@ui-kit/react` 的 v2 `ui-*` 导入改为 `@ui-kit/react-v2`；新代码用 `@ui-kit/react`。

## 5. Vue 适配层

**问题**：Vue 3 需要手工配置 `isCustomElement`，且没有 `v-model`。

**改法**
- 新建 `@ui-kit/vue`：
  - `uiKitVueConfig` 直接传给 `@vitejs/plugin-vue` 的 `template.compilerOptions`；`uiKitVuePlugin` 供运行时编译使用；两者都基于 `isCustomElement`。
  - 同 React 一样按组件生成 `src/desktop/<name>.ts`、`src/mobile/<name>.ts`，导出 `DInput` / `MInput` 等。
  - 对同时声明 `value` / `checked` 属性且有对应事件的组件生成 `v-model`：`modelValue` 写入元素 property，监听真实事件回传 `update:modelValue`。覆盖 input、switch、select、checkbox、radio、slider、picker、segmented、cascader、date-picker、stepper 等。
  - 对象属性与布尔属性同样走 property；模板里仍可直接写 `<d-input>`。
- 子路径与 React 对齐：`@ui-kit/vue/desktop/input`、`@ui-kit/vue/mobile/picker`。

**实测**：Vue 3.5 工程（`verify/v5.2/vue3`）使用 `v-model` 完成输入、开关、`m-picker` 选择，外部赋值能同步回元素，控制台零错误。

**迁移**：旧的 `@ui-kit/vue` v2 导入改为 `@ui-kit/vue-v2`。

## 6. 事件名统一

**问题**：`m-picker` 等移动组件发出 `d-change` / `d-confirm` / `d-cancel`，与 `m-*` 前缀不一致。

**改法**
- `packages/mobile/src/internal/base.ts` 统一处理：`MobileElement.emit()` 遇到 `d-*` 时先发对应的 `m-*` 事件，再发旧 `d-*` 事件作为兼容别名，并按事件名只警告一次（可用 `globalThis.__UI_KIT_SILENCE_DEPRECATIONS__` 关闭）。
- `m-notice-bar` 的 `d-close` 直接 `CustomEvent` 也改为同时发 `m-close` 与 `d-close`。
- `scripts/generate-adapters.mjs` 扫描所有 `this.emit(...)` 与 `new CustomEvent(...)`，生成：
  - `docs/EVENTS.md`：108 行完整事件表（元素 / 事件 / 兼容别名 / `event.detail`）
  - `apps/docs/src/data/events.generated.ts`：文档站「接入」页可筛选的事件表

**迁移**：移动端监听器从 `d-change` 改为 `m-change` 等；旧事件名仍会触发一次版本周期，可直接删除兼容代码。

## 验证结果

- 三个独立工程（React 18 / React 19 / Vue 3）`npm i` 本地 tarball 后生产构建 + Playwright 断言全部通过，截图见 `docs-screenshots/v5.2/{react18,react19,vue3}.png`。
- Node 22 SSR：`import '@ui-kit/desktop'`、`'@ui-kit/mobile'`、React 适配层与 `react-dom/server` 均不报错，输出宿主标签，不注入样式。
- 子路径注册：只导入 `@ui-kit/desktop/button` 时仅注册 `d-button`，自动 token 恰好注入一次。
- 文档站 `pnpm build:docs` 通过；`scripts/acceptance-all-pages.mjs` 83 个页面 0 失败 0 控制台错误；`scripts/acceptance-interactions.mjs` 交互断言全部通过。
- `pnpm typecheck`、`pnpm build` 通过。
- 已知既有问题：`scripts/verify-v51.mjs` 的对比度检查在「全部组件」页对 9px 说明文字「下拉刷新」报 1 处低对比度（该内联样式在 v5.1 已存在，本次未改动该页面）。

## 包版本

`@ui-kit/tokens`、`@ui-kit/desktop`、`@ui-kit/mobile`、`@ui-kit/react`、`@ui-kit/vue` 均升级到 `0.2.0`；旧适配层为 `@ui-kit/react-v2@0.2.0`、`@ui-kit/vue-v2@0.2.0`。

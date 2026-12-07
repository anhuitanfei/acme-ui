# Acme UI Kit v5 — 两套原生设计语言，对齐 Apple HIG

面向桌面与移动端分别设计的组件库。v5 按 Apple Human Interface Guidelines 重做移动端核心组件与场景页，并同步校准桌面端受影响的字号、对比度、分隔线与焦点样式。二者共享 Design Tokens、可访问性底线与 Web Components 运行时，但拥有独立的布局、密度、控件尺寸与交互方式：**没有“放大版手机”，也没有缩小的桌面端**。

- 组件层：**Lit 3 + TypeScript + 原生 Custom Elements（ESM）**
- 设计层：**Design Tokens（JSON 源）→ CSS 变量**，亮 / 暗双主题
- 平台层：`@ui-kit/desktop`（`d-*`）与 `@ui-kit/mobile`（`m-*`）两个独立包
- 文档层：**React 19 + Vite + TypeScript 自建文档站**，含 390×844 真机框与三个 iOS 场景页
- 工程层：**Vite Library Mode + pnpm workspace**
- 验证层：**Playwright 242 项断言**、18 张截图、12–15 秒交互录屏

---

## 1. 快速开始

```bash
cd /data/shared/ui-kit

pnpm install
pnpm -r build          # tokens → desktop / mobile → react / vue → docs
pnpm typecheck         # 所有包 + 文档站 + demo
pnpm docs              # 文档站开发服务器（Vite，默认 5173）
pnpm build:docs        # 文档站静态构建 → apps/docs/dist
pnpm docs:preview      # 构建并本地预览静态文档站
pnpm verify:docs       # 构建文档站 + 运行 45 项 v3 Playwright 检查
pnpm verify:v4         # 重建组件包与文档站 + 运行 167 项 v4 验收检查
pnpm verify:v5         # 重建组件包与文档站 + 运行 242 项 v5 HIG 验收检查
```

环境：Node.js >= 20（验证环境 Node 22）、pnpm 12、现代浏览器（Custom Elements、`color-mix()`、`backdrop-filter`、`<dialog>`）。

验证脚本使用 `/usr/bin/chromium` 与全局 Playwright；可通过
`CHROMIUM_PATH`、`PLAYWRIGHT_MODULE` 覆盖。

---

## 2. 选择哪个包

| 场景 | 安装 | 说明 |
| --- | --- | --- |
| 桌面 Web 应用 / 后台工具 | `@ui-kit/tokens` + `@ui-kit/desktop` | 248px 侧栏、52px 工具栏、44px 表格行、320px 检查器 |
| 移动 Web / H5 应用 | `@ui-kit/tokens` + `@ui-kit/mobile` | 44pt 导航、49pt 标签栏、44/60pt 列表、底部 Sheet |
| 同时覆盖桌面与移动 | 两个平台包都安装 | **按页面或路由选择语言**，不要让同一组件随视口变形 |
| React 18 / 19 | `@ui-kit/react`（可选） | 属性按 property 写入，事件为 `onDInput` / `onDChange`；也可直接用 `d-*` / `m-*` 标签 |
| Vue 3 | `@ui-kit/vue`（可选） | `uiKitVueConfig` 注册自定义元素，适配层组件支持 `v-model`；也可直接用标签 |
| 旧版 v2 `ui-*` | `@ui-kit/react-v2` / `@ui-kit/vue-v2` | 仅兼容层，不再与 v5 适配层共用包名 |

核心原则：**先判断这是桌面任务还是移动任务，再选包**。桌面是信息密集的工具语言；移动是单手、触控、内容优先的语言。二者可以共存在同一产品中，但不应互相缩放。

v5.2 起导入组件包会自动注入 token 变量；需要自行控制时用 `@ui-kit/desktop/without-tokens` 并显式引入 `@ui-kit/tokens/tokens.css`。每个组件也有独立子路径（如 `@ui-kit/desktop/button`），只注册自身依赖。

```html
<!-- 桌面 -->
<script type="module">
  import '@ui-kit/desktop/button';
</script>
<d-button variant="primary">New project</d-button>

<!-- 移动 -->
<script type="module">
  import '@ui-kit/mobile';
</script>
<m-button variant="primary" block>开始阅读</m-button>
```

---

## 3. 目录结构

```text
ui-kit/
├── packages/
│   ├── tokens/                 # v5 字体阶梯、语义色、分隔线、移动布局
│   │   ├── src/tokens.json
│   │   └── scripts/build.mjs   # JSON → tokens.css + JS / d.ts
│   ├── core/                   # v2 ui-* 组件、i18n 与主题工具（兼容保留）
│   ├── desktop/                # @ui-kit/desktop · d-* · 37 个桌面组件
│   ├── mobile/                 # @ui-kit/mobile  · m-* · 23 个移动组件
│   ├── react/                  # v2 ui-* React 适配层（兼容保留）
│   └── vue/                    # v2 ui-* Vue 适配层（兼容保留）
├── apps/docs/
│   ├── src/                    # 自建文档站（React + Vite + TS），含 iOS 场景页
│   └── dist/                   # 静态构建产物
├── scripts/
│   ├── serve-docs.mjs          # 文档站静态服务器
│   ├── verify-docs.mjs         # v3 文档站检查（45 项，保留）
│   ├── verify-v4.mjs           # v4 验收：167 项检查 + 截图 + 录屏
│   └── verify-v5.mjs           # v5 HIG 验收：242 项检查 + 截图 + 录屏
├── docs-screenshots/v5/        # v5 验收截图与交互录屏
├── demo/                       # v2 静态演示（保留，不是主交付）
└── README.md
```

---

## 4. 两套设计语言

### 共享底线

- 系统字体栈，不加载网络字体：
  `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`
- 字重最高 600，不使用 700；标题使用 Regular，只有 Headline / 强调行使用 Semibold。
- 全站 1px 发丝线：亮色 `rgba(60,60,67,.29)`，暗色 `rgba(84,84,88,.60)`；不透明描边用于表头与控件边界。
- 标签对比度：亮色 `rgba(0,0,0,.9)`，暗色 `rgba(255,255,255,.92)`；次级文字亮色 `#6E6E73`（5.07:1），13–15px 不使用 `#86868B`。
- 图标为内联 SVG，24 网格、1.5 描边、圆头圆角，不使用 emoji。
- 动效 120 / 180 / 240 / 320ms，`cubic-bezier(0.2, 0.8, 0.2, 1)`；按压缩短到 100ms；`prefers-reduced-motion` 下关闭位移、缩放、延迟与滚动平滑。

### 桌面语言

- 布局：248px 侧栏（收起 72px）+ 内容 + 可切换 320px 检查器。
- 顶栏：52px，标题、搜索、操作、头像共用一条发丝线。
- 控件：28–32px 高，圆角 10–12px，控件间距 8px 起。
- 数据：Table 44px 行高、粘性表头、11px 大写表头、无斑马纹、悬停 `fill-4`、可调列宽、批量条。
- 浮层：Dialog / 右侧 Sheet / Toast / Tooltip / 右键菜单 / 640px 命令面板。
- 键盘：⌘K 面板支持分组、方向键、Enter、Esc；右键菜单支持键盘巡游。
- 焦点：`focus-visible` 2px 强调色轮廓 + 4px 20% 外环；表格行使用内嵌 4px 环，避免裁切。
- 动效克制：只做 1px 上浮、柔和阴影、160ms 行内操作淡入，不做弹跳。

### 移动语言（iOS Large）

- 类型：Large Title 34/41 Regular、Title1 28/34、Title2 22/28、Title3 20/25、Headline 17/22 Semibold、Body 17/22、Callout 16/21、Subhead 15/20、Footnote 13/18、Caption1 12/16、Caption2 11/13；最小 11pt。
- 触控：所有可点区域至少 44×44；页面边距 16px；NavBar 44、TabBar 49 + 安全区。
- 导航：44pt NavBar + 34pt 大标题，滚动 52px 后收起；返回按钮 44×44；右侧最多两个操作。
- 标签栏：图标 25、标签 11/13 Medium，玻璃底 + 降低透明度回退。
- 列表：ListCell 44（带副标题 60），图标 29 圆角 7，标题 17，副标题 15 次级，值 17 次级，chevron 8×13；整行按压 6%，分隔线内缩至文字起点（有图标 64、无图标 16）。
- 分组表单：页面 / 分组底 `#F2F2F7`，卡片 `#FFFFFF`，嵌套 `#EFEFF4`；Section header 13 大写次级、footer 13；单字段 inset 行、多字段卡片圆角 10、字段间距 32。
- 输入：44 高、16 内边距；仅键盘 / 精确指针显示 2px 强调内描边，触控不出现桌面焦点环；错误 1px 红描边 + 13px 提示 + 图标预留高度；禁用 40%。
- 开关：视觉 51×31，命中区 44×44，滑块 27 带阴影；按压拉长 8%；降低动态效果时关闭位移动画。
- 浮层：Sheet 圆角 12、grabber 36×5 `#C7C7CC`、medium / large 两档、下滑关闭、40% scrim；ActionSheet 圆角 14、危险项置顶红色、取消独立；>6 项改用 Sheet。
- 反馈：Alert 270 宽、圆角 14、按钮 44；Toast 顶部 / 底部、圆角 12、避让安全区、最多 3 条。

### 文档站语言（v5）

- 移动预览固定 390×844、圆角 44，含 47px 状态栏（时间 / 信号 / 电池 SVG）、34px Home Indicator、页面底色与安全区。
- 三个真实场景页：**iOS 表单**（分组表单、输入、开关、日期）、**设置页**（分组列表、开关、chevron）、**列表**（分组列表、分段控件），均支持亮暗与中英。
- 顶栏 56px：Logo、版本、搜索框（⌘K）、主题、语言、GitHub；底部一条发丝线。
- 左栏分组标题 11px 大写 +0.06em，条目 34px；选中态 8% 强调底色 + 2px 左指示条；滚动跟随、可折叠。
- 组件详情：面包屑 → 标题 / 描述 / 状态 → 预览工具栏（1440 / 390、亮暗、中英、重置、新窗口）→ 变体 Tabs → 代码 → 属性 → 可访问性 → 上下页。
- ⌘K：全屏遮罩 + 640px 玻璃面板，按页面 / 组件 / 属性分组；方向键、Enter、Esc、输入过滤、匹配高亮、空状态、最近项。
- 移动端：抽屉导航、全屏搜索、预览工具栏换行，无横向溢出。

---

## 5. Tokens v5

源文件：`packages/tokens/src/tokens.json`。构建后通过 `[data-theme="light"]` / `[data-theme="dark"]` 切换。

| 类别 | 关键值 |
| --- | --- |
| 移动字体阶梯 | Large Title 34/41 · +0.012em；Title1 28/34；Title2 22/28；Title3 20/25；Headline 17/22 600；Body 17/22 · −0.026em；Callout 16/21；Subhead 15/20；Footnote 13/18；Caption1 12/16；Caption2 11/13 |
| 桌面字体 | 控件正文 15/22（密集）；表格正文 13/18；表头 11/13 大写；标题层级与移动端共享 token |
| 亮色背景 | 页面 / 分组 `#F2F2F7`；卡片 / 行 `#FFFFFF`；嵌套 `#EFEFF4` |
| 暗色背景 | 页面 `#000000`；卡片 / 行 `#1C1C1E`；嵌套 / 浮起 `#2C2C2E` |
| 文字 | 标签 `rgba(0,0,0,.9)` / `rgba(255,255,255,.92)`；次级 `#6E6E73` / `#A1A1A6` |
| 分隔线 | `rgba(60,60,67,.29)` / `rgba(84,84,88,.60)`；不透明表头描边单独 token |
| 强调色 | 亮 `#0071E3`；暗 `#0A84FF`；暗色主按钮文字 `#000000` |
| 状态色 | 成功 `#34C759` / `#30D158`；警告 `#FF9500` / `#FF9F0A`；危险 `#FF3B30` / `#FF453A` |
| 圆角 | 列表卡片 / Sheet 10–12；ActionSheet / Alert 14；控件 10–12 |
| 间距 | 4pt 节奏；页面边距 16；分组间距 32；表单多字段间距 32 |
| 布局 | 移动框 390×844、导航 44、标签栏 49、列表 44 / 60；桌面侧栏 248 / 72、工具栏 52、行 44 |
| 动效 | 悬停 120；浮层 180；常规 240；强调 320；标准曲线 + 强调曲线 |
| 焦点 | 桌面 `focus-visible` 2px + 4px 20% 外环；移动仅键盘 / 精确指针出现 2px 内描边 |
| 文档 | 内容 760px；左侧导航 240px；右侧 TOC 200px |

常用变量：

```css
--ui-color-bg
--ui-color-surface
--ui-color-surface-muted
--ui-color-text
--ui-color-text-muted
--ui-color-border
--ui-color-primary
--ui-text-display
--ui-text-body
--ui-radius-card
--ui-shadow-3
--ui-duration-base
--ui-ease-standard
--ui-layout-desktop-sidebar
--ui-layout-mobile-tabbar
```

---

## 6. HIG 对齐说明

v5 的所有移动端尺寸、字号、行高、颜色与对比度均取自 Apple HIG（iOS Large）或由其派生，并已写入 token，而不是在组件里散落硬编码。核对依据：`/data/shared/apple-design-skill-notes.md` 与 `/data/shared/apple-design-skill/references/hig/`。

### 字体与字距

| 样式 | 字号 / 行高 | 字重 | 用途 |
| --- | --- | --- | --- |
| Large Title | 34 / 41 | 400 | NavBar 大标题 |
| Title1 / Title2 / Title3 | 28 / 34 · 22 / 28 · 20 / 25 | 400 | 页面与区块标题 |
| Headline | 17 / 22 | 600 | 行标题、弹层标题 |
| Body | 17 / 22 | 400 | 移动正文、输入值、列表标题 |
| Callout / Subhead | 16 / 21 · 15 / 20 | 400 | 辅助正文、副标题 |
| Footnote / Caption1 / Caption2 | 13 / 18 · 12 / 16 · 11 / 13 | 400 / 500 | 说明、标签、Tab 标签 |

字距按字号线性插值：17pt 为 `−0.026em`，34pt 为 `+0.012em`，其余介于两者之间；11pt 为最小字号。桌面密集正文保留 15/22，表格正文 13/18，不分叉标题层级。

### 颜色与对比度

- 页面 / 分组底 `#F2F2F7`，卡片 / 行 `#FFFFFF`，嵌套 `#EFEFF4`；暗色为 `#000000 / #1C1C1E / #2C2C2E`。
- 主标签 `rgba(0,0,0,.9)` / `rgba(255,255,255,.92)`；次级 `#6E6E73` / `#A1A1A6`。
- 亮色次级文字 `#6E6E73` 对白底 **5.07:1**，满足 4.5:1；13–15px 不使用 `#86868B`。
- 分隔线 `rgba(60,60,67,.29)` / `rgba(84,84,88,.60)`；强调色 `#0071E3` / `#0A84FF`；暗色主按钮文字为黑色。
- 状态色：成功 `#34C759 / #30D158`，警告 `#FF9500 / #FF9F0A`，危险 `#FF3B30 / #FF453A`，信息使用强调色。

### 触控、列表与表单

- 所有可点目标 ≥44×44；Switch 视觉 51×31、命中区 44×44；TabBar 49 + 安全区。
- ListCell 44（副标题 60），图标 29 圆角 7，标题 17，副标题 15 次级，值 17 次级，chevron 8×13 三级标签色；整行按压 6%。
- 分隔线内缩到文字起点：有图标 64、无图标 16；最后一行隐藏。Section header 13 大写次级，footer 13。
- 分组表单：单字段 inset 行；多字段卡片圆角 10，字段间距 32；错误 1px 危险色 + 13px 提示 + 图标预留高度。
- 输入焦点只在键盘 / 精确指针（`hover:hover` + `pointer:fine`）显示 2px 强调内描边，触控不出现桌面焦点环。

### 浮层与反馈

- Sheet：圆角 12、grabber 36×5 `#C7C7CC`、medium / large 两档、下滑 30% 或 80px 关闭、40% scrim；降低动态效果时改为淡入。
- ActionSheet：圆角 14、危险项排在最前且红色、Cancel 独立分组；超过 6 项改用 Sheet，不滚动。
- DatePicker：底部面板、44px 行、选中日期药丸；Alert 270 宽、圆角 14、按钮 44、1px 发丝线；Toast 圆角 12、避让安全区、最多 3 条。

### 桌面同步

新增类型、对比度、分隔线 token 后，桌面控件仍保持 28–32px；`focus-visible` 统一为 2px 轮廓 + 4px 20% 外环；Table 行高 44、正文 13、表头 11 大写、分隔线 / 悬停 / 选中使用新 token；暗色主按钮文字改为黑色。移动端与桌面端语言独立，互不缩放。

---

## 7. 组件

共 **83 个组件页**：**17 个双平台、54 个桌面专属、12 个移动专属**（桌面包导出 70 个组件，移动包导出 29 个，含 List section 与 m-grid-item）。

| 类别 | 数量 | 组件 |
| --- | --- | --- |
| 常用 Essentials | 15 | Switch、Badge、Avatar、Alert、Progress、Result、Spin、Space、Flex、Grid、Divider、Tag、Avatar group、NoticeBar、Mobile grid |
| 表单 Forms | 19 | Input、Select、Checkbox、Radio、Search field、Search bar、Slider、Date picker、Upload、Rating、AutoComplete、InputNumber、Cascader、TreeSelect、ColorPicker、Mentions、Form、Picker、Stepper |
| 按钮 Buttons | 4 | Button、Segmented、Context menu、Dropdown |
| 框架 Frameworks | 4 | Sidebar、Toolbar、Nav bar、Tab bar |
| 导航 Navigation | 12 | Tabs、Pagination、Swipe action、Steps、Breadcrumbs、Tree、Menu、Anchor、BackTop、FloatButton、Affix、IndexBar |
| 容器 Containers | 10 | Dialog、Sheet、Toast、Tooltip、Action sheet、Popover、Popconfirm、Notification、Tour、PullRefresh |
| 数据展示 Data display | 17 | Table、List cell、Skeleton、Empty、Statistic、Description list、Timeline、List、Collapse、Carousel、Image、QRCode、Watermark、Calendar、Transfer、Splitter、Comment |
| 图表 Charts | 1 | Chart（Line / Area / Bar / Pie） |
| AI | 1 | Command palette |

v5 移动端重做：Nav bar、Tab bar、List cell、List section、Input、Switch、Segmented、Sheet、Action sheet、Date picker、Alert、Toast、Button、Checkbox、Radio、Search bar、Progress、Slider、Empty、Avatar、Badge、Swipe action。桌面端同步：Table 与 Button 的字体、分隔线、悬停 / 选中、暗色主按钮文字。v4 新增的桌面组件（Steps、Breadcrumbs、Slider、Date picker、Upload、Rating、Progress、Skeleton、Empty、Alert、Statistic、Description list、Timeline、Popover、Dropdown、Tree、Chart）保持不变。

新组件在适用处覆盖 default / hover / active / focus-visible / disabled / loading / error / empty、亮暗主题与 zh / en 文案。Chart 为纯原生 SVG（折线、面积、柱状、环形），不引入任何第三方图表库。

每个组件页包含：面包屑 → 一句话定位 → 实时预览（桌面 1440 / 移动 390、亮暗、中英、重置、新窗口）→ 变体 Tabs → 高亮代码与复制 → 属性表 → 可访问性 → 上下页。

---

## 8. 文档站

`apps/docs` 是 React 19 + Vite + TypeScript 的自建文档站，CSS 全部使用 token，不引入重型 UI 框架。

| 路由 | 内容 |
| --- | --- |
| `#/` | 大标题首页、三张能力卡、真实组件墙 |
| `#/docs` | 安装、包选择、运行、设计原则 |
| `#/design` | 双语言规格、字体、颜色、间距、圆角、动效 |
| `#/components` | 83 个组件、九类分组、3 / 2 / 1 网格与真实迷你预览 |
| `#/components/:id` | 预览、变体、代码、属性、可访问性、上下页 |
| `#/scenes/forms` | iOS 表单场景：分组表单、Input、Switch、Date picker |
| `#/scenes/settings` | 设置页场景：分组列表、Switch、chevron、TabBar |
| `#/scenes/list` | 列表场景：分组列表、List cell、Segmented |

特性：

- 移动预览为 390×844、圆角 44 的真机框，含 47px 状态栏（时间 / 信号 / 电池 SVG）、34px Home Indicator 与安全区底色。
- 三个场景页是完整可操作页面，覆盖大标题滚动收起、开关、日期面板、输入焦点等真实交互，不是静态截图。
- 顶栏 56px：Logo、版本、搜索框、⌘K、主题、语言、GitHub，底部一条发丝线。
- 左侧分组导航可折叠、滚动跟随；选中项 8% 强调底色 + 2px 左指示条。
- 组件总览提供类别跳转条；卡片悬停上浮 2px、边框加深、极淡阴影与内部微缩放，200ms。
- 详情页预览工具栏支持 1440 / 390、亮暗、中英、重置与新窗口；变体切换带 URL 状态。
- ⌘K / Ctrl+K 全屏命令面板：页面、组件、属性三组结果；输入过滤、匹配高亮、方向键、Enter、Esc、空状态与最近项。
- 右侧 “On this page” 仅 ≥1280px 出现，滚动高亮当前章节。
- 文档自身支持亮 / 暗与 zh / en；≤960px 使用抽屉导航与全屏搜索，预览工具栏自动换行。
- 静态输出 `apps/docs/dist`，可直接部署到任意静态托管。

---

## 9. 构建与验证

```bash
pnpm -r build      # 全部包与文档站静态构建通过
pnpm typecheck     # 全部包 + 文档站通过
pnpm verify:v5     # 242/242 Playwright 检查通过
```

`verify:v5` 覆盖：

- Token 层：11 级移动字号 / 行高 / 字距、亮暗标签色、分隔线、分组底色、状态色、2500 组颜色对比度。
- 真机框：390×844 / 圆角 44、47px 状态栏、34px Home Indicator、页面底色与安全区。
- 移动场景：iOS 表单、设置页、列表三页完整渲染；分组卡片、44/60 列表、16 与 64 分隔线内缩、13px section header/footer。
- 字体：移动正文 17/22、Caption2 11、Tab 标签 11 Medium、Large Title 34 Regular、滚动 52px 收起；次级文字对比度 ≥4.5:1。
- 表单：Input 44 高、错误 1px + 13px 提示、触控无桌面焦点环、键盘焦点 2px；Switch 51×31 / 命中 44×44；Segmented 最多 5 项等宽。
- 浮层：Sheet medium / large 两档、拖拽关闭、40% scrim；ActionSheet 危险项置顶与独立取消；Date picker 42 个 44px 日期与选中药丸；Alert 270 宽；Toast 最多 3 条并避让安全区。
- 桌面回归：Table 44 行、13px 正文、11px 大写表头、新分隔线 / 悬停 / 选中 token、2px + 4px 焦点环、控件 28–32px、暗色主按钮文字黑色。
- 文档：首页、组件总览、场景页、亮暗 / 中英切换、390px 无横向溢出、控制台零错误。
- 自动截取 18 张验收截图并录制 12–15 秒交互视频。

验收产物位于 `docs-screenshots/v5/`：

| 文件 | 内容 |
| --- | --- |
| `mobile-form-light.png` | iOS 表单 · 亮色 |
| `mobile-form-dark.png` | iOS 表单 · 暗色 |
| `mobile-settings.png` | 设置页场景 |
| `mobile-list.png` | 列表场景 |
| `mobile-sheet.png` / `mobile-sheet-large.png` | Sheet medium / large |
| `mobile-action-sheet.png` | Action sheet |
| `mobile-date-picker.png` | Date picker 底部面板 |
| `mobile-alert.png` | Alert |
| `mobile-switch-light.png` / `mobile-switch-dark.png` | Switch 亮暗对比 |
| `mobile-tab-bar.png` | Tab bar 与安全区 |
| `mobile-input-focus.png` | 输入聚焦与分组表单 |
| `mobile-nav-collapsed.png` | 大标题收起后 NavBar |
| `desktop-table-light.png` | 桌面 Table 回归 |
| `docs-home-light.png` / `docs-home-dark.png` | 文档首页亮暗 |
| `docs-mobile-390.png` | 390px 文档布局 |
| `video/*.webm` | 12–15 秒移动端操作录屏 |

---

## 10. React / Vue

桌面与移动组件是标准 Custom Elements。v5.2 提供了面向 `d-*` / `m-*` 的适配层，同时保留直接用标签的路径。

```tsx
import { DButton, DInput, DTable } from '@ui-kit/react';

export function Invite({ rows }: { rows: TableRow[] }) {
  return (
    <form>
      <DInput label="Email" placeholder="lin@acme.com" onDInput={(event) => console.log(event.detail.value)} />
      <DTable columns={[{ key: 'name', label: 'Name' }]} rows={rows} />
      <DButton variant="primary">Send invite</DButton>
    </form>
  );
}
```

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { DInput, DSwitch } from '@ui-kit/vue';
const email = ref('');
const enabled = ref(false);
</script>

<template>
  <DInput v-model="email" label="Email" />
  <DSwitch v-model="enabled" label="Enabled" />
</template>
```

```ts
// vite.config.ts —— 使用原生 d-* / m-* 标签时需要
import vue from '@vitejs/plugin-vue';
import { uiKitVueConfig } from '@ui-kit/vue';
export default { plugins: [vue({ template: { compilerOptions: uiKitVueConfig } })] };
```

`@ui-kit/react-v2` 与 `@ui-kit/vue-v2` 保留旧 v2 `ui-*` 包装与 `useLocale()`；`@ui-kit/react` / `@ui-kit/vue` 自 v5.2 起专指 `d-*` / `m-*` 适配层。完整接入代码与事件表见文档站「接入」页（`docs/EVENTS.md` 为生成的完整事件表）。

---

## 11. 交付内容

- 源码：`packages/*`、`apps/docs`
- 静态文档：`apps/docs/dist`
- 验收脚本：`scripts/verify-v5.mjs`（`pnpm verify:v5`）
- 验收截图与录屏：`docs-screenshots/v5/`
- 打包：`acme-ui-kit-v5.zip`（排除 `node_modules`、`docs-screenshots`、`acme-ui-kit-v*.zip`、`.tmp`、`storybook-static` 与 `.video` 临时目录）

---

## 12. 已知限制与取舍

- **真正的 squircle（超椭圆）**：Web 平台没有原生 superellipse 圆角；当前使用 token 化的 `border-radius`（列表卡片 10、Sheet 12、ActionSheet / Alert 14）与统一的发丝线 / 阴影控制观感。若必须逐像素复刻 Apple 图标形状，需要 SVG `clipPath`，会牺牲可访问性与布局弹性，因此未采用。
- **系统字体**：严格使用系统字体栈，不下载 SF Pro；非 Apple 设备会回退到 Helvetica Neue / PingFang / 雅黑，字形宽度存在平台差异。
- **图表能力**：Chart 使用纯原生 SVG 绘制折线、面积、柱状与环形图，支持亮暗 / 中英 / 图例 / 网格 / 空数据与可读数据表；不包含缩放、平移、实时流或复杂 tooltip 定位，这些留给业务层。
- **桌面预览在窄屏文档中**：桌面组件按 1440 逻辑布局展示；手机宽度浏览文档时，桌面预览保持横向信息密度，建议切换到移动预览查看移动语言。属性表在 ≤720px 自动转为堆叠卡片。
- **Storybook**：v2 的 stories 仍保留在 `apps/docs/src/stories`，只作为可选内部调试资料；v5 的构建、验证与交付都不依赖 Storybook。
- **录屏格式**：Playwright 输出 VP9 WebM；当前环境无 H.264 编码器，未转码 MP4。
- **移动端滚动手感**：Web 无法完全复刻 iOS 原生橡皮筋与动量曲线；已使用 `-webkit-overflow-scrolling`、`overscroll-behavior` 与 reduced-motion 分支尽量接近。
- **安全区**：`env(safe-area-inset-*)` 在桌面浏览器为 0；真机刘海 / Home Indicator 的避让需要浏览器提供对应的 viewport-fit 环境。

---

## 13. 从 v4 到 v5

| 维度 | v4 | v5 |
| --- | --- | --- |
| 依据 | 自建双语言规范 | 按 Apple HIG（iOS Large）逐项核对，数字写入 token |
| 移动类型 | Body 17 / 26，标题层级混用 | 11 级 HIG 阶梯（34/41 → 11/13），17pt −0.026em、34pt +0.012em |
| 对比度 | 次级文字 `#86868B` | 次级 `#6E6E73`（5.07:1），13–15px 不再使用低对比灰 |
| 列表 | 56 / 64 行、16px 统一分隔线 | 44 / 60 行，分隔线按图标内缩 64 / 16，整行 6% 按压 |
| 表单 | 常规输入框 | 真实 iOS 分组表单：inset 单字段、多字段卡片 r10、错误提示与触控焦点分离 |
| 浮层 | Sheet 20px 圆角 | Sheet r12 + medium / large + 拖拽关闭；ActionSheet r14 危险项置顶；Alert 270 宽 |
| 文档预览 | 手机框近似尺寸 | 390×844 r44 真机框 + 状态栏 / Home Indicator + 三个可交互 iOS 场景页 |
| 桌面同步 | — | 新类型 / 对比度 / 分隔线 token，Table 11px 大写表头、44 行、新 hover / focus，暗色主按钮黑字 |
| 验证 | 167 项断言 + 10 张截图 | 242 项断言 + 18 张截图 + 12–15 秒移动操作录屏 |

---

## 14. License

MIT © Acme UI contributors. 可自由用于个人与商业项目，保留版权与许可声明即可。


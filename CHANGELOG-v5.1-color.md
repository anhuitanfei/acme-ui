# v5.1 配色重塑说明

本次只替换「颜色与视觉表达」层。v5 已按 Apple HIG 校准的字阶、行高、字距、间距、控件尺寸、列表 / Sheet / 开关 / 标签栏规格全部保留，没有把界面改成网页缩小版。

## 1. 新调色板

### 品牌与辅助色相

主色由原来的单一蓝色改为靛蓝，并增加紫罗兰、天蓝、薄荷、橙、柠檬、粉、薰衣草、红、暖灰十组色阶。

| 色相 | 500 | 600 | 700 | 用途 |
| --- | --- | --- | --- | --- |
| Indigo | `#7367F0` | `#5B4BDC` | `#4A3AC0` | 主色、主按钮、选中态 |
| Violet | `#8F55EA` | `#7836D4` | `#6427B3` | 渐变、AI / 数据强调 |
| Sky | `#1F9DE8` | `#0B7FC4` | `#0B669E` | 信息、图表第 2 色 |
| Teal | `#16A58B` | `#0D8672` | `#0E6B5D` | 成功、图表第 3 色 |
| Orange | `#EE5F1B` | `#CF470F` | `#A9360E` | 警告、图表第 4 色 |
| Yellow | `#DC9C09` | `#B97905` | `#945C08` | 柠檬强调、图表第 6 色 |
| Pink | `#EE3D88` | `#D31F6C` | `#B01557` | 图表第 5 色、通知 / 收藏 |
| Lavender | `#A35FED` | `#893FD1` | `#7331AD` | 移动端图标、柔和的紫 |
| Red | `#EF4358` | `#CF203C` | `#B81734` | 危险 / 删除 |
| Stone | `#85859A` | `#6D6D80` | `#575769` | 中性、关闭态 |

默认品牌 `data-brand="indigo"`，另提供 `violet`、`teal` 两套品牌映射。

### 表面与文字

| Token | 浅色 | 深色 |
| --- | --- | --- |
| `--ui-color-bg` | `#FBFBFE` | `#0A0A12` |
| `--ui-color-surface` | `#FFFFFF` | `#14141F` |
| `--ui-color-surface-raised` | `#FFFFFF` | `#1C1C2A` |
| `--ui-color-surface-muted` | `#F6F5FC` | `#171724` |
| `--ui-color-grouped-bg` | `#F5F4FB` | `#0A0A12` |
| `--ui-color-text` | `#17161F` | `#F5F3FB` |
| `--ui-color-text-muted` | `#5E5B70` | `#B4B1C5` |
| `--ui-color-text-subtle` | `#85829A` | `#8B88A0` |

浅色使用极浅的紫灰底，不再用 `#F2F2F7` 苹果灰；深色用带蓝紫倾向的墨色，不再用纯黑 + 中性灰。

### 语义色

`primary / success / warning / danger / info / neutral` 六组均包含 `base / hover / active / disabled / soft / soft-hover / border / on`。成功 = Teal，警告 = Orange，危险 = Red，信息 = Sky，与品牌靛蓝相互独立。

深色主题下语义色整体上移一档（600 → 400）并使用深色 `on` 前景（如 `--ui-color-primary-on: #0A0A12`），避免白字压在高亮浅紫上。

为满足 4.5:1，危险红 600 由 `#D92743` 压深到 `#CF203C`：白底 5.35:1，红色浅底 4.87:1。

### 彩色浅底 / accent / 图表 / 渐变

新增：

- `--ui-color-surface-tint-{indigo,violet,sky,mint,orange,lemon,pink,lavender}`：浅色 50 阶 / 深色 950 阶，用于统计卡、分组卡、预览底。
- `--ui-color-accent-{hue}` 与 `--ui-color-accent-{hue}-soft`：浅色 600–700 / 100，深色 300 / 950，用于徽标、图标、日历事件、AI 组件。
- `--ui-color-chart-1..6`：浅色 Indigo / Sky / Teal / Orange / Pink / Yellow；深色统一 400（Yellow 300）。
- `--ui-color-gradient-brand / hero / warm / cool / mint`：主按钮、Hero、进度、结果卡等少量使用，不做大面积正文背景。

## 2. 改动范围

### Token 与构建

- `packages/tokens/src/tokens.json`：重写 palette、brands、semantic 浅 / 深色、tint / accent / chart / gradient。
- `packages/tokens/scripts/build.mjs`：同步新增语义键、六组 intent、品牌深色映射和 `on` 颜色。

### 桌面端组件（37 个）

- `button`：主按钮靛蓝 → 紫罗兰 → 粉渐变与彩色阴影；危险 / 次要 / 三级按钮同步新语义色。
- `badge`：新增 violet / mint / sky / lemon / pink 柔和与实心色调，信息徽标改用 info token。
- `alert`：info 提示改用天蓝语义色；四条提示与深色主题一致。
- `chart`：折线 / 面积 / 柱状 / 环形 / 图例按 6 色序列循环；饼图增加第 6 色柠檬黄。
- `progress`：默认进度条与环形进度使用品牌渐变；成功 / 警告 / 危险环各自映射语义色。
- `sidebar`、`tabs`、`segmented`：选中项改为渐变底 + 渐变指示条，计数使用主色浅底。
- `avatar`、`rating`、`command-palette`：头像色族、评分星色、命令面板选中行 / 高亮 / mark 全部改为多彩 accent。
- `date-picker`：新增 `events` 属性与 `CalendarEventTone`，日期格支持最多 3 个彩色事件点。
- `statistic`、`timeline`、`dropdown`、`upload`、`toast` 等：语义色与新的表面层级统一。

### 移动端组件（23 个）

- `switch`：开启轨道使用品牌渐变，保留 31pt 可视高度与 44pt 命中区。
- `button`：主要按钮渐变；`progress`：条形与环形均使用渐变 / 语义色。
- `list-cell`：新增 `iconTone`（primary / violet / mint / orange / sky / lemon / pink / lavender），彩色圆角图标底板。
- `tab-bar`：选中态使用主色靛蓝；仍保持 49pt + 安全区、顶部发丝线。
- 场景页的设置、表单、列表均使用多彩分组图标、渐变开关与靛蓝选中标签。

### 文档站

- `styles.css`：品牌标记、顶栏选中、侧边栏选中、Hero 渐变与光晕、功能卡、组件墙悬停、分类强调色、统计胶囊、状态 / 平台徽标、代码块紫底与新语法色、变体 Tabs、场景网格底、移动端预览光晕。
- `ComponentsPage`：迷你徽标、迷你图表、统计卡、壁纸结果图标改为多色相。
- `DesignPage`：颜色章节与色板改为新 token；`ScenePage`：对齐说明中的旧灰值更新为 `#FBFBFE` / `#5E5B70`。
- `demos`：徽标、图表、日历事件、移动端分组图标增加多色示例。
- `Tokens.stories.ts`：品牌按钮改为 indigo / violet / teal。

## 3. 验收结果

- `pnpm typecheck`：通过（core / tokens / desktop / mobile / react / vue / docs / demo）。
- `pnpm build`：通过（tokens、desktop、mobile、react、vue、docs）。
- `node scripts/verify-v51.mjs`：48 项检查全部通过。
  - 浅 / 深主题逐页检查无旧苹果色（`#0071E3`、`#F2F2F7`、`#6E6E73`、`#1C1C1E` 等）。
  - 文本对比度检查 0 处低于 4.5:1（大字号按 3:1）。
  - 控制台无报错。
  - 检查覆盖首页、组件总览、图表、统计卡、日期选择、开关 / 列表 / 标签栏、设置 / 表单 / 列表场景与 390px 移动视口。
  - 渐变文字和图片上的文字按设计跳过自动比值，改由截图人工确认。

## 4. 关键截图

目录：`docs-screenshots/v5.1/`

- `01-home-light.png` / `01-home-dark.png`：首页亮 / 暗总览。
- `02-components-light.png` / `02-components-dark.png`：44 组件总览亮 / 暗。
- `03-chart-line|area|bar|pie-light|dark.png`：图表四变体双主题。
- `04-statistic-light|dark.png`、`05-datepicker-light|dark.png`：彩色统计卡与日历事件点。
- `06-switch-mobile-*`、`07-listcell-mobile-*`、`08-tabbar-mobile-*`：移动端开关、彩色分组图标、标签栏。
- `09-scene-settings|forms|list-light|dark.png`：三张完整 iOS 场景。
- `10-mobile-settings-viewport.png`：390px 移动视口下的文档站与设置页。

## 5. 本地运行

```bash
pnpm install
pnpm build
pnpm docs              # 文档站开发预览
pnpm verify:v5.1       # 重新构建、截图与对比度审计
```

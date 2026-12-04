# v5.1 组件扩充

## 规模

- 组件页：**83 个**（17 双平台 / 54 桌面专属 / 12 移动专属）
- 包导出：桌面 **70** 个组件，移动 **29** 个组件
- 本轮新增文档条目：**39 个**（桌面 33 / 移动 6）
- 九类分组：常用 15、表单 19、按钮 4、框架 4、导航 12、容器 10、数据展示 17、图表 1、AI 1
- 全部新组件只使用 v5.1 token，不新增主题色；同时支持亮 / 暗主题、键盘焦点、禁用、加载或错误状态

## 桌面新增（33）

| 分类 | 组件 |
| --- | --- |
| Forms | AutoComplete、InputNumber、Cascader、TreeSelect、ColorPicker、Mentions、Form / FormItem |
| Data display | List、Collapse、Carousel、Image（预览）、QRCode（内置编码器）、Watermark、Calendar（月 / 周）、Transfer、Splitter、Comment |
| Navigation | Menu（多级）、Anchor、BackTop、FloatButton、Affix |
| Containers | Popconfirm、Notification（队列）、Tour |
| Essentials | Result、Spin、Space、Flex、Grid、Divider（带文字）、Tag、Avatar group |

## 移动新增（6）

Picker（多列底部滚轮）、PullRefresh、NoticeBar、IndexBar（字母索引）、Stepper、Grid / GridItem。

## 既有组件增强

- Table：列排序、筛选、多选、分页与每页条数
- Tabs：`line` / `card` / `editable` 三种形态，可关闭与新增
- Tooltip：四方向与边缘碰撞、箭头、最大宽度
- Breadcrumbs：`maxItems` 折叠菜单
- Tree：复选（含半选）与拖拽排序
- Upload：图片墙、预览、对象 URL 回收
- Skeleton：`card` / `form` 变体
- Dialog：组合式确认与编辑示例

## 文档站

- 每个新组件都有独立页：实时预览、1440 / 390 切换、亮暗、中英、变体 Tabs、可复制代码、Props 表、可访问性说明
- 组件总览补齐九类分组与真实迷你预览
- ⌘K 搜索覆盖全部组件名、标签与 Props

## 验收

- `pnpm typecheck`：通过
- `pnpm build`：通过（desktop 73 modules / docs 75 modules）
- 浏览器自动化：83 个组件页全部渲染预览，无 `.demo-missing`，Props / 可访问性 / 代码复制均存在
- 交互检查：⌘K 搜索、双平台切换、亮暗切换、中英切换、代码复制均通过
- Console / pageerror：0
- 截图：55 张（总览亮暗、九类分组、新组件、移动端新组件）
- 图标渲染审计：组件 Shadow DOM 中无未转义的 `<svg>` 文本
- 配色审计：组件包仅保留功能性白色（开关滑块、浮层文字）与 ColorPicker 预设色值，无旧灰白配色

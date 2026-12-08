# Acme UI event table (v5.2)

Generated from component sources by `scripts/generate-adapters.mjs`.
Rule: `d-*` components emit `d-*` events, `m-*` components emit `m-*` events.
Mobile `d-*` names are kept as deprecated aliases for one minor release.

| Package | Element | Event | Deprecated alias | `event.detail` |
| --- | --- | --- | --- | --- |
| @ui-kit/desktop | `d-affix` | `d-change` | — | `{ stuck: unknown }` |
| @ui-kit/desktop | `d-alert` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-anchor` | `d-change` | — | `{ id: unknown }` |
| @ui-kit/desktop | `d-autocomplete` | `d-change` | — | `{ value: string }` |
| @ui-kit/desktop | `d-autocomplete` | `d-input` | — | `{ value: string }` |
| @ui-kit/desktop | `d-back-top` | `d-click` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-breadcrumbs` | `d-navigate` | — | `{ id: unknown; label: unknown }` |
| @ui-kit/desktop | `d-calendar` | `d-change` | — | `{ date: unknown }` |
| @ui-kit/desktop | `d-calendar` | `d-event` | — | `{ event: unknown }` |
| @ui-kit/desktop | `d-calendar` | `d-month-change` | — | `{ month: unknown }` |
| @ui-kit/desktop | `d-calendar` | `d-view` | — | `{ view: unknown }` |
| @ui-kit/desktop | `d-carousel` | `d-change` | — | `{ index: unknown; item: unknown }` |
| @ui-kit/desktop | `d-cascader` | `d-change` | — | `{ value: string[]; options: unknown }` |
| @ui-kit/desktop | `d-chart` | `d-legend-change` | — | `{ seriesName: unknown; hidden: unknown; hiddenSeries: unknown }` |
| @ui-kit/desktop | `d-chart` | `d-point-click` | — | `{ seriesName: unknown; dataIndex: unknown; value: unknown; category: unknown; percent: unknown }` |
| @ui-kit/desktop | `d-checkbox` | `d-change` | — | `{ checked: boolean }` |
| @ui-kit/desktop | `d-collapse` | `d-change` | — | `{ activeKeys: string[] }` |
| @ui-kit/desktop | `d-color-picker` | `d-change` | — | `{ value: unknown }` |
| @ui-kit/desktop | `d-command-palette` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-command-palette` | `d-command` | — | `{ id: unknown; item: unknown }` |
| @ui-kit/desktop | `d-comment` | `d-like` | — | `{ id: unknown; likes: unknown }` |
| @ui-kit/desktop | `d-comment` | `d-reply` | — | `{ id: unknown; author: unknown }` |
| @ui-kit/desktop | `d-context-menu` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-context-menu` | `d-select` | — | `{ id: unknown; item: unknown }` |
| @ui-kit/desktop | `d-date-picker` | `d-change` | — | `{ value: unknown; date: unknown }` |
| @ui-kit/desktop | `d-date-picker` | `d-open-change` | — | `{ open: unknown }` |
| @ui-kit/desktop | `d-dialog` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-dropdown` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-dropdown` | `d-open-change` | — | `{ open: boolean }` |
| @ui-kit/desktop | `d-dropdown` | `d-select` | — | `{ id: unknown; item: unknown }` |
| @ui-kit/desktop | `d-float-button` | `d-click` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-input` | `d-change` | — | `{ value: string }` |
| @ui-kit/desktop | `d-input` | `d-input` | — | `{ value: string }` |
| @ui-kit/desktop | `d-input-number` | `d-change` | — | `{ value: unknown }` |
| @ui-kit/desktop | `d-input-number` | `d-input` | — | `{ value: unknown }` |
| @ui-kit/desktop | `d-list` | `d-action` | — | `{ id: unknown; action: unknown }` |
| @ui-kit/desktop | `d-list` | `d-expand` | — | `{ key: unknown; expanded: unknown; expandedKeys: unknown }` |
| @ui-kit/desktop | `d-list` | `d-load-more` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-mentions` | `d-change` | — | `{ value: string; mention: unknown }` |
| @ui-kit/desktop | `d-mentions` | `d-input` | — | `{ value: string }` |
| @ui-kit/desktop | `d-menu` | `d-open` | — | `{ openKeys: string[] }` |
| @ui-kit/desktop | `d-menu` | `d-select` | — | `{ id: unknown; item: unknown }` |
| @ui-kit/desktop | `d-notification` | `d-action` | — | `{ id: unknown; item: unknown }` |
| @ui-kit/desktop | `d-notification` | `d-close` | — | `{ id: unknown }` |
| @ui-kit/desktop | `d-pagination` | `d-change` | — | `{ page: unknown }` |
| @ui-kit/desktop | `d-popconfirm` | `d-cancel` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-popconfirm` | `d-confirm` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-popover` | `d-open-change` | — | `{ open: unknown }` |
| @ui-kit/desktop | `d-radio` | `d-change` | — | `{ value: string }` |
| @ui-kit/desktop | `d-rating` | `d-change` | — | `{ value: unknown }` |
| @ui-kit/desktop | `d-search-field` | `d-search` | — | `{ value: string }` |
| @ui-kit/desktop | `d-segmented` | `d-change` | — | `{ value: unknown }` |
| @ui-kit/desktop | `d-select` | `d-change` | — | `{ value: unknown; option: unknown }` |
| @ui-kit/desktop | `d-sheet` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-sidebar` | `d-collapse` | — | `{ collapsed: boolean }` |
| @ui-kit/desktop | `d-sidebar` | `d-navigate` | — | `{ id: unknown }` |
| @ui-kit/desktop | `d-slider` | `d-change` | — | `{ value: number }` |
| @ui-kit/desktop | `d-slider` | `d-input` | — | `{ value: number }` |
| @ui-kit/desktop | `d-splitter` | `d-change` | — | `{ value: unknown }` |
| @ui-kit/desktop | `d-steps` | `d-change` | — | `{ index: unknown; id: unknown }` |
| @ui-kit/desktop | `d-switch` | `d-change` | — | `{ checked: boolean }` |
| @ui-kit/desktop | `d-table` | `d-cell-edit` | — | `{ key: unknown; column: unknown; value: unknown; row: unknown }` |
| @ui-kit/desktop | `d-table` | `d-column-change` | — | `{ hiddenKeys: unknown; order: unknown }` |
| @ui-kit/desktop | `d-table` | `d-column-order` | — | `{ order: unknown }` |
| @ui-kit/desktop | `d-table` | `d-column-resize` | — | `{ index: unknown; key: unknown; width: unknown; widthPx: unknown }` |
| @ui-kit/desktop | `d-table` | `d-expand` | — | `{ key: unknown; expanded: unknown; expandedKeys: unknown }` |
| @ui-kit/desktop | `d-table` | `d-expand-all` | — | `{ expanded: unknown; expandedKeys: unknown }` |
| @ui-kit/desktop | `d-table` | `d-filter` | — | `{ key: unknown; value: unknown; values: unknown; filters: unknown }` |
| @ui-kit/desktop | `d-table` | `d-page-change` | — | `{ page: unknown; pageSize: unknown; total: unknown }` |
| @ui-kit/desktop | `d-table` | `d-row-menu` | — | `{ key: unknown; row: unknown; x: unknown; y: unknown }` |
| @ui-kit/desktop | `d-table` | `d-search` | — | `{ value: unknown }` |
| @ui-kit/desktop | `d-table` | `d-selection-change` | — | `{ keys: Array<string | number>; selectedRows: unknown }` |
| @ui-kit/desktop | `d-table` | `d-sort` | — | `{ key: unknown; direction: unknown; sorts: unknown }` |
| @ui-kit/desktop | `d-tabs` | `d-add` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-tabs` | `d-change` | — | `{ value: unknown }` |
| @ui-kit/desktop | `d-tabs` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-tag` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-tour` | `d-change` | — | `{ current: unknown; step: unknown }` |
| @ui-kit/desktop | `d-tour` | `d-close` | — | `Record<string, never>` |
| @ui-kit/desktop | `d-transfer` | `d-change` | — | `{ value: unknown; moved: unknown; direction: unknown }` |
| @ui-kit/desktop | `d-tree` | `d-check` | — | `{ keys: string[]; id: unknown; checked: unknown; node: unknown }` |
| @ui-kit/desktop | `d-tree` | `d-drop` | — | `{ dragId: unknown; targetId: unknown; position: unknown }` |
| @ui-kit/desktop | `d-tree` | `d-expand` | — | `{ keys: unknown }` |
| @ui-kit/desktop | `d-tree` | `d-select` | — | `{ id: unknown; node: unknown }` |
| @ui-kit/desktop | `d-tree-select` | `d-change` | — | `{ value: unknown; node: unknown }` |
| @ui-kit/desktop | `d-upload` | `d-files` | — | `{ files: unknown }` |
| @ui-kit/mobile | `m-action-sheet` | `m-action` | — | `{ id: unknown }` |
| @ui-kit/mobile | `m-action-sheet` | `m-close` | — | `Record<string, never>` |
| @ui-kit/mobile | `m-alert` | `m-action` | — | `{ id: unknown }` |
| @ui-kit/mobile | `m-alert` | `m-close` | — | `Record<string, never>` |
| @ui-kit/mobile | `m-checkbox` | `m-change` | — | `{ checked: boolean }` |
| @ui-kit/mobile | `m-date-picker` | `m-change` | — | `{ value: string; date: unknown }` |
| @ui-kit/mobile | `m-date-picker` | `m-close` | — | `Record<string, never>` |
| @ui-kit/mobile | `m-date-picker` | `m-open-change` | — | `{ open: unknown }` |
| @ui-kit/mobile | `m-grid-item` | `m-click` | `d-click` | `{ label: string }` |
| @ui-kit/mobile | `m-index-bar` | `m-select` | `d-select` | `{ letter: unknown }` |
| @ui-kit/mobile | `m-input` | `m-input` | — | `{ value: string }` |
| @ui-kit/mobile | `m-list-cell` | `m-select` | — | `{ title: string }` |
| @ui-kit/mobile | `m-list-section` | `m-toggle` | — | `{ open: unknown }` |
| @ui-kit/mobile | `m-nav-bar` | `m-back` | — | `Record<string, never>` |
| @ui-kit/mobile | `m-notice-bar` | `m-click` | `d-click` | `Record<string, never>` |
| @ui-kit/mobile | `m-notice-bar` | `m-close` | — | `Record<string, never>` |
| @ui-kit/mobile | `m-notice-bar` | `m-close` | `d-close` | `Record<string, never>` |
| @ui-kit/mobile | `m-picker` | `m-cancel` | `d-cancel` | `{ value: string[] }` |
| @ui-kit/mobile | `m-picker` | `m-change` | `d-change` | `{ value: unknown; column: unknown; option: unknown }` |
| @ui-kit/mobile | `m-picker` | `m-confirm` | `d-confirm` | `{ value: string[] }` |
| @ui-kit/mobile | `m-pull-refresh` | `m-refresh` | `d-refresh` | `Record<string, never>` |
| @ui-kit/mobile | `m-radio-group` | `m-change` | — | `{ value: unknown }` |
| @ui-kit/mobile | `m-search-bar` | `m-cancel` | — | `Record<string, never>` |
| @ui-kit/mobile | `m-search-bar` | `m-search` | — | `{ value: string }` |
| @ui-kit/mobile | `m-segmented` | `m-change` | — | `{ value: unknown }` |
| @ui-kit/mobile | `m-sheet` | `m-close` | — | `Record<string, never>` |
| @ui-kit/mobile | `m-slider` | `m-change` | — | `{ value: number }` |
| @ui-kit/mobile | `m-slider` | `m-input` | — | `{ value: number }` |
| @ui-kit/mobile | `m-stepper` | `m-change` | `d-change` | `{ value: unknown }` |
| @ui-kit/mobile | `m-swipe-action` | `m-action` | — | `{ id: unknown }` |
| @ui-kit/mobile | `m-switch` | `m-change` | — | `{ checked: boolean }` |
| @ui-kit/mobile | `m-tab-bar` | `m-change` | — | `{ value: unknown }` |

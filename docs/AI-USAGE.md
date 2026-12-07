# AI 接入

让 Cursor、Claude Code、Copilot、Qoder 正确引用 Acme UI Kit 的四份机器优先文件（外加 `llms-full.txt` 与 `CLAUDE.md` 指针）：

| 文件 | 用途 |
| --- | --- |
| `AGENTS.md` | 仓库根硬规则：包、入口、property/attribute、事件、常见错误、3 个最小示例 |
| `CLAUDE.md` | 通过 `@AGENTS.md` 复用同一份规则 |
| `apps/docs/public/llms.txt` | 站点索引：文档、按分类的 83 个组件页、事件表、CHANGELOG |
| `apps/docs/public/llms-full.txt` | 全部组件、props、events、slots 的紧凑文本（约 41 KB） |
| `components.manifest.json` | 机器可读清单，`components[]` 共 83 项 |

生成（可重复执行，`pnpm build:docs` 也会先跑）：

```bash
node scripts/gen-ai-files.mjs
# DOCS_BASE_URL=https://your.site/ node scripts/gen-ai-files.mjs
```

`llms*.txt` 与 `components.manifest.json` 会写入 `apps/docs/public/`，构建后出现在 `apps/docs/dist/` 根目录。

## Cursor

项目规则文件 `.cursor/rules/ui-kit.mdc`：

```mdc
---
description: Acme UI Kit 组件与硬规则
globs: ["src/**/*.{ts,tsx,js,jsx,vue,html}"]
alwaysApply: true
---

使用 Acme UI Kit 前先读：
- https://raw.githubusercontent.com/anhuitanfei/acme-ui/main/AGENTS.md
- https://raw.githubusercontent.com/anhuitanfei/acme-ui/main/components.manifest.json

规则：d-* 用于桌面、m-* 用于移动；数组/对象走 property；布尔属性不写 ="false"；
移动事件用 m-*；不要自己实现基础组件，清单里没有的 props 不要猜。
```

本地开发可把两个 URL 换成相对路径 `AGENTS.md`、`components.manifest.json`。

## Claude Code

仓库根的 `CLAUDE.md` 已经包含：

```md
@AGENTS.md
```

若项目在子目录，把 `@AGENTS.md` 换成 `@../AGENTS.md` 或绝对路径。Claude Code 也支持在 `CLAUDE.md` 里追加：

```md
组件清单：@components.manifest.json
全量文本：@apps/docs/public/llms-full.txt
```

## GitHub Copilot

`.github/copilot-instructions.md`：

```md
# Acme UI Kit
- 规则与示例：https://raw.githubusercontent.com/anhuitanfei/acme-ui/main/AGENTS.md
- 组件清单：https://raw.githubusercontent.com/anhuitanfei/acme-ui/main/components.manifest.json
- 桌面用 d-*（@ui-kit/desktop），移动用 m-*（@ui-kit/mobile）；
  数组/对象用 property，布尔属性不写 ="false"，移动事件用 m-*。
- 不实现基础组件；先查清单，再写代码。
```

VS Code 也可在 `settings.json` 增加：

```json
{
  "github.copilot.chat.codeGeneration.instructions": [
    { "file": "AGENTS.md" },
    { "file": "components.manifest.json" }
  ]
}
```

## Qoder

Qoder 会直接读取仓库根 `AGENTS.md`。需要项目级规则时，在 `.qoder/rules/` 放一份：

```md
---
trigger: always_on
description: Acme UI Kit 组件规则
---

先读 AGENTS.md 与 components.manifest.json；d-* 桌面、m-* 移动，
数组/对象走 property，布尔属性不写 ="false"，移动事件用 m-*。
```

## 验证 AI 能读到什么

清单抽查（数量、标签、事件）：

```bash
node -e "const m=require('./components.manifest.json'); console.log(m.count, m.components.find(c=>c.tag==='d-table').events.map(e=>e.name))"
```

把 `AGENTS.md` + `llms-full.txt` 交给任意模型，问“用 React 写一个带开关的邮箱表单”，正确回答应包含：`DInput`/`DSwitch`、`onDInput`、`v-model`/`onDChange`、`import '@ui-kit/react'`，而不是自造组件或 `checked="false"`。

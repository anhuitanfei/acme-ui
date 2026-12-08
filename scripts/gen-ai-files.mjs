import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = path.join(root, 'apps/docs');
const publicDir = path.join(docsDir, 'public');
const repoUrl = 'https://github.com/anhuitanfei/acme-ui';
const docsBase = (process.env.DOCS_BASE_URL ?? 'https://anhuitanfei.github.io/acme-ui').replace(/\/+$/, '');

const docsRequire = createRequire(path.join(docsDir, 'package.json'));
const vitePath = docsRequire.resolve('vite');
const esbuild = createRequire(vitePath)('esbuild');

const bundle = async (contents) => {
  const result = await esbuild.build({
    stdin: { contents, resolveDir: root, loader: 'ts' },
    bundle: true,
    platform: 'node',
    format: 'esm',
    write: false,
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
};

const { registry, categoryOf, categoryOrder, categoryMeta, componentNamesZh, eventRows } = await bundle(`
  export { registry } from './apps/docs/src/data/registry.ts';
  export { categoryOf, categoryOrder, categoryMeta } from './apps/docs/src/data/navigation.ts';
  export { componentNamesZh } from './apps/docs/src/data/labels.ts';
  export { eventRows } from './apps/docs/src/data/events.generated.ts';
`);

const read = (file) => readFileSync(path.join(root, file), 'utf8');

const packageVersion = (name) =>
  JSON.parse(read(`packages/${name}/package.json`)).version;

const currentVersions = {
  '@ui-kit/desktop': packageVersion('desktop'),
  '@ui-kit/mobile': packageVersion('mobile'),
};

const sinceCache = new Map();
const since = (pkgName, file) => {
  const key = `${pkgName}:${file}`;
  if (sinceCache.has(key)) return sinceCache.get(key);
  let version = currentVersions[pkgName];
  try {
    const sha = execFileSync('git', ['log', '--diff-filter=A', '--format=%H', '-1', '--', file], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (sha) {
      const manifest = execFileSync('git', ['show', `${sha}:packages/${pkgName === '@ui-kit/desktop' ? 'desktop' : 'mobile'}/package.json`], {
        cwd: root,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      version = JSON.parse(manifest).version ?? version;
    }
  } catch {
    // Untracked or shallow checkout: fall back to the current package version.
  }
  sinceCache.set(key, version);
  return version;
};

const tagPackage = (tag) => (tag.startsWith('m-') ? '@ui-kit/mobile' : '@ui-kit/desktop');

const componentFile = (entry, pkg, tag) => {
  const dir = pkg === '@ui-kit/desktop' ? 'desktop' : 'mobile';
  const candidates = [
    entry.id,
    entry.id === 'mobile-grid' ? 'grid' : '',
    tag.replace(/^[dm]-/, ''),
  ].filter(Boolean);
  for (const id of candidates) {
    const file = `packages/${dir}/src/components/${id}.ts`;
    if (existsSync(path.join(root, file))) return file;
  }
  return '';
};

const collapse = (value) => value.replace(/\s+/g, ' ').trim();

const inferType = (annotation, options, value) => {
  if (annotation) return collapse(annotation).replace(/^\|\s*/, '');
  if (/\btype:\s*Boolean\b/.test(options)) return 'boolean';
  if (/\btype:\s*Number\b/.test(options)) return 'number';
  if (/\btype:\s*String\b/.test(options)) return 'string';
  if (/\btype:\s*Array\b/.test(options)) return 'unknown[]';
  if (/\btype:\s*Object\b/.test(options)) return 'Record<string, unknown>';
  if (/^(true|false)$/.test(value)) return 'boolean';
  if (/^-?\d+(\.\d+)?$/.test(value)) return 'number';
  if (/^['"`]/.test(value)) return 'string';
  if (/^\[/.test(value)) return 'unknown[]';
  if (/^\{/.test(value)) return 'Record<string, unknown>';
  return 'unknown';
};

const parseProperties = (file) => {
  const source = read(file);
  const props = [];
  let cursor = 0;
  while ((cursor = source.indexOf('@property(', cursor)) >= 0) {
    let index = cursor + '@property('.length;
    let depth = 1;
    while (index < source.length && depth > 0) {
      if (source[index] === '(') depth += 1;
      else if (source[index] === ')') depth -= 1;
      index += 1;
    }
    const options = source.slice(cursor + '@property('.length, index - 1);
    const end = source.indexOf(';', index);
    if (end < 0) break;
    const declaration = source.slice(index, end);
    const match = declaration.match(/^\s*(?:override\s+)?(?:readonly\s+)?([A-Za-z_$][\w$]*)\s*\??\s*(?::\s*([\s\S]*?))?(?:\s*=(?!>)\s*([\s\S]+))?$/);
    if (match) {
      const [, name, annotation, rawValue] = match;
      const value = rawValue === undefined ? 'undefined' : collapse(rawValue);
      props.push({
        name,
        type: inferType(annotation, options, value),
        default: value.length > 100 ? `${value.slice(0, 97)}...` : value,
      });
    }
    cursor = end + 1;
  }
  return props;
};

const parseSlots = (file) => {
  const source = read(file);
  const slots = new Set();
  for (const match of source.matchAll(/<slot\b([^>]*)>/g)) {
    const named = match[1].match(/\bname=["']([^"']+)["']/);
    slots.add(named ? named[1] : 'default');
  }
  return [...slots];
};

const eventsForTags = (tags) => {
  const rows = eventRows.filter((row) => tags.includes(row.tag));
  const seen = new Set();
  return rows
    .filter((row) => {
      const key = `${row.event}:${row.detail}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((row) => ({ name: row.event, detail: row.detail }));
};

const components = registry.map((entry) => {
  const tags = entry.tag.split('/').map((tag) => tag.trim()).filter(Boolean);
  const packages = [...new Set(tags.map(tagPackage))];
  const files = [...new Set(tags.map((tag) => componentFile(entry, tagPackage(tag), tag)).filter(Boolean))];
  const docsProps = new Map(entry.props.map((prop) => [prop.name, prop.en]));
  const props = [];
  const seen = new Set();
  for (const file of files) {
    for (const prop of parseProperties(file)) {
      if (seen.has(prop.name)) continue;
      seen.add(prop.name);
      props.push({ ...prop, description: docsProps.get(prop.name) ?? '' });
    }
  }
  const slots = [...new Set(files.flatMap(parseSlots))];
  const earliest = files
    .map((file) => ({ file, version: since(packages[0], file) }))
    .sort((a, b) => a.version.localeCompare(b.version, undefined, { numeric: true }))[0]?.version;

  return {
    package: packages,
    tag: tags[0],
    tags,
    name_zh: componentNamesZh[entry.id] ?? entry.name,
    name_en: entry.name,
    category: categoryOf(entry.id),
    props,
    events: eventsForTags(tags),
    slots,
    since: earliest ?? currentVersions[packages[0]],
  };
});

if (components.length !== registry.length) {
  throw new Error(`manifest count mismatch: ${components.length} !== ${registry.length}`);
}

const manifest = {
  name: 'Acme UI Kit',
  version: currentVersions['@ui-kit/desktop'],
  generatedBy: 'scripts/gen-ai-files.mjs',
  docs: `${docsBase}/`,
  count: components.length,
  components,
};

const manifestJson = `${JSON.stringify(manifest, null, 2)}\n`;
writeFileSync(path.join(root, 'components.manifest.json'), manifestJson);

const categoryTitle = (id) => `${categoryMeta[id].zh} ${categoryMeta[id].en}`;
const link = (title, href, description) => `- [${title}](${href}): ${description}`;

const llms = [
  '# Acme UI Kit',
  '',
  '> 双平台 Web Components 组件库：@ui-kit/desktop 提供 d-* 桌面元素，@ui-kit/mobile 提供 m-* 移动元素，@ui-kit/react 与 @ui-kit/vue 提供可选适配层。文档站使用 hash 路由。',
  '',
  '## 接入与规则',
  '',
  link('快速开始', `${docsBase}/#/docs`, '安装、入口与最小示例'),
  link('接入指南', `${docsBase}/#/guide`, '原生 HTML、React、Vue 三份完整代码'),
  link('AI 接入', `${repoUrl}/blob/main/docs/AI-USAGE.md`, 'Cursor、Claude Code、Copilot、Qoder 的引用方式'),
  link('AGENTS.md', `${repoUrl}/blob/main/AGENTS.md`, '给编码助手的硬规则与最小正确示例'),
  link('components.manifest.json', `${repoUrl}/blob/main/components.manifest.json`, '83 个组件的机器可读清单'),
  link('llms-full.txt', `${docsBase}/llms-full.txt`, '全部组件、props、事件与插槽的紧凑文本'),
  '',
  '## 组件总览',
  '',
  link('全部组件', `${docsBase}/#/components`, '按分类浏览 83 个组件页面'),
  link('设计原则', `${docsBase}/#/design`, '双平台语言、字体、颜色与动效'),
  '',
];

for (const category of categoryOrder) {
  const entries = registry.filter((entry) => categoryOf(entry.id) === category);
  if (!entries.length) continue;
  llms.push(`## ${categoryTitle(category)}`, '');
  for (const entry of entries) {
    llms.push(link(`${componentNamesZh[entry.id] ?? entry.name} ${entry.name}`, `${docsBase}/#/components/${entry.id}`, entry.zh));
  }
  llms.push('');
}

llms.push(
  '## 事件与变更',
  '',
  link('事件表', `${repoUrl}/blob/main/docs/EVENTS.md`, '全部 d-* / m-* 事件、detail 结构与旧事件别名'),
  link('事件表（指南内）', `${docsBase}/#/guide`, '可筛选的事件表'),
  link('CHANGELOG v5.2', `${repoUrl}/blob/main/CHANGELOG-v5.2.md`, '按需入口、自动 token、适配层与事件统一'),
  '',
);

const llmsTxt = `${llms.join('\n').replace(/\n{3,}/g, '\n\n')}`;

const fullLines = [];
for (const entry of components) {
  const source = registry.find((item) => item.tag.split('/')[0].trim() === entry.tag);
  fullLines.push(`## ${entry.name_zh} ${entry.name_en} (${entry.tag})`, '');
  fullLines.push(`- package: ${entry.package.join(', ')}`);
  fullLines.push(`- tags: ${entry.tags.join(', ')}`);
  fullLines.push(`- category: ${entry.category}; since: ${entry.since}`);
  fullLines.push(`- purpose: ${source?.zh ?? ''}`);
  const props = entry.props.length
    ? entry.props
        .map((prop) => `${prop.name}: ${prop.type} = ${prop.default}${prop.description ? ` (${prop.description})` : ''}`)
        .join('; ')
    : 'none';
  fullLines.push(`- props: ${props}`);
  const events = entry.events.length
    ? entry.events.map((event) => `${event.name} ${event.detail}`).join('; ')
    : 'none';
  fullLines.push(`- events: ${events}`);
  fullLines.push(`- slots: ${entry.slots.length ? entry.slots.join(', ') : 'none'}`);
  fullLines.push('');
}

const llmsFullTxt = [
  '# Acme UI Kit — 组件全量清单',
  '',
  `> ${components.length} 个组件。package 为包名数组；tag 是首选标签，tags 是同一组件页覆盖的全部标签。props 来自源码 @property 声明，events 来自 emit 调用，slots 来自模板。完整说明见 ${docsBase}/#/guide。`,
  '',
  '## 安装与入口',
  '',
  '- 安装：npm i /path/to/ui-kit-tokens-0.2.0.tgz ui-kit-desktop-0.2.0.tgz ui-kit-mobile-0.2.0.tgz；React/Vue 另加 ui-kit-react-0.2.0.tgz 或 ui-kit-vue-0.2.0.tgz',
  '- 入口：import "@ui-kit/desktop/button"（按需，自动注入 token）；import "@ui-kit/desktop"（全量）',
  '- 关闭自动 token：@ui-kit/desktop/without-tokens + @ui-kit/tokens/tokens.css',
  '- 可选基础层：@ui-kit/tokens/base.css（box-sizing、body 字体与背景、:focus-visible）',
  '- 声明属性用 property（.columns=${array} / React camelCase / Vue :columns），布尔属性只在为 true 时书写',
  '- 桌面事件 d-*，移动事件 m-*，detail 见下方；移动旧 d-* 仅为 deprecated 别名',
  '',
  '## 组件',
  '',
  ...fullLines,
].join('\n');

mkdirSync(publicDir, { recursive: true });
writeFileSync(path.join(publicDir, 'llms.txt'), `${llmsTxt}\n`);
writeFileSync(path.join(publicDir, 'llms-full.txt'), `${llmsFullTxt.replace(/\n{3,}/g, '\n\n')}\n`);
writeFileSync(path.join(publicDir, 'components.manifest.json'), manifestJson);

const size = (file) => `${(readFileSync(file).byteLength / 1024).toFixed(1)} kB`;
console.log(`[ai] components: ${components.length}`);
console.log(`[ai] components.manifest.json: ${size(path.join(root, 'components.manifest.json'))}`);
console.log(`[ai] apps/docs/public/llms.txt: ${size(path.join(publicDir, 'llms.txt'))}`);
console.log(`[ai] apps/docs/public/llms-full.txt: ${size(path.join(publicDir, 'llms-full.txt'))}`);
console.log(`[ai] docs base: ${docsBase}`);

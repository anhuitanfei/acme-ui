import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const docsRequire = createRequire(path.join(root, 'apps/docs/package.json'));
const esbuild = createRequire(docsRequire.resolve('vite'))('esbuild');

const bundle = async (contents) => {
  const result = await esbuild.build({
    stdin: { contents, resolveDir: root, loader: 'ts' },
    bundle: true,
    platform: 'node',
    format: 'esm',
    write: false,
    logLevel: 'silent',
  });
  return import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
};

const { registry, eventRows } = await bundle(`
  export { registry } from './apps/docs/src/data/registry.ts';
  export { eventRows } from './apps/docs/src/data/events.generated.ts';
`);

const failures = [];
const check = (name, ok, detail = '') => {
  if (!ok) failures.push(name);
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
};

const manifest = JSON.parse(read('components.manifest.json'));
check('manifest count = 83', manifest.count === 83 && manifest.components.length === 83, String(manifest.count));
check('manifest count = registry pages', manifest.components.length === registry.length, `${manifest.components.length} vs ${registry.length}`);

const duplicateInPage = manifest.components.filter((component) => new Set(component.tags).size !== component.tags.length);
check('tags unique within each component', duplicateInPage.length === 0, duplicateInPage.map((component) => component.tag).join(', '));

const missingPages = registry.filter((entry) => {
  const tags = entry.tag.split('/').map((tag) => tag.trim()).filter(Boolean).sort();
  return !manifest.components.some(
    (component) => component.name_en === entry.name && JSON.stringify([...component.tags].sort()) === JSON.stringify(tags),
  );
});
check('every docs page present', missingPages.length === 0, missingPages.map((entry) => entry.id).join(', '));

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
    const end = source.indexOf(';', index);
    if (end < 0) break;
    const match = source.slice(index, end).match(/^\s*(?:override\s+)?([A-Za-z_$][\w$]*)\s*\??\s*(?::|=[^=])/);
    if (match) props.push(match[1]);
    cursor = end + 1;
  }
  return props;
};

const spot = [
  ['button', ['packages/desktop/src/components/button.ts', 'packages/mobile/src/components/button.ts'], ['d-button', 'm-button']],
  ['table', ['packages/desktop/src/components/table.ts'], ['d-table']],
  ['input', ['packages/desktop/src/components/input.ts', 'packages/mobile/src/components/input.ts'], ['d-input', 'm-input']],
  ['picker', ['packages/mobile/src/components/picker.ts'], ['m-picker']],
  ['switch', ['packages/desktop/src/components/switch.ts', 'packages/mobile/src/components/switch.ts'], ['d-switch', 'm-switch']],
];

for (const [id, files, tags] of spot) {
  const component = manifest.components.find((item) => item.tag === tags[0]);
  const expectedProps = [...new Set(files.flatMap(parseProperties))].sort();
  const actualProps = component.props.map((prop) => prop.name).sort();
  check(`${id} props = source`, JSON.stringify(actualProps) === JSON.stringify(expectedProps), `${actualProps.join(',')} vs ${expectedProps.join(',')}`);

  const expectedEvents = [...new Set(eventRows.filter((row) => tags.includes(row.tag)).map((row) => row.event))].sort();
  const actualEvents = component.events.map((event) => event.name).sort();
  check(`${id} events = source`, JSON.stringify(actualEvents) === JSON.stringify(expectedEvents), `${actualEvents.join(',')} vs ${expectedEvents.join(',')}`);
}

const llms = read('apps/docs/public/llms.txt');
check('llms.txt H1', llms.startsWith('# Acme UI Kit'));
const lines = llms.split('\n').filter((line) => line.startsWith('- ['));
check('llms.txt uses link lines', lines.length === llms.split('\n').filter((line) => line.trim().startsWith('-')).length, `${lines.length} links`);
const links = lines.map((line) => {
  const match = line.match(/^- \[[^\]]+\]\(([^)]+)\): .+$/);
  if (!match) failures.push(`bad line: ${line}`);
  return match?.[1] ?? '';
});
const componentLinks = links.filter((href) => href.includes('#/components/'));
const ids = new Set(registry.map((entry) => entry.id));
const badComponentLinks = componentLinks.filter((href) => !ids.has(href.split('#/components/')[1]));
check('llms.txt has 83 component links', componentLinks.length === 83, String(componentLinks.length));
check('llms.txt component links resolve to pages', badComponentLinks.length === 0, badComponentLinks.join(', '));
check('llms.txt links are absolute', links.every((href) => /^https:\/\//.test(href)), links.find((href) => !/^https:\/\//.test(href)) ?? '');

const full = read('apps/docs/public/llms-full.txt');
const sections = full.split('\n').filter((line) => /^## .+ \([dm]-[a-z0-9-]+\)$/.test(line));
check('llms-full has 83 component sections', sections.length === 83, String(sections.length));
check('llms-full under 300 KB', Buffer.byteLength(full) < 300 * 1024, `${(Buffer.byteLength(full) / 1024).toFixed(1)} kB`);

check('public manifest matches root', read('apps/docs/public/components.manifest.json') === read('components.manifest.json'));

const agents = read('AGENTS.md');
const pick = (tag) => manifest.components.find((component) => component.tags.includes(tag));
const pickerEvent = pick('m-picker').events.find((event) => event.name === 'm-confirm');
check('AGENTS hard rules present', agents.includes('不自己实现按钮') && agents.includes('checked="false"'));
check(
  'retrieval answer covers React props and m-confirm',
  ['DInput', 'onDInput', 'DSwitch', 'onDChange'].every((fact) => agents.includes(fact) || full.includes(fact)) &&
    pickerEvent?.detail === '{ value: string[] }',
  pickerEvent?.detail ?? '',
);

const base = process.argv[2];if (base) {
  const sample = [
    ...links.filter((href) => href.includes('#/components/')).slice(0, 5),
    ...links.filter((href) => href.includes('#/guide')).slice(0, 1),
    ...links.filter((href) => href.includes('#/docs')).slice(0, 1),
    ...links.filter((href) => href.includes('#/components') && !href.includes('#/components/')).slice(0, 1),
    ...links.filter((href) => href.includes('llms-full.txt')).slice(0, 1),
    ...links.filter((href) => href.includes('#/design')).slice(0, 1),
  ];
  for (const href of sample) {
    const url = `${base.replace(/\/+$/, '')}${href.replace('https://anhuitanfei.github.io/acme-ui', '')}`;
    const response = await fetch(url);
    check(`HTTP ${response.status} ${href.replace('https://anhuitanfei.github.io/acme-ui', '')}`, response.ok, String(response.status));
  }
}

if (existsSync(path.join(root, 'apps/docs/dist'))) {
  check('dist/llms.txt exists', existsSync(path.join(root, 'apps/docs/dist/llms.txt')));
  check('dist/llms-full.txt exists', existsSync(path.join(root, 'apps/docs/dist/llms-full.txt')));
  check('dist/components.manifest.json exists', existsSync(path.join(root, 'apps/docs/dist/components.manifest.json')));
}

console.log(failures.length ? `FAILED: ${failures.length}` : 'ALL PASS');
process.exit(failures.length ? 1 : 0);

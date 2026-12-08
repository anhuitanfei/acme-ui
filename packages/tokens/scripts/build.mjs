import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(await readFile(resolve(root, 'src/tokens.json'), 'utf8'));

const kebab = (value) => String(value).replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
const indent = (text, pad = '  ') =>
  text
    .split('\n')
    .filter(Boolean)
    .map((line) => `${pad}${line}`)
    .join('\n');

function resolveRef(value, palette) {
  if (typeof value !== 'string') return value;
  const match = /^([a-z]+)-(\d{2,3})$/.exec(value);
  if (!match) return value;
  const [, family, step] = match;
  return palette[family]?.[step] ? `var(--ui-palette-${family}-${step})` : value;
}

const semanticBaseKeys = [
  'bg',
  'surface',
  'surface-raised',
  'surface-muted',
  'surface-sunken',
  'text',
  'text-muted',
  'text-subtle',
  'text-inverse',
  'label',
  'label-2',
  'label-3',
  'label-4',
  'placeholder',
  'separator',
  'separator-opaque',
  'grouped-bg',
  'grouped-surface',
  'grouped-surface-nested',
  'fill-1',
  'fill-2',
  'fill-3',
  'fill-4',
  'switch-off',
  'scrim',
  'system-green',
  'system-orange',
  'system-red',
  'segmented-thumb',
  'grabber',
  'border',
  'border-subtle',
  'border-strong',
  'overlay',
  'focus-ring',
  'surface-tint-indigo',
  'surface-tint-violet',
  'surface-tint-sky',
  'surface-tint-mint',
  'surface-tint-orange',
  'surface-tint-lemon',
  'surface-tint-pink',
  'surface-tint-lavender',
  'accent-indigo',
  'accent-indigo-soft',
  'accent-violet',
  'accent-violet-soft',
  'accent-sky',
  'accent-sky-soft',
  'accent-mint',
  'accent-mint-soft',
  'accent-orange',
  'accent-orange-soft',
  'accent-lemon',
  'accent-lemon-soft',
  'accent-pink',
  'accent-pink-soft',
  'accent-lavender',
  'accent-lavender-soft',
  'chart-1',
  'chart-2',
  'chart-3',
  'chart-4',
  'chart-5',
  'chart-6',
  'gradient-brand',
  'gradient-hero',
  'gradient-warm',
  'gradient-cool',
  'gradient-mint',
];
const intents = ['primary', 'success', 'warning', 'danger', 'info', 'neutral'];
const intentKeys = ['base', 'hover', 'active', 'disabled', 'soft', 'soft-hover', 'border', 'on'];

function semanticLines(theme) {
  const set = tokens.semantic[theme];
  const lines = semanticBaseKeys.map((key) => {
    const raw = set[key];
    const name = key === 'bg' ? '--ui-color-bg' : `--ui-color-${kebab(key)}`;
    return `${name}: ${resolveRef(raw, tokens.palette)};`;
  });
  for (const intent of intents) {
    for (const key of intentKeys) {
      const name = key === 'base' ? `--ui-color-${intent}` : `--ui-color-${intent}-${kebab(key)}`;
      lines.push(`${name}: ${resolveRef(set[intent][key], tokens.palette)};`);
    }
  }
  return lines;
}

const paletteLines = Object.entries(tokens.palette).flatMap(([family, steps]) =>
  Object.entries(steps).map(([step, value]) => `--ui-palette-${family}-${step}: ${value};`),
);

const fontLines = [
  ...Object.entries(tokens.font.family).map(([key, value]) => `--ui-font-${key}: ${value};`),
  ...Object.entries(tokens.font.size).map(([key, value]) => `--ui-text-${key}: ${value};`),
  ...Object.entries(tokens.font.weight).map(([key, value]) => `--ui-font-weight-${key}: ${value};`),
  ...Object.entries(tokens.font.lineHeight).map(([key, value]) => `--ui-leading-${key}: ${value};`),
  ...Object.entries(tokens.font.letterSpacing).map(([key, value]) => `--ui-tracking-${key}: ${value};`),
];

const shadowAliases = { xs: '1', sm: '1', md: '2', lg: '3', xl: '4' };

const shadowLines = [
  ...Object.entries(tokens.shadow).map(([key, value]) => `--ui-shadow-${key}: ${value};`),
  ...Object.entries(shadowAliases).map(
    ([alias, elevation]) => `--ui-shadow-${alias}: var(--ui-shadow-${elevation});`,
  ),
];

const darkShadowLines = Object.entries(tokens.darkShadow).map(
  ([key, value]) => `--ui-shadow-${key}: ${value};`,
);

const layoutLines = Object.entries(tokens.layout).map(
  ([key, value]) => `--ui-layout-${kebab(key)}: ${value};`,
);

const tokenLines = [
  ...Object.entries(tokens.space).map(([key, value]) => `--ui-space-${key}: ${value};`),
  ...Object.entries(tokens.radius).map(([key, value]) => `--ui-radius-${key}: ${value};`),
  ...shadowLines,
  ...Object.entries(tokens.motion.duration).map(([key, value]) => `--ui-duration-${key}: ${value};`),
  ...Object.entries(tokens.motion.easing).map(([key, value]) => `--ui-ease-${key}: ${value};`),
  ...Object.entries(tokens.zIndex).map(([key, value]) => `--ui-z-${key}: ${value};`),
  ...Object.entries(tokens.breakpoints).map(([key, value]) => `--ui-breakpoint-${key}: ${value};`),
  ...Object.entries(tokens.containerBreakpoints).map(([key, value]) => `--ui-container-${key}: ${value};`),
  ...layoutLines,
];

const tableSharedLines = Object.entries(tokens.table.header).map(
  ([key, value]) => `--ui-table-header-${kebab(key)}: ${value};`,
);
const tableThemeLines = (theme) =>
  Object.entries(tokens.table[theme]).map(([key, value]) => `--ui-table-${kebab(key)}: ${value};`);

function brandLines(brand, theme) {
  const family = tokens.brands[brand];
  const onSolid = theme === 'light' ? '#ffffff' : '#0a0a12';
  const map =
    theme === 'light'
      ? { base: 600, hover: 700, active: 800, disabled: 200, soft: 50, softHover: 100, border: 200 }
      : { base: 400, hover: 300, active: 200, disabled: 900, soft: 950, softHover: 900, border: 800 };
  const ref = (step) => `var(--ui-palette-${family}-${step})`;
  return [
    `--ui-color-primary: ${ref(map.base)};`,
    `--ui-color-primary-hover: ${ref(map.hover)};`,
    `--ui-color-primary-active: ${ref(map.active)};`,
    `--ui-color-primary-disabled: ${ref(map.disabled)};`,
    `--ui-color-primary-soft: ${ref(map.soft)};`,
    `--ui-color-primary-soft-hover: ${ref(map.softHover)};`,
    `--ui-color-primary-border: ${ref(map.border)};`,
    `--ui-color-primary-on: ${onSolid};`,
  ];
}

const baseBlock = [
  '/* Generated from packages/tokens/src/tokens.json. Do not edit by hand. */',
  ':root {',
  indent([
    'color-scheme: light;',
    ...paletteLines,
    '',
    ...fontLines,
    '',
    ...tokenLines,
    '',
    ...semanticLines('light'),
    '',
    ...tableSharedLines,
    ...tableThemeLines('light'),
  ].join('\n')),
  '}',
  '',
  '[data-theme="light"] {',
  indent(['color-scheme: light;', ...semanticLines('light'), '', ...tableThemeLines('light')].join('\n')),
  '}',
  '',
  '[data-theme="dark"] {',
  indent(['color-scheme: dark;', ...semanticLines('dark'), '', ...tableThemeLines('dark'), '', ...darkShadowLines].join('\n')),
  '}',
].join('\n');

const brandBlocks = Object.keys(tokens.brands).flatMap((brand) => {
  const light = `/* Brand: ${brand} (light) */\n[data-brand="${brand}"] {\n${indent(brandLines(brand, 'light').join('\n'))}\n}`;
  const dark = `/* Brand: ${brand} (dark) */\n[data-theme="dark"][data-brand="${brand}"] {\n${indent(brandLines(brand, 'dark').join('\n'))}\n}`;
  return [light, dark];
});

const css = `${baseBlock}\n\n${brandBlocks.join('\n\n')}\n`;

const dist = resolve(root, 'dist');
await mkdir(dist, { recursive: true });
await writeFile(resolve(dist, 'tokens.css'), css);
await copyFile(resolve(root, 'src/tokens.json'), resolve(dist, 'tokens.json'));
await writeFile(
  resolve(dist, 'index.js'),
  `export const tokens = ${JSON.stringify(tokens, null, 2)};\n\nexport const cssText = ${JSON.stringify(css)};\n\nexport const breakpoints = ${JSON.stringify(tokens.breakpoints, null, 2)};\n\nexport const containerBreakpoints = ${JSON.stringify(tokens.containerBreakpoints, null, 2)};\n\nexport default tokens;\n`,
);
await writeFile(resolve(dist, 'css.js'), `export const tokensCSS = ${JSON.stringify(css)};\n`);
await writeFile(resolve(dist, 'css.d.ts'), `export declare const tokensCSS: string;\n`);
await writeFile(
  resolve(dist, 'auto.js'),
  `import { tokensCSS } from './css.js';

const STYLE_ID = 'ui-kit-tokens';
const INJECTED = '__UI_KIT_TOKENS_INJECTED__';

/** Removes the injected token stylesheet. Safe to call when nothing was injected. */
export function removeAutoTokens() {
  if (typeof document === 'undefined') return false;
  const style = document.getElementById(STYLE_ID);
  if (!style) return false;
  style.remove();
  globalThis[INJECTED] = false;
  return true;
}

function injectTokens() {
  if (typeof document === 'undefined') return false;
  const parent = document.head || document.documentElement;
  if (!parent) return false;
  if (document.getElementById(STYLE_ID)) {
    globalThis[INJECTED] = true;
    return true;
  }
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.setAttribute('data-ui-kit', 'tokens');
  style.textContent = tokensCSS;
  parent.appendChild(style);
  globalThis[INJECTED] = true;
  return true;
}

if (!globalThis.__UI_KIT_NO_AUTO_TOKENS__ && !globalThis[INJECTED]) injectTokens();

export { injectTokens as injectAutoTokens, STYLE_ID as TOKENS_STYLE_ID };
`,
);
await writeFile(
  resolve(dist, 'auto.d.ts'),
  `export declare function removeAutoTokens(): boolean;
export declare function injectAutoTokens(): boolean;
export declare const TOKENS_STYLE_ID: string;

declare global {
  var __UI_KIT_NO_AUTO_TOKENS__: boolean | undefined;
  var __UI_KIT_SILENCE_DEPRECATIONS__: boolean | undefined;
}
`,
);
await copyFile(resolve(root, 'src/base.css'), resolve(dist, 'base.css'));
await writeFile(
  resolve(dist, 'index.d.ts'),
  `export interface TokenSet {\n  meta: { name: string; version: string };\n  palette: Record<string, Record<string, string>>;\n  brands: Record<string, string>;\n  defaultBrand: string;\n  semantic: { light: Record<string, unknown>; dark: Record<string, unknown> };\n  table: { header: Record<string, string>; light: Record<string, string>; dark: Record<string, string> };\n  font: Record<string, Record<string, string>>;\n  space: Record<string, string>;\n  radius: Record<string, string>;\n  shadow: Record<string, string>;\n  motion: Record<string, Record<string, string>>;\n  zIndex: Record<string, string>;\n  breakpoints: Record<string, string>;\n  containerBreakpoints: Record<string, string>;\n}\n\nexport declare const tokens: TokenSet;\nexport declare const cssText: string;\nexport declare const breakpoints: Record<string, string>;\nexport declare const containerBreakpoints: Record<string, string>;\nexport default tokens;\n`,
);

console.log(`[tokens] wrote dist/tokens.css (${(css.length / 1024).toFixed(1)} kB), dist/index.js, dist/index.d.ts`);

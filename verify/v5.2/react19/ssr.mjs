import React from 'react';
import { renderToString } from 'react-dom/server';
import { DButton, DInput, DTable } from '@ui-kit/react';
import { MPicker } from '@ui-kit/react/mobile/picker';
import '@ui-kit/desktop';
import '@ui-kit/mobile';
import '@ui-kit/desktop/button';

const html = renderToString(
  React.createElement(
    'main',
    null,
    React.createElement(DButton, { variant: 'primary', disabled: false }, 'Save'),
    React.createElement(DInput, { label: 'Name', value: 'Acme', clearable: true }),
    React.createElement(DTable, { columns: [{ key: 'name', label: 'Name' }], rows: [{ id: 1, name: 'Acme' }] }),
    React.createElement(MPicker, { open: false, title: 'Pick', columns: [{ options: [{ label: 'One', value: '1' }] }] }),
  ),
);

const checks = [
  ['renders host tags', html.includes('<d-button') && html.includes('<d-input') && html.includes('<d-table')],
  ['keeps variant attribute', html.includes('variant="primary"')],
  ['renders boolean true as attribute', html.includes('clearable=""')],
  ['omits false boolean', !html.includes('disabled="false"')],
  ['does not inject style during SSR', !html.includes('<style')],
];

for (const [name, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
console.log(html.slice(0, 260));
if (!checks.every(([, ok]) => ok)) process.exit(1);
console.log('SSR PASS');

import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DButton, DInput, DSwitch, DTable, MPicker } from '@ui-kit/react';
import '@ui-kit/mobile';
import '@ui-kit/tokens/base.css';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'status', label: 'Status', sortable: true },
];
const rows = [
  { id: 1, name: 'Acme', status: 'Active' },
  { id: 2, name: 'Globex', status: 'Paused' },
];
const pickerColumns = [{ options: [{ label: 'One', value: '1' }, { label: 'Two', value: '2' }] }];

function App() {
  const [name, setName] = useState('');
  const [enabled, setEnabled] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [picked, setPicked] = useState('none');
  const [events, setEvents] = useState(0);

  const bump = () => setEvents((value) => value + 1);

  return (
    <main className="stack">
      <h1>React 18 · v5.2</h1>
      <DInput
        label="Name"
        value={name}
        clearable
        onDInput={(event) => {
          setName(event.detail.value);
          bump();
        }}
      />
      <DSwitch
        label="Enabled"
        checked={enabled}
        onDChange={(event) => {
          setEnabled(event.detail.checked);
          bump();
        }}
      />
      <DTable columns={columns} rows={rows} selectable />
      <DButton variant="primary" type="button" onClick={() => setPickerOpen(true)}>
        Pick a value
      </DButton>
      <DButton id="external" variant="secondary" type="button" onClick={() => { setName('External'); bump(); }}>
        Set external name
      </DButton>
      <MPicker
        open={pickerOpen}
        title="Choose"
        columns={pickerColumns}
        value={[]}
        onMConfirm={(event) => {
          setPicked(event.detail.value.join(','));
          setPickerOpen(false);
          bump();
        }}
        onMCancel={() => setPickerOpen(false)}
      />
      <dl className="output">
        <dt>name</dt>
        <dd id="name-value">{name}</dd>
        <dt>enabled</dt>
        <dd id="enabled-value">{String(enabled)}</dd>
        <dt>picked</dt>
        <dd id="picked-value">{picked}</dd>
        <dt>events</dt>
        <dd id="event-count">{events}</dd>
      </dl>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

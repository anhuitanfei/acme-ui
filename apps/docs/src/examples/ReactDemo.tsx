import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Pagination,
  Select,
  Tabs,
  Table,
  Tooltip,
} from '@ui-kit/react-v2';
import type { SelectOption, TabItem, TableColumn, TableRow } from '@ui-kit/core';

const teams: SelectOption[] = [
  { label: 'Engineering', value: 'engineering' },
  { label: 'Design', value: 'design' },
  { label: 'Product', value: 'product' },
];

const columns: TableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
];

const rows: TableRow[] = [
  { name: 'Ada Lovelace', role: 'Engineering', status: 'Active' },
  { name: 'Grace Hopper', role: 'Engineering', status: 'Active' },
  { name: 'Alan Turing', role: 'Research', status: 'Invited' },
];

const tabs: TabItem[] = [
  { id: 'account', label: 'Account' },
  { id: 'team', label: 'Team', badge: 4 },
  { id: 'billing', label: 'Billing' },
];

export function ReactDemo() {
  const [name, setName] = useState('Ada Lovelace');
  const [team, setTeam] = useState('design');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(2);

  return (
    <div style={{ display: 'grid', gap: '20px', maxWidth: '720px' }}>
      <div className="ui-demo-stack">
        <Badge variant="primary" dot>
          React adapter
        </Badge>
        <Tooltip content="This tooltip wraps a React-controlled ui-button.">
          <Button variant="secondary" size="sm">
            Hover me
          </Button>
        </Tooltip>
        <span className="ui-demo-muted">Props → element properties, ui-* events → onUi* props.</span>
      </div>

      <div className="ui-demo-grid">
        <Input
          label="Full name"
          value={name}
          clearable
          hint={`Live value: ${name}`}
          onUiInput={(event) => setName(event.detail.value)}
        />
        <Select
          label="Team"
          options={teams}
          value={team}
          hint={`Selected: ${team}`}
          onUiChange={(event) => setTeam(event.detail.value)}
        />
      </div>

      <Tabs items={tabs} value="team">
        <p slot="panel-account">Account settings panel (React children with slot attributes).</p>
        <p slot="panel-team">Team panel.</p>
        <p slot="panel-billing">Billing panel.</p>
      </Tabs>

      <div className="ui-demo-stack">
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open React dialog
        </Button>
        <span className="ui-demo-muted">Dialog open state is owned by React.</span>
      </div>

      <Dialog
        open={open}
        heading="React-controlled dialog"
        onUiClose={() => setOpen(false)}
      >
        <p style={{ margin: 0 }}>
          The <code>open</code> prop is a Lit property set by the adapter; closing emits
          <code> ui-close</code>, which React handles.
        </p>
        <div slot="footer">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Dialog>

      <Card>
        <span slot="header">Team members</span>
        <span slot="header-actions">
          <Badge variant="success" dot>
            Live
          </Badge>
        </span>
        <Table columns={columns} rows={rows} dense />
      </Card>

      <Pagination page={page} total={96} pageSize={10} onUiChange={(event) => setPage(event.detail.page)} />
    </div>
  );
}

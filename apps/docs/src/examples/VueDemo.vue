<script setup lang="ts">
import { ref } from 'vue';
import {
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Pagination,
  Select,
  Table,
  Tooltip,
} from '@ui-kit/vue-v2';
import type { SelectOption, TableColumn, TableRow } from '@ui-kit/core';

const name = ref('Grace Hopper');
const team = ref('engineering');
const dialogOpen = ref(false);
const page = ref(3);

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

function onName(event: CustomEvent<{ value: string }>) {
  name.value = event.detail.value;
}

function onTeam(event: CustomEvent<{ value: string }>) {
  team.value = event.detail.value;
}

function onPage(event: CustomEvent<{ page: number }>) {
  page.value = event.detail.page;
}
</script>

<template>
  <div style="display: grid; gap: 20px; max-width: 720px">
    <div class="ui-demo-stack">
      <Badge variant="success" dot>Vue adapter</Badge>
      <Tooltip content="This tooltip wraps a Vue-controlled ui-button.">
        <Button variant="secondary" size="sm">Hover me</Button>
      </Tooltip>
      <span class="ui-demo-muted">Props → element properties, ui-* events → Vue @ui-* listeners.</span>
    </div>

    <div class="ui-demo-grid">
      <Input
        label="Full name"
        :value="name"
        clearable
        :hint="`Live value: ${name}`"
        @ui-input="onName"
      />
      <Select
        label="Team"
        :options="teams"
        :value="team"
        :hint="`Selected: ${team}`"
        @ui-change="onTeam"
      />
    </div>

    <div class="ui-demo-stack">
      <Button variant="primary" @click="dialogOpen = true">Open Vue dialog</Button>
      <span class="ui-demo-muted">Dialog open state is owned by Vue refs.</span>
    </div>

    <Dialog
      :open="dialogOpen"
      heading="Vue-controlled dialog"
      @ui-close="dialogOpen = false"
    >
      <p style="margin: 0">
        The <code>open</code> prop is applied as a property by the Vue adapter and
        <code>ui-close</code> is re-emitted as a Vue event.
      </p>
      <template #footer>
        <Button variant="secondary" @click="dialogOpen = false">Close</Button>
      </template>
    </Dialog>

    <Card>
      <template #header>Team members</template>
      <template #header-actions>
        <Badge variant="success" dot>Live</Badge>
      </template>
      <Table :columns="columns" :rows="rows" dense />
    </Card>

    <Pagination :page="page" :total="96" :page-size="10" @ui-change="onPage" />
  </div>
</template>

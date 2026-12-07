<script setup>
import { ref } from 'vue';
import { DButton, DInput, DSwitch, DTable, MPicker } from '@ui-kit/vue';

const name = ref('');
const enabled = ref(false);
const open = ref(false);
const picked = ref('none');
const events = ref(0);

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'status', label: 'Status', sortable: true },
];
const rows = [
  { id: 1, name: 'Acme', status: 'Active' },
  { id: 2, name: 'Globex', status: 'Paused' },
];
const pickerColumns = [{ options: [{ label: 'One', value: '1' }, { label: 'Two', value: '2' }] }];

function onConfirm(event) {
  picked.value = event.detail.value.join(',') || 'empty';
  open.value = false;
  events.value += 1;
}
</script>

<template>
  <main class="stack">
    <h1>Vue 3 · v5.2</h1>
    <DInput v-model="name" label="Name" clearable @d-input="events += 1" />
    <DSwitch v-model="enabled" label="Enabled" @d-change="events += 1" />
    <DTable :columns="columns" :rows="rows" selectable />
    <DButton variant="primary" @click="open = true">Pick a value</DButton>
    <DButton id="external" variant="secondary" @click="name = 'External'">Set external name</DButton>
    <MPicker
      :open="open"
      title="Choose"
      :columns="pickerColumns"
      :value="[]"
      @m-confirm="onConfirm"
      @m-cancel="open = false"
    />
    <dl class="output">
      <dt>name</dt>
      <dd id="name-value">{{ name }}</dd>
      <dt>enabled</dt>
      <dd id="enabled-value">{{ String(enabled) }}</dd>
      <dt>picked</dt>
      <dd id="picked-value">{{ picked }}</dd>
      <dt>events</dt>
      <dd id="event-count">{{ events }}</dd>
    </dl>
  </main>
</template>

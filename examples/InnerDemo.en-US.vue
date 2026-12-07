<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { USelect, type SelectExpose, type SelectOption } from '@uilo/kit-select';

const select = ref<SelectExpose | null>(null);
const value = ref('sh');
const lastOpen = ref('');
const options: SelectOption[] = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
];

const onInnerOpen = (open: boolean): void => {
  lastOpen.value = String(open);
};
</script>

<template>
  <div class="select-inner">
    <USelect
      ref="select"
      v-model="value"
      :options="options"
      :sub-components="{
        dropdown: {
          props: { panelClass: 'select-inner__panel' },
          events: { 'update:open': onInnerOpen },
        },
      }"
    />
    <div class="select-inner__actions">
      <UButton size="sm" @click="select?.open()">Open</UButton>
      <UButton size="sm" @click="select?.subComponents.dropdown?.toggle()"
        >Toggle inner panel</UButton
      >
    </div>
    <p v-if="lastOpen" class="select-inner__hint">Inner update:open: {{ lastOpen }}</p>
  </div>
</template>

<style scoped>
.select-inner {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: min(100%, var(--uilo-size-320));
}

.select-inner__actions {
  display: flex;
  gap: var(--uilo-space-2);
}

.select-inner__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>

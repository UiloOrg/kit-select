<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('sh');
const applied = ref('');
const options: SelectOption[] = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
];

const apply = (): void => {
  applied.value = city.value;
};
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">Suffix action</h3>
      <p class="demo-item__desc">
        suffix sits before the arrow, so the arrow still opens the list.
      </p>
      <USelect v-model="city" :loading="false" name="city" :options="options">
        <template #suffix>
          <UButton size="sm" variant="ghost" circle aria-label="Filter" @click="apply">
            <template #icon><UIcon name="search" size="sm" /></template>
          </UButton>
        </template>
      </USelect>
      <p v-if="applied" class="hint">Filtering: {{ applied }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Prefix icon</h3>
      <p class="demo-item__desc">prefix renders on the left to convey the field meaning.</p>
      <USelect v-model="city" name="city-prefix" :options="options">
        <template #prefix><UIcon name="filter" size="sm" /></template>
      </USelect>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-360));
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc,
.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>

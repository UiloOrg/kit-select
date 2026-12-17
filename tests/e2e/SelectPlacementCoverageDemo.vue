<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const options: SelectOption[] = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
  { label: '深圳', value: 'sz' },
];

const city = ref('');
</script>

<template>
  <div class="placement-lab">
    <USelect
      v-model="city"
      placement="top"
      :adaptive="false"
      :options="options"
      placeholder="固定向上展开"
      aria-label="固定向上展开"
    />
    <p class="placement-lab__value">{{ city }}</p>
  </div>
</template>

<style scoped>
.placement-lab {
  display: grid;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  width: 100%;
  max-width: var(--uilo-size-420);
  padding: var(--uilo-size-320) var(--uilo-space-4) var(--uilo-space-4);
}

.placement-lab__value {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>

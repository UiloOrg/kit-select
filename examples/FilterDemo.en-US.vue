<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('');
const options = [
  { label: 'Shanghai', value: 'sh', group: 'Tier 1' },
  { label: 'Beijing', value: 'bj', group: 'Tier 1' },
  { label: 'Guangzhou', value: 'gz', group: 'Tier 1' },
  { label: 'Shenzhen', value: 'sz', group: 'Tier 1' },
  { label: 'Hangzhou', value: 'hz', group: 'New Tier 1' },
  { label: 'Chengdu', value: 'cd', group: 'New Tier 1' },
];

const filterMethod = (query: string, option: SelectOption): boolean => option.label.includes(query);
</script>

<template>
  <USelect
    v-model="city"
    :options="options"
    filterable
    clearable
    default-first-option
    :filter-method="filterMethod"
    placeholder="Search cities"
  />
</template>

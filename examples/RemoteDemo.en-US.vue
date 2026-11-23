<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('');
const cities: SelectOption[] = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
  { label: 'Guangzhou', value: 'gz' },
  { label: 'Shenzhen', value: 'sz' },
  { label: 'Hangzhou', value: 'hz' },
  { label: 'Chengdu', value: 'cd' },
];

const search = (query: string): Promise<SelectOption[]> =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(cities.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())));
    }, 400);
  });
</script>

<template>
  <USelect
    v-model="city"
    remote
    filterable
    :adaptive="true"
    :debounce="300"
    :remote-method="search"
    loading-text="Searching…"
    empty-text="No options"
    no-data-text="No city"
    no-match-text="No matching city"
    placeholder="Search cities"
  />
</template>

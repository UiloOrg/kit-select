<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectValue } from '@uilo/kit-select';

const value = ref<SelectValue[]>(['sh']);
const options = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
  { label: 'Guangzhou', value: 'gz' },
  { label: 'Shenzhen', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="value"
    multiple
    filterable
    allow-create
    :multiple-limit="3"
    :options="options"
    placeholder="Select cities"
  />
</template>

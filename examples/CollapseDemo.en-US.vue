<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectValue } from '@uilo/kit-select';

const value = ref<SelectValue[]>(['sh', 'bj', 'gz']);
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
    collapse-tags
    :max-collapse-tags="1"
    :options="options"
    placeholder="Select cities"
  />
</template>

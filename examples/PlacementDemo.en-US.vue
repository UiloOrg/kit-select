<script setup lang="ts">
import { ref } from 'vue';

import { USelect } from '@uilo/kit-select';

const city = ref('');
const options = [
  { label: 'Shanghai', value: 'sh' },
  { label: 'Beijing', value: 'bj' },
  { label: 'Guangzhou', value: 'gz' },
  { label: 'Shenzhen', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="city"
    placement="top"
    :adaptive="false"
    :options="options"
    placeholder="Always opens upward"
  />
</template>

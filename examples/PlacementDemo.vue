<script setup lang="ts">
import { ref } from 'vue';

import { USelect } from '@uilo/kit-select';

const city = ref('');
const options = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
  { label: '深圳', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="city"
    placement="top"
    :adaptive="false"
    :options="options"
    placeholder="固定向上展开"
  />
</template>

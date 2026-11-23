<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectValue } from '@uilo/kit-select';

const value = ref<SelectValue[]>(['sh', 'bj', 'gz']);
const options = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
  { label: '深圳', value: 'sz' },
];
</script>

<template>
  <USelect
    v-model="value"
    multiple
    collapse-tags
    :max-collapse-tags="1"
    :options="options"
    placeholder="选择城市"
  />
</template>

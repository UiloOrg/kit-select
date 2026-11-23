<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('');
const options = [
  { label: '上海', value: 'sh', group: '一线城市' },
  { label: '北京', value: 'bj', group: '一线城市' },
  { label: '广州', value: 'gz', group: '一线城市' },
  { label: '深圳', value: 'sz', group: '一线城市' },
  { label: '杭州', value: 'hz', group: '新一线' },
  { label: '成都', value: 'cd', group: '新一线' },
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
    placeholder="搜索城市"
  />
</template>

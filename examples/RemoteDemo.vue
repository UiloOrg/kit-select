<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('');
const cities: SelectOption[] = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
  { label: '深圳', value: 'sz' },
  { label: '杭州', value: 'hz' },
  { label: '成都', value: 'cd' },
];

const search = (query: string): Promise<SelectOption[]> =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(cities.filter((item) => item.label.includes(query)));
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
    loading-text="正在搜索…"
    empty-text="暂无选项"
    no-data-text="暂无城市"
    no-match-text="没有匹配城市"
    placeholder="搜索远程城市"
  />
</template>

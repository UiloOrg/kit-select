<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { USelect, type SelectOption } from '@uilo/kit-select';

const city = ref('sh');
const applied = ref('');
const options: SelectOption[] = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
];

const apply = (): void => {
  applied.value = city.value;
};
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">后缀操作按钮</h3>
      <p class="demo-item__desc">suffix 位于下拉箭头之前，可放筛选等操作，箭头仍可展开。</p>
      <USelect v-model="city" :loading="false" name="city" :options="options">
        <template #suffix>
          <UButton size="sm" variant="ghost" circle aria-label="筛选" @click="apply">
            <template #icon><UIcon name="search" size="sm" /></template>
          </UButton>
        </template>
      </USelect>
      <p v-if="applied" class="hint">当前筛选：{{ applied }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">前缀图标</h3>
      <p class="demo-item__desc">prefix 放在控件左侧，用于表达字段语义。</p>
      <USelect v-model="city" name="city-prefix" :options="options">
        <template #prefix><UIcon name="filter" size="sm" /></template>
      </USelect>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-360));
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc,
.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>

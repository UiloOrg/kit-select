<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { USelect } from '@uilo/kit-select';

const locale = ref('zh-CN');
const options = [
  { label: '中文', value: 'zh-CN' },
  { label: 'English', value: 'en-US' },
  { label: '日本語（暂不可用）', value: 'ja-JP', disabled: true },
];
</script>

<template>
  <div class="demo">
    <UFormField label="界面语言" html-for="locale">
      <USelect id="locale" v-model="locale" :options="options" />
    </UFormField>
    <USelect :options="options" placeholder="请选择语言" />
    <USelect :options="options" size="sm" disabled model-value="zh-CN" />
    <USelect :options="options" invalid model-value="en-US" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: 420px;
}
</style>

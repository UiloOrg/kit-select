<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { ref } from 'vue';

import { USelect } from '@uilo/kit-select';

const locale = ref('zh-CN');
const options = [
  { label: 'Chinese', value: 'zh-CN' },
  { label: 'English', value: 'en-US' },
  { label: 'Japanese (unavailable)', value: 'ja-JP', disabled: true },
];
</script>

<template>
  <div class="demo">
    <UFormField label="Interface language" html-for="locale">
      <USelect id="locale" v-model="locale" :options="options" />
    </UFormField>
    <USelect :options="options" placeholder="Select a language" />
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

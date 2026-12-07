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
    <section class="demo-item">
      <h3 class="demo-item__title">配合表单字段</h3>
      <UFormField label="界面语言" html-for="locale">
        <USelect
          id="locale"
          v-model="locale"
          :options="options"
          required
          aria-describedby="locale-help"
        />
      </UFormField>
      <p id="locale-help" class="demo-hint">选择后立即生效，可用于切换界面语言。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">占位提示</h3>
      <USelect :options="options" aria-label="界面语言" placeholder="请选择语言" />
    </section>
    <section class="demo-item">
      <h3 id="locale-external-label" class="demo-item__title">外部标签</h3>
      <USelect
        :options="options"
        aria-labelledby="locale-external-label"
        placeholder="由标题提供名称"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <USelect :options="options" size="sm" disabled model-value="zh-CN" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <USelect :options="options" invalid model-value="en-US" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>

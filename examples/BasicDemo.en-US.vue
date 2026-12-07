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
    <section class="demo-item">
      <h3 class="demo-item__title">With form field</h3>
      <UFormField label="Interface language" html-for="locale">
        <USelect
          id="locale"
          v-model="locale"
          :options="options"
          required
          aria-describedby="locale-help"
        />
      </UFormField>
      <p id="locale-help" class="demo-hint">
        Takes effect immediately and switches the interface language.
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Placeholder</h3>
      <USelect :options="options" aria-label="Interface language" placeholder="Select a language" />
    </section>
    <section class="demo-item">
      <h3 id="locale-external-label" class="demo-item__title">External label</h3>
      <USelect
        :options="options"
        aria-labelledby="locale-external-label"
        placeholder="Named by the heading"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <USelect :options="options" size="sm" disabled model-value="zh-CN" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Invalid</h3>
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

<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { computed } from 'vue';

import type { Emits, Props } from './select.types';

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  placeholder: '',
  disabled: false,
  invalid: false,
});
const emit = defineEmits<Emits>();

const size = useComponentSize(props, ['sm', 'md', 'lg']);

const model = computed({
  get: () => String(props.modelValue ?? ''),
  set: (value: string) => emit('update:modelValue', value),
});
</script>

<template>
  <div
    class="u-select"
    :class="[`u-select--${size}`, { 'is-disabled': disabled, 'is-invalid': invalid }]"
  >
    <select
      :id="id"
      v-model="model"
      class="u-select__control"
      :name="name"
      :disabled="disabled"
      v-bind="invalid ? { 'aria-invalid': 'true' } : {}"
      @change="emit('change', ($event.target as HTMLSelectElement).value)"
    >
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
      >
        {{ option.label }}
      </option>
    </select>
    <span class="u-select__arrow" aria-hidden="true" />
  </div>
</template>

<style scoped>
.u-select {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
  border: 1px solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
}

.u-select:focus-within {
  border-color: var(--uilo-color-action-primary);
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: 1px;
}

.u-select.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-select.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
}

.u-select--sm {
  height: var(--uilo-control-height-sm);
  font-size: var(--uilo-font-size-12);
}

.u-select--md {
  height: var(--uilo-control-height-md);
  font-size: var(--uilo-font-size-13);
}

.u-select--lg {
  height: var(--uilo-control-height-lg);
  font-size: var(--uilo-font-size-14);
}

.u-select__control {
  width: 100%;
  height: 100%;
  padding: 0 calc(var(--uilo-space-6) + var(--uilo-space-2)) 0 var(--uilo-space-3);
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  appearance: none;
  cursor: pointer;
}

.u-select.is-disabled .u-select__control {
  cursor: not-allowed;
}

.u-select__arrow {
  position: absolute;
  right: var(--uilo-space-3);
  width: 8px;
  height: 8px;
  border-right: 1.5px solid var(--uilo-color-text-muted);
  border-bottom: 1.5px solid var(--uilo-color-text-muted);
  transform: translateY(-2px) rotate(45deg);
  pointer-events: none;
}
</style>

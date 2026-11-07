# USelect Select

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Native select wrapper with placeholder, disabled options and sizes.

- Category：Form
- Since：0.1.0
- Docs：[select](../../../docs/en/components/select.md)

## Install

```bash
pnpm add @uilo/kit-select
```

Import styles：

```ts
import '@uilo/kit-select/style.css';
```

## Usage

```vue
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
```

## API

### Props

| Prop           | Type             | Default | Description                                  |
| -------------- | ---------------- | ------- | -------------------------------------------- |
| `modelValue?`  | `string          | number` | `''`                                         | Bound value. |
| `options`      | `SelectOption[]` | `—`     | Option list.                                 |
| `size?`        | `'sm'            | 'md'    | 'lg'`                                        | `'md'`       | Control height. |
| `placeholder?` | `string`         | `—`     | Placeholder option shown for an empty value. |
| `disabled?`    | `boolean`        | `false` | Whether interaction is disabled.             |
| `invalid?`     | `boolean`        | `false` | Invalid state.                               |
| `id?`          | `string`         | `—`     | Native id.                                   |
| `name?`        | `string`         | `—`     | Native name.                                 |

### Events

| Event               | Payload           | Description                              |
| ------------------- | ----------------- | ---------------------------------------- |
| `update:modelValue` | `[value: string]` | Emitted when the selected value changes. |
| `change`            | `[value: string]` | Native change event.                     |

## Examples

- `BasicDemo.en-US.vue`: Basic usage

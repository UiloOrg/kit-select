# USelect 选择器

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

原生 select 封装，支持占位、禁用项与尺寸。

- 分类：表单
- 起始版本：0.1.0
- 文档：[select](../../../docs/components/select.md)

## 安装

```bash
pnpm add @uilo/kit-select
```

按需引入样式：

```ts
import '@uilo/kit-select/style.css';
```

## 使用

```vue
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
```

## API

### 属性

| 属性           | 类型             | 默认值  | 说明             |
| -------------- | ---------------- | ------- | ---------------- |
| `modelValue?`  | `string          | number` | `''`             | 双向绑定值。 |
| `options`      | `SelectOption[]` | `—`     | 选项列表。       |
| `size?`        | `'sm'            | 'md'    | 'lg'`            | `'md'`       | 控件高度。 |
| `placeholder?` | `string`         | `—`     | 空值时的占位项。 |
| `disabled?`    | `boolean`        | `false` | 是否禁用。       |
| `invalid?`     | `boolean`        | `false` | 错误态。         |
| `id?`          | `string`         | `—`     | 原生 id。        |
| `name?`        | `string`         | `—`     | 原生 name。      |

### 事件

| 事件                | 参数              | 说明               |
| ------------------- | ----------------- | ------------------ |
| `update:modelValue` | `[value: string]` | 选中值变化。       |
| `change`            | `[value: string]` | 原生 change 事件。 |

## 示例

- `BasicDemo.vue`：基础用法

# USelect Select

English | [简体中文](https://github.com/UiloOrg/kit-select/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Native select wrapper with placeholder, disabled options and sizes.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-select](https://github.com/UiloOrg/kit-select)

## Install

```bash
pnpm add @uilo/kit-select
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
    <section class="demo-item">
      <h3 class="demo-item__title">With form field</h3>
      <UFormField label="Interface language" html-for="locale">
        <USelect id="locale" v-model="locale" :options="options" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Placeholder</h3>
      <USelect :options="options" placeholder="Select a language" />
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
  max-width: 420px;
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
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Prefix and suffix
- `FilterDemo.en-US.vue`: Local filter
- `MultipleDemo.en-US.vue`: Multiple
- `RemoteDemo.en-US.vue`: Remote search
- `CollapseDemo.en-US.vue`: Collapsed tags
- `PlacementDemo.en-US.vue`: Fixed placement
- `InnerDemo.en-US.vue`: Inner dropdown

## API

### Props

| Prop                  | Type                                               | Default    | Description                                  |
| --------------------- | -------------------------------------------------- | ---------- | -------------------------------------------- |
| `modelValue?`         | `SelectValue \| SelectValue[]`                     | `''`       | Bound value.                                 |
| `options`             | `SelectOption[]`                                   | `—`        | Option list.                                 |
| `size?`               | `'sm' \| 'md' \| 'lg'`                             | `'md'`     | Control height.                              |
| `placeholder?`        | `string`                                           | `—`        | Placeholder option shown for an empty value. |
| `disabled?`           | `boolean`                                          | `false`    | Whether interaction is disabled.             |
| `invalid?`            | `boolean`                                          | `false`    | Invalid state.                               |
| `multiple?`           | `boolean`                                          | `false`    | —                                            |
| `filterable?`         | `boolean`                                          | `false`    | —                                            |
| `remote?`             | `boolean`                                          | `false`    | —                                            |
| `remoteMethod?`       | `(query: string) => Promise<SelectOption[]>`       | `—`        | —                                            |
| `debounce?`           | `number`                                           | `300`      | —                                            |
| `emptyText?`          | `string`                                           | `—`        | —                                            |
| `loadingText?`        | `string`                                           | `—`        | —                                            |
| `id?`                 | `string`                                           | `—`        | Native id.                                   |
| `name?`               | `string`                                           | `—`        | Native name.                                 |
| `clearable?`          | `boolean`                                          | `false`    | —                                            |
| `multipleLimit?`      | `number`                                           | `0`        | —                                            |
| `collapseTags?`       | `boolean`                                          | `false`    | —                                            |
| `maxCollapseTags?`    | `number`                                           | `1`        | —                                            |
| `filterMethod?`       | `(query: string, option: SelectOption) => boolean` | `—`        | —                                            |
| `loading?`            | `boolean`                                          | `false`    | —                                            |
| `noDataText?`         | `string`                                           | `—`        | —                                            |
| `noMatchText?`        | `string`                                           | `—`        | —                                            |
| `allowCreate?`        | `boolean`                                          | `false`    | —                                            |
| `defaultFirstOption?` | `boolean`                                          | `false`    | —                                            |
| `placement?`          | `'bottom' \| 'top'`                                | `'bottom'` | —                                            |
| `adaptive?`           | `boolean`                                          | `true`     | —                                            |
| `subComponents?`      | `SubComponents`                                    | `—`        | Subcomponent configuration.                  |

### Events

| Event               | Payload                                 | Description                              |
| ------------------- | --------------------------------------- | ---------------------------------------- |
| `update:modelValue` | `[value: SelectValue \| SelectValue[]]` | Emitted when the selected value changes. |
| `change`            | `[value: SelectValue \| SelectValue[]]` | Native change event.                     |
| `search`            | `[query: string]`                       | —                                        |
| `clear`             | `[]`                                    | —                                        |
| `removeTag`         | `[value: SelectValue]`                  | —                                        |
| `visibleChange`     | `[visible: boolean]`                    | —                                        |

### Exposed API

| Method          | Type                                   | Description |
| --------------- | -------------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`                  | —           |
| `subComponents` | `{ dropdown: DropdownExpose \| null }` | —           |
| `focus`         | `() => void`                           | —           |
| `open`          | `() => void`                           | —           |
| `close`         | `() => void`                           | —           |
| `clear`         | `() => void`                           | —           |

### Slots

| Slot     | Payload                                       | Description                                                     |
| -------- | --------------------------------------------- | --------------------------------------------------------------- |
| `prefix` | —                                             | Leading content inside the control.                             |
| `suffix` | —                                             | Trailing content inside the control, before the dropdown arrow. |
| `option` | `option: SelectOption`<br>`selected: boolean` | Custom option content.                                          |

### Type definitions

#### `SelectValue`

选择值。

```ts
string | number;
```

#### `SelectOption`

下拉选项。

| Field       | Type               | Default | Description                            |
| ----------- | ------------------ | ------- | -------------------------------------- |
| `label`     | `string`           | `—`     | 显示文本。                             |
| `value`     | `string \| number` | `—`     | 选项值。                               |
| `disabled?` | `boolean`          | `—`     | 是否禁用。                             |
| `group?`    | `string`           | `—`     | 分组标题；相同分组标题的选项连续渲染。 |

#### `SubComponents`

内部组件配置。

| Field       | Type                 | Default | Description    |
| ----------- | -------------------- | ------- | -------------- |
| `dropdown?` | `SelectDropdownPart` | `—`     | 内部下拉菜单。 |

#### `SelectDropdownPart`

内部下拉菜单配置。

| Field     | Type                           | Default | Description      |
| --------- | ------------------------------ | ------- | ---------------- |
| `props?`  | `Partial<DropdownProps>`       | `—`     | 下拉菜单 props。 |
| `events?` | `EventHandlers<DropdownEmits>` | `—`     | 下拉菜单事件。   |

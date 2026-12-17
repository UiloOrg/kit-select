<script setup lang="ts">
import { ref } from 'vue';

import { USelect, type SelectExpose, type SelectOption } from '@uilo/kit-select';

const options: SelectOption[] = [
  { label: 'Alpha', value: 'a' },
  { label: 'Beta', value: 'b' },
  { label: 'Gamma', value: 'c' },
  { label: 'Delta', value: 'd', disabled: true },
];

const disabledOnlyOptions: SelectOption[] = [
  { label: '甲', value: 'x', disabled: true },
  { label: '乙', value: 'y', disabled: true },
];

const exposeRef = ref<SelectExpose | null>(null);
const exposeValue = ref('a');
const exposeInfo = ref('');
const visibleLog = ref('');

const readExpose = (): void => {
  const root = exposeRef.value?.root;
  const dropdown = exposeRef.value?.subComponents.dropdown;
  exposeInfo.value = `${root?.classList.contains('u-select') ? 'root' : 'none'}|${dropdown ? 'dropdown' : 'none'}`;
};

const focusExpose = (): void => {
  exposeRef.value?.focus();
};

const clearExpose = (): void => {
  exposeRef.value?.clear();
};

const openExpose = (): void => {
  exposeRef.value?.open();
};

const closeExpose = (): void => {
  exposeRef.value?.close();
};

const onVisible = (visible: boolean): void => {
  visibleLog.value = visible ? 'open' : 'close';
};

const emptyValue = ref('');
const createValue = ref('');
const multiValue = ref<string[]>(['a']);
const sheetValue = ref<string[]>(['a']);
const sheetRef = ref<SelectExpose | null>(null);
const slotsValue = ref('');
const unknownValue = ref('ghost');
const allDisabledValue = ref('');
const typeaheadValue = ref('');
const disabledRef = ref<SelectExpose | null>(null);
const disabledValue = ref('a');
const unmountValue = ref('a');
const showUnmountSelect = ref(true);
const remoteValue = ref('');
const remoteSearchCount = ref(0);

const sheetClear = (): void => {
  sheetRef.value?.clear();
};

const clearDisabled = (): void => {
  disabledRef.value?.clear();
};

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const remoteSearch = async (query: string): Promise<SelectOption[]> => {
  remoteSearchCount.value += 1;
  await wait(600);
  const keyword = query.trim().toLowerCase();
  return options.filter(
    (option) => !option.disabled && option.label.toLowerCase().includes(keyword),
  );
};
</script>

<template>
  <div class="lab">
    <section id="sc-expose" class="lab-item">
      <div class="lab-actions">
        <button id="sc-expose-read" class="lab-button" type="button" @click="readExpose">
          读取实例
        </button>
        <button id="sc-expose-focus" class="lab-button" type="button" @click="focusExpose">
          聚焦
        </button>
        <button id="sc-expose-clear" class="lab-button" type="button" @click="clearExpose">
          清空
        </button>
        <button id="sc-expose-open" class="lab-button" type="button" @click="openExpose">
          打开
        </button>
        <button id="sc-expose-close" class="lab-button" type="button" @click="closeExpose">
          关闭
        </button>
      </div>
      <USelect
        id="sc-expose-input"
        ref="exposeRef"
        v-model="exposeValue"
        :options="options"
        clearable
        name="expose"
        placeholder="实例接口"
        aria-label="实例接口"
        @visible-change="onVisible"
      />
      <p id="sc-expose-info" class="lab-info">{{ exposeInfo }}</p>
      <p id="sc-expose-value" class="lab-info">{{ exposeValue }}|{{ visibleLog }}</p>
    </section>

    <section id="sc-empty" class="lab-item">
      <USelect
        v-model="emptyValue"
        filterable
        :options="[]"
        no-data-text="暂无数据"
        no-match-text="无匹配数据"
        placeholder="空选项"
        aria-label="空选项"
      />
    </section>

    <section id="sc-create" class="lab-item">
      <USelect
        v-model="createValue"
        filterable
        allow-create
        clearable
        :options="options"
        placeholder="可创建"
        aria-label="可创建"
      />
      <p id="sc-create-value" class="lab-info">{{ createValue }}</p>
    </section>

    <section id="sc-multi" class="lab-item">
      <USelect
        v-model="multiValue"
        multiple
        filterable
        allow-create
        clearable
        :multiple-limit="3"
        :options="options"
        placeholder="多选"
        aria-label="多选"
      />
      <p id="sc-multi-value" class="lab-info">{{ multiValue.join(',') }}</p>
    </section>

    <section id="sc-sheet" class="lab-item">
      <div class="lab-actions">
        <button id="sc-sheet-clear" class="lab-button" type="button" @click="sheetClear">
          清空草稿
        </button>
      </div>
      <USelect
        ref="sheetRef"
        v-model="sheetValue"
        multiple
        filterable
        allow-create
        clearable
        mobile-mode="sheet"
        :options="options"
        placeholder="移动面板"
        aria-label="移动面板"
      />
      <p id="sc-sheet-value" class="lab-info">{{ sheetValue.join(',') }}</p>
    </section>

    <section id="sc-slots" class="lab-item">
      <USelect v-model="slotsValue" :options="options" placeholder="插槽" aria-label="插槽">
        <template #prefix><span class="lab-prefix">P</span></template>
        <template #suffix>
          <button id="sc-suffix-btn" class="lab-button" type="button" aria-label="后缀操作">
            S
          </button>
        </template>
      </USelect>
    </section>

    <section id="sc-unknown" class="lab-item">
      <USelect v-model="unknownValue" :options="options" placeholder="未知值" aria-label="未知值" />
    </section>

    <section id="sc-all-disabled" class="lab-item">
      <USelect
        v-model="allDisabledValue"
        :options="disabledOnlyOptions"
        placeholder="全禁用选项"
        aria-label="全禁用选项"
      />
    </section>

    <section id="sc-typeahead" class="lab-item">
      <USelect
        v-model="typeaheadValue"
        :options="options"
        placeholder="键盘输入"
        aria-label="键盘输入"
      />
    </section>

    <section id="sc-disabled" class="lab-item">
      <div class="lab-actions">
        <button id="sc-disabled-clear" class="lab-button" type="button" @click="clearDisabled">
          清空禁用
        </button>
      </div>
      <USelect
        ref="disabledRef"
        v-model="disabledValue"
        :options="options"
        disabled
        placeholder="禁用控件"
        aria-label="禁用控件"
      />
    </section>

    <section id="sc-unmount" class="lab-item">
      <button
        id="sc-unmount-btn"
        class="lab-button"
        type="button"
        @click="showUnmountSelect = false"
      >
        卸载
      </button>
      <USelect
        v-if="showUnmountSelect"
        v-model="unmountValue"
        :options="options"
        placeholder="卸载目标"
        aria-label="卸载目标"
      />
    </section>

    <section id="sc-remote" class="lab-item">
      <USelect
        v-model="remoteValue"
        filterable
        remote
        :remote-method="remoteSearch"
        :debounce="100"
        loading-text="加载中"
        empty-text="空"
        no-data-text="无数据"
        no-match-text="无匹配"
        placeholder="远程搜索"
        aria-label="远程搜索"
      />
      <p id="sc-remote-value" class="lab-info">{{ remoteValue }}|{{ remoteSearchCount }}</p>
    </section>
  </div>
</template>

<style scoped>
.lab {
  display: grid;
  gap: var(--uilo-space-6);
  box-sizing: border-box;
  width: 100%;
  max-width: var(--uilo-size-420);
  padding: var(--uilo-space-4);
}

.lab-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.lab-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.lab-button {
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

.lab-info {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.lab-prefix {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>

<script lang="ts">
import type { DrawerEmits, MobileDrawerProps } from '@uilo/kit-drawer';
import type { DropdownEmits, DropdownExpose, DropdownProps } from '@uilo/kit-dropdown';
import type { EventHandlers } from '@uilo/kit-sub-components';

/**
 * 下拉选项。
 * @en Dropdown option.
 */
export interface SelectOption {
  /**
   * 显示文本。
   * @en Display text.
   */
  label: string;
  /**
   * 选项值。
   * @en Option value.
   */
  value: string | number;
  /**
   * 是否禁用。
   * @en Whether disabled.
   */
  disabled?: boolean;
  /**
   * 分组标题；相同分组标题的选项连续渲染。
   * @en Group title; options with the same title render consecutively.
   */
  group?: string;
}

/**
 * 选择值。
 * @en Selected value.
 */
export type SelectValue = string | number;

/**
 * 内部下拉菜单配置。
 * @en Internal dropdown configuration.
 */
export interface SelectDropdownPart {
  /**
   * 下拉菜单 props。
   * @en Dropdown props.
   */
  props?: Partial<DropdownProps>;
  /**
   * 下拉菜单事件。
   * @en Dropdown events.
   */
  events?: EventHandlers<DropdownEmits>;
}

/**
 * 内部抽屉配置。
 * @en Internal drawer configuration.
 */
export interface SelectDrawerPart {
  props?: Partial<MobileDrawerProps>;
  events?: EventHandlers<DrawerEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部下拉菜单。
   * @en Internal dropdown.
   */
  dropdown?: SelectDropdownPart;
  /**
   * 内部抽屉。
   * @en Internal drawer.
   */
  drawer?: SelectDrawerPart;
}

/** 下拉选择属性。 */
export interface Props {
  /**
   * 双向绑定值；多选时为数组。
   * @default ''
   */
  modelValue?: SelectValue | SelectValue[];
  /** 选项列表。 */
  options: SelectOption[];
  /**
   * 控件高度。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /** 空值时的占位项。 */
  placeholder?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 错误态。
   * @default false
   */
  invalid?: boolean;
  /**
   * 是否必填（ARIA）。
   * @default false
   * @en Whether required (ARIA).
   */
  required?: boolean;
  /**
   * 无可见标签时的可访问名称。
   * @en Accessible name when no visible label is available.
   */
  ariaLabel?: string;
  /**
   * 关联可见标签的 id。
   * @en Id of the visible label.
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @en Id of the hint or error text.
   */
  ariaDescribedby?: string;
  /**
   * 是否多选。
   * @default false
   */
  multiple?: boolean;
  /**
   * 是否可输入关键词筛选。
   * @default false
   */
  filterable?: boolean;
  /**
   * 是否远程搜索（配合 `remoteMethod`）。
   * @default false
   */
  remote?: boolean;
  /**
   * 远程搜索方法，返回匹配的选项。
   */
  remoteMethod?: (query: string) => Promise<SelectOption[]>;
  /**
   * 远程搜索防抖毫秒数。
   * @default 300
   */
  debounce?: number;
  /** 无匹配项时的文案。 */
  emptyText?: string;
  /** 远程加载中的文案。 */
  loadingText?: string;
  /** 原生 id。 */
  id?: string;
  /** 原生 name；提交时写入隐藏 input。 */
  name?: string;
  /**
   * 是否显示清除按钮。
   * @default false
   */
  clearable?: boolean;
  /**
   * 多选上限；0 表示不限制。
   * @default 0
   */
  multipleLimit?: number;
  /**
   * 多选时是否折叠超出数量的标签。
   * @default false
   */
  collapseTags?: boolean;
  /**
   * 折叠时展示的标签数量。
   * @default 1
   */
  maxCollapseTags?: number;
  /**
   * 自定义本地筛选逻辑。
   */
  filterMethod?: (query: string, option: SelectOption) => boolean;
  /**
   * 受控加载状态（与远程加载状态合并）。
   * @default false
   */
  loading?: boolean;
  /** 无选项时的文案。 */
  noDataText?: string;
  /** 有筛选词但无匹配项时的文案。 */
  noMatchText?: string;
  /**
   * 是否允许创建不存在的选项（需配合 `filterable`）。
   * @default false
   */
  allowCreate?: boolean;
  /**
   * 打开时是否默认高亮第一项。
   * @default false
   */
  defaultFirstOption?: boolean;
  /**
   * 面板首选展开方向。
   * @default 'bottom'
   */
  placement?: 'bottom' | 'top';
  /**
   * 空间不足时是否自动翻转方向。
   * @default true
   */
  adaptive?: boolean;
  /**
   * 移动面板模式；`auto` 按输入能力切换。
   * @default 'auto'
   * @en Mobile panel mode; `auto` follows the input capability.
   */
  mobileMode?: 'auto' | 'popover' | 'sheet';
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
  subComponents?: SubComponents;
}

/** 下拉选择事件。 */
export interface Emits {
  /** 选中值变化。 */
  'update:modelValue': [value: SelectValue | SelectValue[]];
  /** 选中值变化（同原生 change）。 */
  change: [value: SelectValue | SelectValue[]];
  /** 输入筛选关键词。 */
  search: [query: string];
  /** 点击清除。 */
  clear: [];
  /** 多选移除标签。 */
  removeTag: [value: SelectValue];
  /** 面板展开状态变化。 */
  visibleChange: [visible: boolean];
}

/** 下拉选择插槽。 */
export interface Slots {
  /**
   * 左侧内容。
   * @en Leading content inside the control.
   */
  prefix: () => unknown;
  /**
   * 右侧内容，位于下拉箭头之前。
   * @en Trailing content inside the control, before the dropdown arrow.
   */
  suffix: () => unknown;
  /**
   * 自定义选项内容。
   * @en Custom option content.
   */
  option: (scope: { option: SelectOption; selected: boolean }) => unknown;
}

/** 下拉选择暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: { dropdown: DropdownExpose | null };
  /** 聚焦控件。 */
  focus: () => void;
  /** 打开面板。 */
  open: () => void;
  /** 关闭面板。 */
  close: () => void;
  /** 清空值。 */
  clear: () => void;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { UDrawerActions, UDrawerMobile, useMobileDrawer } from '@uilo/kit-drawer';
import { UDropdown } from '@uilo/kit-dropdown';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, onBeforeUnmount, ref, useSlots, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: '',
  size: 'md',
  id: '',
  name: '',
  remoteMethod: undefined,
  filterMethod: undefined,
  noDataText: '',
  noMatchText: '',
  options: () => [],
  placeholder: '',
  disabled: false,
  invalid: false,
  required: false,
  ariaLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  multiple: false,
  filterable: false,
  remote: false,
  debounce: 300,
  emptyText: '',
  loadingText: '',
  multipleLimit: 0,
  collapseTags: false,
  maxCollapseTags: 1,
  allowCreate: false,
  defaultFirstOption: false,
  placement: 'bottom',
  adaptive: true,
  mobileMode: undefined,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('USelect', rawProps);
const slots = useSlots();
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'USelect');
const { locale } = useUiloLocale();

const open = ref(false);
const { isSheet, sheetOpen, popoverOpen } = useMobileDrawer({
  open: () => open.value,
  mode: () => props.mobileMode,
});
const query = ref('');
const activeIndex = ref(-1);
const remoteLoading = ref(false);
const isLoading = computed(() => props.loading || remoteLoading.value);
const remoteOptions = ref<SelectOption[]>([]);
const labelCache = ref<Record<string, string>>({});
const rootEl = ref<HTMLElement | null>(null);
const inputEl = ref<HTMLInputElement | null>(null);
const listId = useId('u-select-list');
const openVersion = ref(0);
const currentPlacement = ref<'bottom' | 'top'>('bottom');
const dropdownRef = ref<DropdownExpose | null>(null);

const dropdownProps = computed<Partial<DropdownProps>>(() => {
  const inner = props.subComponents?.dropdown;
  const { panelClass, ...rest } = inner?.props ?? {};
  const own: Partial<DropdownProps> = {
    open: popoverOpen.value,
    manual: true,
    block: true,
    matchWidth: true,
    contentRole: 'listbox',
    ariaMultiselectable: props.multiple,
    panelId: listId,
    placement: currentPlacement.value === 'top' ? 'top-start' : 'bottom-start',
    adaptive: props.adaptive,
  };
  const merged = mergeSubProps(rest, own);
  return { ...merged, panelClass: ['u-select__panel', panelClass].filter(Boolean).join(' ') };
});

const onOpenChange = (value: boolean): void => {
  open.value = value;
};

const dropdownEvents = computed(() =>
  mergeSubEvents(props.subComponents?.dropdown?.events, {
    'update:open': onOpenChange,
  }),
);

const drawerProps = computed<MobileDrawerProps>(
  () =>
    mergeSubProps(props.subComponents?.drawer?.props ?? {}, {
      open: sheetOpen.value,
      withHeader: false,
      label: props.ariaLabel || props.placeholder || undefined,
    }) as MobileDrawerProps,
);

let searchTimer: ReturnType<typeof setTimeout> | undefined;
let typeTimer: ReturnType<typeof setTimeout> | undefined;
let typeBuffer = '';
let requestId = 0;

const values = computed<SelectValue[]>(() => {
  if (props.multiple) return Array.isArray(props.modelValue) ? props.modelValue : [];
  const value = props.modelValue;
  return value === undefined || value === null || value === '' || Array.isArray(value)
    ? []
    : [value];
});

const draftValues = ref<SelectValue[]>([]);
const isDraftMode = computed(() => props.multiple && isSheet.value && open.value);
const displayValues = computed(() => (isDraftMode.value ? draftValues.value : values.value));
const syncDraft = (): void => {
  draftValues.value = [...values.value];
};
watch([open, isSheet], ([isOpen, sheet]) => {
  if (isOpen && sheet && props.multiple) syncDraft();
});

const sourceOptions = computed<SelectOption[]>(() =>
  props.remote ? remoteOptions.value : props.options,
);

const allOptions = computed<SelectOption[]>(() => {
  const map = new Map<string, SelectOption>();
  for (const option of [...props.options, ...remoteOptions.value]) {
    map.set(String(option.value), option);
  }
  return [...map.values()];
});

const same = (a: SelectValue, b: SelectValue): boolean => String(a) === String(b);

const labelOf = (value: SelectValue): string =>
  allOptions.value.find((option) => same(option.value, value))?.label ??
  labelCache.value[String(value)] ??
  String(value);

const selectedOptions = computed(() =>
  displayValues.value.map((value) => ({ value, label: labelOf(value) })),
);

const isFiltering = computed(() => props.filterable && open.value);
const inputValue = computed(() => {
  if (isFiltering.value) return query.value;
  if (props.multiple) return '';
  return selectedOptions.value[0]?.label ?? '';
});

const visibleOptions = computed<SelectOption[]>(() => {
  if (!props.filterable || props.remote) return sourceOptions.value;
  const keyword = query.value.trim();
  if (!keyword) return sourceOptions.value;
  if (props.filterMethod) {
    return sourceOptions.value.filter((option) => props.filterMethod?.(keyword, option));
  }
  const lower = keyword.toLowerCase();
  return sourceOptions.value.filter((option) => option.label.toLowerCase().includes(lower));
});

const isSelected = (option: SelectOption): boolean =>
  displayValues.value.some((value) => same(value, option.value));

const limitReached = computed(
  () =>
    props.multiple && props.multipleLimit > 0 && displayValues.value.length >= props.multipleLimit,
);

const optionDisabled = (option: SelectOption): boolean =>
  Boolean(option.disabled) || (limitReached.value && !isSelected(option));

const tagsExpanded = ref(false);
const shownTags = computed(() => {
  if (!props.multiple || !props.collapseTags || tagsExpanded.value) return selectedOptions.value;
  return selectedOptions.value.slice(0, Math.max(1, props.maxCollapseTags));
});
const hiddenTagCount = computed(() => selectedOptions.value.length - shownTags.value.length);
const moreText = computed(() =>
  locale.value.common.moreItems.replace('{count}', String(hiddenTagCount.value)),
);

const showCreate = computed(() => {
  if (!props.allowCreate || !props.filterable) return false;
  const keyword = query.value.trim();
  if (!keyword) return false;
  return !visibleOptions.value.some(
    (option) => option.label === keyword || String(option.value) === keyword,
  );
});

const emptyMessage = computed(() => {
  if (query.value.trim()) {
    return props.noMatchText || props.emptyText || locale.value.common.empty;
  }
  return props.noDataText || props.emptyText || locale.value.common.empty;
});

const optionGroups = computed(() => {
  const groups: { label: string; items: { option: SelectOption; index: number }[] }[] = [];
  visibleOptions.value.forEach((option, index) => {
    const label = option.group ?? '';
    let group = groups.find((entry) => entry.label === label);
    if (!group) {
      group = { label, items: [] };
      groups.push(group);
    }
    group.items.push({ option, index });
  });
  return groups;
});

const updatePlacement = (): void => {
  if (!props.adaptive) {
    currentPlacement.value = props.placement;
    return;
  }
  const el = rootEl.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const needed = Math.min(Math.max(visibleOptions.value.length, 1) * 37 + 8, 240);
  const below = window.innerHeight - rect.bottom;
  const above = rect.top;
  currentPlacement.value = below >= needed || below >= above ? 'bottom' : 'top';
};

watch([() => props.placement, () => props.adaptive], updatePlacement);
watch([visibleOptions, isLoading], () => {
  if (open.value) updatePlacement();
});
if (typeof window !== 'undefined') {
  window.addEventListener('resize', updatePlacement);
  window.addEventListener('scroll', updatePlacement, true);
}

const activeId = computed(() =>
  open.value && activeIndex.value >= 0 ? `${listId}-${activeIndex.value}` : undefined,
);

const emitValue = (value: SelectValue | SelectValue[]): void => {
  emit('update:modelValue', value);
  emit('change', value);
};

const clearSearchTimer = (): void => {
  if (searchTimer) clearTimeout(searchTimer);
  searchTimer = undefined;
};

const runRemote = async (keyword: string): Promise<void> => {
  const id = ++requestId;
  remoteLoading.value = true;
  try {
    const list = (await props.remoteMethod?.(keyword)) ?? [];
    if (id !== requestId) return;
    remoteOptions.value = list;
    for (const option of list) labelCache.value[String(option.value)] = option.label;
  } finally {
    if (id === requestId) remoteLoading.value = false;
  }
};

const openList = (resetQuery = true): void => {
  if (props.disabled) return;
  if (!open.value) {
    open.value = true;
    openVersion.value += 1;
    activeIndex.value = props.defaultFirstOption
      ? visibleOptions.value.findIndex((option) => !optionDisabled(option))
      : -1;
    if (resetQuery) query.value = '';
    if (props.remote && remoteOptions.value.length === 0) void runRemote(query.value);
  }
  void nextTick(() => {
    updatePlacement();
    if (!isSheet.value) (inputEl.value ?? rootEl.value)?.focus();
  });
};

const close = (): void => {
  open.value = false;
  query.value = '';
  activeIndex.value = -1;
  draftValues.value = [];
  clearSearchTimer();
};

const toggle = (): void => {
  if (props.disabled) return;
  if (open.value) close();
  else openList();
};

const pick = (option: SelectOption): void => {
  if (optionDisabled(option)) return;
  labelCache.value[String(option.value)] = option.label;
  if (props.multiple) {
    const current = displayValues.value;
    const exists = current.some((value) => same(value, option.value));
    const next = exists
      ? current.filter((value) => !same(value, option.value))
      : [...current, option.value];
    if (isDraftMode.value) {
      draftValues.value = next;
      query.value = '';
      activeIndex.value = -1;
      return;
    }
    emitValue(next);
    query.value = '';
    activeIndex.value = -1;
    if (!isSheet.value) void nextTick(() => (inputEl.value ?? rootEl.value)?.focus());
    return;
  }
  emitValue(option.value);
  close();
};

const commitDraft = (): void => {
  if (!isDraftMode.value) return;
  emitValue([...draftValues.value]);
  close();
};

const remove = (value: SelectValue): void => {
  emit('removeTag', value);
  if (isDraftMode.value) {
    draftValues.value = draftValues.value.filter((item) => !same(item, value));
    return;
  }
  emitValue(values.value.filter((item) => !same(item, value)));
};

const clear = (): void => {
  if (props.disabled) return;
  if (isDraftMode.value) {
    draftValues.value = [];
    return;
  }
  emitValue(props.multiple ? [] : '');
  emit('clear');
  close();
  if (!isSheet.value) void nextTick(() => (inputEl.value ?? rootEl.value)?.focus());
};

const create = (): void => {
  const label = query.value.trim();
  if (!label) return;
  labelCache.value[label] = label;
  if (props.multiple) {
    const next = [...displayValues.value, label];
    if (isDraftMode.value) {
      draftValues.value = next;
      query.value = '';
      activeIndex.value = -1;
      return;
    }
    emitValue(next);
    query.value = '';
    activeIndex.value = -1;
    return;
  }
  emitValue(label);
  close();
};

const move = (delta: number): void => {
  if (!open.value) {
    openList();
    return;
  }
  const enabled = visibleOptions.value
    .map((option, index) => (optionDisabled(option) ? -1 : index))
    .filter((index) => index >= 0);
  if (!enabled.length) return;
  const current = enabled.indexOf(activeIndex.value);
  const base = current === -1 ? (delta > 0 ? -1 : 0) : current;
  const next = enabled[(base + delta + enabled.length) % enabled.length];
  if (next !== undefined) activeIndex.value = next;
};

const moveEdge = (last: boolean): void => {
  if (!open.value) openList();
  const enabled = visibleOptions.value
    .map((option, index) => (optionDisabled(option) ? -1 : index))
    .filter((index) => index >= 0);
  if (!enabled.length) return;
  const target = last ? enabled.at(-1) : enabled[0];
  if (target !== undefined) activeIndex.value = target;
};

const typeahead = (key: string): void => {
  if (props.filterable || key.length !== 1 || /\s/.test(key)) return;
  typeBuffer += key.toLowerCase();
  if (typeTimer) clearTimeout(typeTimer);
  typeTimer = setTimeout(() => {
    typeBuffer = '';
  }, 500);
  const repeated = typeBuffer.length > 1 && [...typeBuffer].every((char) => char === typeBuffer[0]);
  const keyword = repeated ? typeBuffer.charAt(0) : typeBuffer;
  const enabled = visibleOptions.value.filter((option) => !optionDisabled(option));
  if (!enabled.length) return;
  const start = activeIndex.value >= 0 ? activeIndex.value + 1 : 0;
  const ordered = [...visibleOptions.value.slice(start), ...visibleOptions.value.slice(0, start)];
  const match =
    ordered.find(
      (option) => !optionDisabled(option) && option.label.toLowerCase().startsWith(keyword),
    ) ?? enabled.find((option) => option.label.toLowerCase().startsWith(keyword));
  if (!match) return;
  if (!open.value) openList();
  activeIndex.value = visibleOptions.value.indexOf(match);
};

const handleEnter = (event: KeyboardEvent): void => {
  if (!open.value) {
    event.preventDefault();
    openList();
    return;
  }
  const option = visibleOptions.value[activeIndex.value];
  if (!option) {
    if (showCreate.value) {
      event.preventDefault();
      create();
    }
    return;
  }
  event.preventDefault();
  pick(option);
};

const handleSpace = (event: KeyboardEvent): void => {
  if (props.filterable) return;
  event.preventDefault();
  if (!open.value) {
    openList();
    return;
  }
  const option = visibleOptions.value[activeIndex.value];
  if (option) pick(option);
};

const handleEscape = (event: KeyboardEvent): void => {
  if (!open.value) return;
  event.preventDefault();
  close();
};

const handleBackspace = (event: KeyboardEvent): void => {
  if (!props.multiple || !props.filterable || query.value) return;
  const last = values.value[values.value.length - 1];
  if (last === undefined) return;
  event.preventDefault();
  remove(last);
};

const keyActions: Record<string, (event: KeyboardEvent) => void> = {
  ArrowDown: (event) => {
    event.preventDefault();
    move(1);
  },
  ArrowUp: (event) => {
    event.preventDefault();
    move(-1);
  },
  Enter: handleEnter,
  ' ': handleSpace,
  Escape: handleEscape,
  Home: (event) => {
    event.preventDefault();
    moveEdge(false);
  },
  End: (event) => {
    event.preventDefault();
    moveEdge(true);
  },
  Tab: () => {
    if (open.value) close();
  },
  Backspace: handleBackspace,
};

const onKeydown = (event: KeyboardEvent): void => {
  const action = keyActions[event.key];
  if (action) {
    action(event);
    return;
  }
  if (!event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    typeahead(event.key);
  }
};

const onInput = (event: Event): void => {
  if (!props.filterable) return;
  const value = (event.target as HTMLInputElement).value;
  openList(false);
  query.value = value;
  activeIndex.value = -1;
  emit('search', value);
  if (props.remote) {
    clearSearchTimer();
    searchTimer = setTimeout(() => void runRemote(value), props.debounce);
  }
};

const onRootClick = (event: MouseEvent): void => {
  if (props.disabled) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest('.u-select__tag-close, .u-select__suffix')) return;
  if (props.filterable) {
    openList(false);
    return;
  }
  toggle();
};

watch(open, (value) => {
  emit('visibleChange', value);
  if (value) void nextTick(updatePlacement);
  if (!value) {
    query.value = '';
    activeIndex.value = -1;
    tagsExpanded.value = false;
  }
});

watch(
  [allOptions, () => props.modelValue],
  () => {
    for (const value of values.value) {
      const option = allOptions.value.find((item) => same(item.value, value));
      if (option) labelCache.value[String(value)] = option.label;
    }
  },
  { immediate: true, deep: true },
);

watch(activeIndex, async (index) => {
  if (index < 0) return;
  await nextTick();
  document.getElementById(`${listId}-${index}`)?.scrollIntoView({ block: 'nearest' });
});

onBeforeUnmount(() => {
  clearSearchTimer();
  if (typeTimer) clearTimeout(typeTimer);
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', updatePlacement);
    window.removeEventListener('scroll', updatePlacement, true);
  }
});

const focus = (): void => {
  (inputEl.value ?? rootEl.value)?.focus();
};

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return { dropdown: dropdownRef.value };
  },
  focus,
  open: openList,
  close,
  clear,
});
</script>

<template>
  <UDropdown ref="dropdownRef" v-bind="dropdownProps" v-on="dropdownEvents">
    <div
      ref="rootEl"
      class="u-select"
      :class="[
        `u-select--${resolvedSize}`,
        {
          'is-disabled': disabled,
          'is-invalid': invalid,
          'is-multiple': multiple,
          'is-open': open,
          'is-filterable': filterable,
        },
      ]"
      :tabindex="disabled ? undefined : 0"
      v-bind="invalid ? { 'aria-invalid': 'true' } : {}"
      @click="onRootClick"
      @keydown="onKeydown"
    >
      <span v-if="slots.prefix" class="u-select__prefix"><slot name="prefix" /></span>

      <span v-if="multiple" class="u-select__values">
        <span v-for="item in shownTags" :key="String(item.value)" class="u-select__tag">
          {{ item.label }}
          <button
            v-if="!disabled"
            type="button"
            class="u-select__tag-close"
            :aria-label="locale.common.remove"
            @click.stop="remove(item.value)"
          >
            ×
          </button>
        </span>
        <span
          v-if="hiddenTagCount > 0"
          class="u-select__tag u-select__tag--more"
          role="button"
          tabindex="0"
          :title="moreText"
          @click.stop="tagsExpanded = true"
        >
          {{ moreText }}
        </span>
        <input
          v-if="filterable"
          :id="id"
          ref="inputEl"
          class="u-select__control u-select__control--filter"
          role="combobox"
          :aria-expanded="open"
          :aria-controls="listId"
          :aria-activedescendant="activeId"
          aria-autocomplete="list"
          :aria-label="ariaLabel || undefined"
          :aria-labelledby="ariaLabelledby || undefined"
          :aria-describedby="ariaDescribedby || undefined"
          :aria-invalid="invalid ? 'true' : undefined"
          :aria-required="required ? 'true' : undefined"
          :value="inputValue"
          :placeholder="values.length ? '' : placeholder"
          :readonly="isSheet"
          :disabled="disabled"
          @input="onInput"
        />
        <span v-else-if="!selectedOptions.length" class="u-select__placeholder">
          {{ placeholder }}
        </span>
      </span>

      <input
        v-else
        :id="id"
        ref="inputEl"
        class="u-select__control"
        role="combobox"
        :aria-expanded="open"
        :aria-controls="listId"
        :aria-activedescendant="activeId"
        :aria-autocomplete="filterable ? 'list' : undefined"
        :aria-label="ariaLabel || undefined"
        :aria-labelledby="ariaLabelledby || undefined"
        :aria-describedby="ariaDescribedby || undefined"
        :aria-invalid="invalid ? 'true' : undefined"
        :aria-required="required ? 'true' : undefined"
        :value="inputValue"
        :readonly="!filterable || isSheet"
        :placeholder="selectedOptions.length ? '' : placeholder"
        :disabled="disabled"
        @input="onInput"
      />

      <span v-if="slots.suffix" class="u-select__suffix"><slot name="suffix" /></span>
      <button
        v-if="clearable && values.length && !disabled"
        type="button"
        class="u-select__clear"
        :aria-label="locale.common.clear"
        @click.stop="clear"
      >
        ×
      </button>
      <span class="u-select__arrow" aria-hidden="true" />

      <template v-if="name">
        <template v-if="multiple">
          <input
            v-for="value in values"
            :key="String(value)"
            type="hidden"
            :name="name"
            :value="value"
          />
        </template>
        <input v-else type="hidden" :name="name" :value="modelValue ?? ''" />
      </template>
    </div>

    <template #content>
      <input
        v-if="filterable"
        class="u-select__mobile-search"
        data-uilo-mobile-only="true"
        type="search"
        :value="query"
        :placeholder="placeholder"
        :aria-label="ariaLabel || placeholder"
        @input="onInput"
      />
      <div v-if="isLoading" class="u-select__status">
        {{ loadingText || locale.common.loading }}
      </div>
      <template v-else>
        <div
          v-for="group in optionGroups"
          :key="group.label || 'default'"
          class="u-select__group"
          :role="group.label ? 'group' : undefined"
          :aria-label="group.label || undefined"
        >
          <div v-if="group.label" class="u-select__group-label">{{ group.label }}</div>
          <button
            v-for="entry in group.items"
            :id="`${listId}-${entry.index}`"
            :key="String(entry.option.value)"
            type="button"
            class="u-select__option"
            :class="{
              'is-active': entry.index === activeIndex,
              'is-selected': isSelected(entry.option),
              'is-disabled': optionDisabled(entry.option),
            }"
            role="option"
            :aria-selected="isSelected(entry.option)"
            :disabled="optionDisabled(entry.option)"
            @click="pick(entry.option)"
            @mouseenter="activeIndex = entry.index"
          >
            <slot name="option" :option="entry.option" :selected="isSelected(entry.option)">
              <span class="u-select__option-label">{{ entry.option.label }}</span>
            </slot>
            <span v-if="isSelected(entry.option)" class="u-select__check" aria-hidden="true"
              >✓</span
            >
          </button>
        </div>
        <button
          v-if="showCreate"
          type="button"
          class="u-select__option u-select__option--create"
          @click="create"
        >
          {{ locale.common.create }} “{{ query.trim() }}”
        </button>
        <div v-if="!visibleOptions.length && !showCreate" class="u-select__status">
          {{ emptyMessage }}
        </div>
      </template>
    </template>
  </UDropdown>

  <UDrawerMobile v-if="isSheet" v-bind="drawerProps" @update:open="onOpenChange">
    <div
      :id="listId"
      class="u-select__panel"
      role="listbox"
      :aria-multiselectable="multiple || undefined"
      data-uilo-mobile-only="true"
    >
      <input
        v-if="filterable"
        class="u-select__mobile-search"
        data-uilo-mobile-only="true"
        type="search"
        :value="query"
        :placeholder="placeholder"
        :aria-label="ariaLabel || placeholder"
        @input="onInput"
      />
      <div v-if="isLoading" class="u-select__status">
        {{ loadingText || locale.common.loading }}
      </div>
      <template v-else>
        <div
          v-for="group in optionGroups"
          :key="group.label || 'default'"
          class="u-select__group"
          :role="group.label ? 'group' : undefined"
          :aria-label="group.label || undefined"
        >
          <div v-if="group.label" class="u-select__group-label">{{ group.label }}</div>
          <button
            v-for="entry in group.items"
            :id="`${listId}-${entry.index}`"
            :key="String(entry.option.value)"
            type="button"
            class="u-select__option"
            :class="{
              'is-active': entry.index === activeIndex,
              'is-selected': isSelected(entry.option),
              'is-disabled': optionDisabled(entry.option),
            }"
            role="option"
            :aria-selected="isSelected(entry.option)"
            :disabled="optionDisabled(entry.option)"
            @click="pick(entry.option)"
            @mouseenter="activeIndex = entry.index"
          >
            <slot name="option" :option="entry.option" :selected="isSelected(entry.option)">
              <span class="u-select__option-label">{{ entry.option.label }}</span>
            </slot>
            <span v-if="isSelected(entry.option)" class="u-select__check" aria-hidden="true"
              >✓</span
            >
          </button>
        </div>
        <button
          v-if="showCreate"
          type="button"
          class="u-select__option u-select__option--create"
          @click="create"
        >
          {{ locale.common.create }} “{{ query.trim() }}”
        </button>
        <div v-if="!visibleOptions.length && !showCreate" class="u-select__status">
          {{ emptyMessage }}
        </div>
      </template>
    </div>
    <template #footer>
      <UDrawerActions :show-confirm="multiple" @cancel="close" @confirm="commitDraft" />
    </template>
  </UDrawerMobile>
</template>

<style scoped>
.u-select {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  width: 100%;
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
}

@media (hover: hover) and (pointer: fine) {
  .u-select:hover:not(.is-disabled) {
    border-color: var(--uilo-color-border-strong);
  }
}

.u-select:focus-within,
.u-select:focus-visible {
  border-color: var(--uilo-color-border-strong);
}

.u-select.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-select.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-select--sm {
  min-height: max(var(--uilo-control-height-sm), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-input-sm);
}

.u-select--md {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  font-size: var(--uilo-font-size-input-md);
}

.u-select--lg {
  min-height: max(var(--uilo-control-height-lg), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
  font-size: var(--uilo-font-size-input-lg);
}

.u-select__control {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.u-select__control::placeholder {
  color: var(--uilo-color-text-muted);
}

.u-select.is-filterable .u-select__control {
  cursor: text;
}

.u-select.is-disabled .u-select__control {
  cursor: not-allowed;
}

.u-select__values {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-select__control--filter {
  flex: 1;
  min-width: var(--uilo-space-10);
}

.u-select__tag {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-tight);
}

.u-select__tag-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-space-4);
  height: var(--uilo-space-4);
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-none);
}

@media (hover: hover) and (pointer: fine) {
  .u-select__tag-close:hover {
    background: var(--uilo-color-bg-subtle);
    color: var(--uilo-color-text-primary);
  }
}

.u-select__placeholder {
  color: var(--uilo-color-text-muted);
}

.u-select__prefix,
.u-select__suffix {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  color: var(--uilo-color-text-muted);
}

.u-select__arrow {
  flex-shrink: 0;
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  border-right: var(--uilo-border-width-medium) solid var(--uilo-color-text-muted);
  border-bottom: var(--uilo-border-width-medium) solid var(--uilo-color-text-muted);
  transform: translateY(calc(-1 * var(--uilo-size-2))) rotate(45deg);
  pointer-events: none;
  transition: transform var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-select.is-open .u-select__arrow {
  transform: translateY(var(--uilo-pixel-offset)) rotate(225deg);
}

.u-select__mobile-search {
  display: none;
  box-sizing: border-box;
  width: 100%;
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-input-md);
}

@media (pointer: coarse) {
  .u-select {
    padding-inline: var(--uilo-space-3);
    border-radius: var(--uilo-radius-lg);
  }

  .u-select__tag {
    max-width: 100%;
    white-space: nowrap;
    font-size: var(--uilo-font-size-13);
  }

  .u-select__tag-close,
  .u-select__clear {
    position: relative;
    width: var(--uilo-size-16);
    height: var(--uilo-size-16);
  }

  .u-select__clear {
    width: var(--uilo-size-20);
    height: var(--uilo-size-20);
  }

  .u-select__tag-close::after,
  .u-select__clear::after {
    position: absolute;
    inset: calc((var(--uilo-size-16) - var(--uilo-control-height-touch-min)) / 2);
    content: '';
  }

  .u-select__clear::after {
    inset: calc((var(--uilo-size-20) - var(--uilo-control-height-touch-min)) / 2);
  }

  .u-select__arrow {
    width: var(--uilo-size-10);
    height: var(--uilo-size-10);
  }

  .u-select__mobile-search {
    display: block;
    position: sticky;
    top: 0;
    z-index: 1;
  }
}

:global(html[data-uilo-touch] .u-select) {
  padding-inline: var(--uilo-space-3);
  border-radius: var(--uilo-radius-lg);
}

:global(html[data-uilo-touch] .u-select__tag-close),
:global(html[data-uilo-touch] .u-select__clear) {
  position: relative;
}

:global(html[data-uilo-touch] .u-select__tag-close::after) {
  position: absolute;
  inset: calc((var(--uilo-size-16) - var(--uilo-control-height-touch-min)) / 2);
  content: '';
}

:global(html[data-uilo-touch] .u-select__clear::after) {
  position: absolute;
  inset: calc((var(--uilo-size-20) - var(--uilo-control-height-touch-min)) / 2);
  content: '';
}

:global(html[data-uilo-touch] .u-select__mobile-search) {
  display: block;
  position: sticky;
  top: 0;
  z-index: 1;
}

:global(.u-select__panel) {
  max-height: calc(var(--uilo-space-10) * 6);
  overflow: auto;
}

.u-select__group {
  display: flex;
  flex-direction: column;
}

.u-select__group-label {
  padding: var(--uilo-space-1) var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-select__option {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-2);
  min-height: var(--uilo-control-height-touch-min);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  text-align: left;
}

.u-select__option.is-active {
  background: var(--uilo-color-bg-accent);
}

.u-select__option.is-selected {
  color: var(--uilo-color-action-primary);
}

.u-select__option.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-select__check {
  flex-shrink: 0;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

@media (pointer: coarse) {
  .u-select__option {
    justify-content: center;
    text-align: center;
  }

  .u-select__option-label {
    flex: 0 1 auto;
    text-align: center;
  }

  .u-select__check {
    position: absolute;
    right: var(--uilo-space-3);
  }

  .u-select__panel {
    width: 100%;
    max-width: 100%;
  }
}

:global(html[data-uilo-touch] .u-select__option) {
  justify-content: center;
  min-height: var(--uilo-size-48);
  font-size: var(--uilo-font-size-16);
  text-align: center;
}

:global(html[data-uilo-touch] .u-select__option-label) {
  flex: 0 1 auto;
  text-align: center;
}

:global(html[data-uilo-touch] .u-select__check) {
  position: absolute;
  right: var(--uilo-space-3);
}

:global(html[data-uilo-touch] .u-select__panel) {
  width: 100%;
  max-width: 100%;
}

.u-select__status {
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  text-align: center;
}

.u-select__clear {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--uilo-space-4);
  height: var(--uilo-space-4);
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-none);
}

@media (hover: hover) and (pointer: fine) {
  .u-select__clear:hover {
    background: var(--uilo-color-bg-subtle);
    color: var(--uilo-color-text-primary);
  }
}

.u-select__tag--more {
  color: var(--uilo-color-action-primary);
  cursor: pointer;
}

.u-select__option-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-select__option--create {
  color: var(--uilo-color-action-primary);
}

@media (pointer: coarse) {
  .u-select__option {
    min-height: var(--uilo-size-48);
    font-size: var(--uilo-font-size-16);
  }

  .u-select__group-label,
  .u-select__status {
    font-size: var(--uilo-font-size-14);
  }
}

:global(html[data-uilo-touch] .u-select__group-label),
:global(html[data-uilo-touch] .u-select__status) {
  font-size: var(--uilo-font-size-14);
}
</style>

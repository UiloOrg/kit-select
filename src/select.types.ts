import type { DropdownEmits, DropdownExpose, DropdownProps } from '@uilo/kit-dropdown';
import type { EventHandlers } from '@uilo/kit-sub-components';

/** 下拉选项。 */
export interface SelectOption {
  /** 显示文本。 */
  label: string;
  /** 选项值。 */
  value: string | number;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 分组标题；相同分组标题的选项连续渲染。 */
  group?: string;
}

/** 选择值。 */
export type SelectValue = string | number;

/** 内部下拉菜单配置。 */
export interface SelectDropdownPart {
  /** 下拉菜单 props。 */
  props?: Partial<DropdownProps>;
  /** 下拉菜单事件。 */
  events?: EventHandlers<DropdownEmits>;
}

/** 内部组件配置。 */
export interface SubComponents {
  /** 内部下拉菜单。 */
  dropdown?: SelectDropdownPart;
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
  /** 内部组件配置。 */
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

/** 下拉选项。 */
export interface SelectOption {
  /** 显示文本。 */
  label: string;
  /** 选项值。 */
  value: string | number;
  /** 是否禁用。 */
  disabled?: boolean;
}

/** 下拉选择属性。 */
export interface Props {
  /**
   * 双向绑定值。
   * @default ''
   */
  modelValue?: string | number;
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
  /** 原生 id。 */
  id?: string;
  /** 原生 name。 */
  name?: string;
}

/** 下拉选择事件。 */
export interface Emits {
  /** 选中值变化。 */
  'update:modelValue': [value: string];
  /** 原生 change 事件。 */
  change: [value: string];
}

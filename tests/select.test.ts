import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import USelect from '../src/USelect.vue';

const options = [
  { label: '中文', value: 'zh-CN' },
  { label: 'English', value: 'en-US' },
  { label: '禁用项', value: 'x', disabled: true },
];

describe('USelect', () => {
  it('渲染选项并支持 v-model', async () => {
    const wrapper = mount(USelect, { props: { modelValue: 'zh-CN', options } });
    expect(wrapper.findAll('option')).toHaveLength(3);
    await wrapper.find('select').setValue('en-US');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['en-US']);
  });

  it('占位与禁用项不可选', () => {
    const wrapper = mount(USelect, { props: { options, placeholder: '请选择' } });
    expect(wrapper.find('option').text()).toBe('请选择');
    expect(wrapper.findAll('option')[3]?.attributes('disabled')).toBeDefined();
  });
});

import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import USelect from '../src/USelect.vue';

const options = [
  { label: '中文', value: 'zh-CN' },
  { label: 'English', value: 'en-US' },
  { label: '禁用项', value: 'x', disabled: true },
];

let wrapper: ReturnType<typeof mount> | null = null;

const mountSelect = (props: Record<string, unknown> = {}) =>
  mount(USelect, { props: { options, ...props }, attachTo: document.body });

const panelOptions = (): HTMLElement[] => [
  ...document.querySelectorAll<HTMLElement>('.u-select__option'),
];

const openPanel = async (target: ReturnType<typeof mountSelect>): Promise<void> => {
  await target.find('.u-select').trigger('click');
  await vi.waitFor(() => expect(panelOptions().length).toBeGreaterThan(0));
};

afterEach(() => {
  wrapper?.unmount();
  wrapper = null;
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('USelect', () => {
  it('打开面板并点击选项更新 v-model', async () => {
    wrapper = mountSelect({ modelValue: 'zh-CN' });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const option = panelOptions().find((el) => el.textContent?.includes('English'));
    expect(option).toBeTruthy();
    option?.click();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['en-US']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['en-US']);
  });

  it('禁用项不可点击', async () => {
    wrapper = mountSelect();
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const option = panelOptions().find((el) => el.textContent?.includes('禁用项'));
    expect(option?.disabled).toBe(true);
  });

  it('可输入筛选本地选项', async () => {
    wrapper = mountSelect({ filterable: true });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const input = wrapper.find('input.u-select__control');
    await input.setValue('Eng');
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    expect(panelOptions()[0]?.textContent).toContain('English');
  });

  it('多选可切换并移除标签', async () => {
    wrapper = mountSelect({ multiple: true, modelValue: ['zh-CN'], filterable: true });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const option = panelOptions().find((el) => el.textContent?.includes('English'));
    option?.click();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['zh-CN', 'en-US']]);

    await wrapper.find('.u-select__tag-close').trigger('click');
    expect(wrapper.emitted('removeTag')?.[0]).toEqual(['zh-CN']);
  });

  it('远程搜索按输入调用并渲染结果', async () => {
    const matches = (query: string) => (option: (typeof options)[number]) =>
      !query || option.label.includes(query);
    const remoteMethod = vi.fn(async (query: string) => options.filter(matches(query)));
    wrapper = mountSelect({ remote: true, filterable: true, remoteMethod, debounce: 0 });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    await vi.waitFor(() => expect(remoteMethod).toHaveBeenCalledWith(''));

    const input = wrapper.find('input.u-select__control');
    await input.setValue('Eng');
    await vi.waitFor(() => expect(remoteMethod).toHaveBeenCalledWith('Eng'));
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    expect(panelOptions()[0]?.textContent).toContain('English');
  });

  it('清除按钮清空值并触发 clear', async () => {
    wrapper = mountSelect({ clearable: true, modelValue: 'zh-CN' });
    await wrapper.find('.u-select__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['']);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('空间不足时自动向上翻转，adaptive=false 时保持向下', async () => {
    const rect = (top: number) =>
      ({
        top,
        bottom: top + 30,
        left: 10,
        right: 210,
        width: 200,
        height: 30,
        x: 10,
        y: top,
        toJSON: () => ({}),
      }) as DOMRect;

    const mockRect = (target: ReturnType<typeof mountSelect>, top: number): void => {
      const root = target.find('.u-select').element as HTMLElement;
      const trigger = target.find('.u-dropdown__trigger').element as HTMLElement;
      vi.spyOn(root, 'getBoundingClientRect').mockReturnValue(rect(top));
      vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue(rect(top));
    };

    wrapper = mountSelect();
    mockRect(wrapper as ReturnType<typeof mountSelect>, 800);
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    await vi.waitFor(() => {
      const panel = document.querySelector('.u-select__panel') as HTMLElement | null;
      expect(panel?.style.transform).toBe('translateY(-100%)');
    });

    wrapper.unmount();
    wrapper = mountSelect({ adaptive: false, placement: 'bottom' });
    mockRect(wrapper as ReturnType<typeof mountSelect>, 800);
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    await vi.waitFor(() => {
      const panel = document.querySelector('.u-select__panel') as HTMLElement | null;
      expect(panel?.style.top).toBe('838px');
      expect(panel?.style.transform).toBeFalsy();
    });
  });

  it('隐藏 input 提交 name 与值', () => {
    wrapper = mountSelect({ name: 'locale', modelValue: 'zh-CN' });
    const hidden = wrapper.find('input[type="hidden"]');
    expect(hidden.attributes('name')).toBe('locale');
    expect(hidden.attributes('value')).toBe('zh-CN');
  });
});

describe('USelect subComponents API', () => {
  it('subComponents 配置内部面板与事件', async () => {
    const onOpen = vi.fn();
    wrapper = mountSelect({
      subComponents: {
        dropdown: {
          props: { panelClass: 'custom-select-panel' },
          events: { 'update:open': onOpen },
        },
      },
    });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const panel = document.querySelector('.u-select__panel');
    expect(panel?.classList.contains('custom-select-panel')).toBe(true);

    const exposed = wrapper.vm as unknown as {
      subComponents: { dropdown: { toggle: () => void } | null };
    };
    exposed.subComponents.dropdown?.toggle();
    await vi.waitFor(() => expect(onOpen).toHaveBeenCalledWith(false));
  });

  it('暴露 root 与内部 dropdown 实例', async () => {
    wrapper = mountSelect();
    const exposed = wrapper.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { dropdown: { toggle: () => void } | null };
    };
    expect(exposed.root).toBe(wrapper.find('.u-select').element);
    expect(exposed.subComponents.dropdown).toBeTruthy();
  });
});

import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { USelect } from '../src';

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

  it('移动端多选使用草稿并在完成后提交', async () => {
    wrapper = mountSelect({ multiple: true, modelValue: ['zh-CN'], mobileMode: 'sheet' });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const option = panelOptions().find((el) => el.textContent?.includes('English'));
    option?.click();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    const confirm = document.querySelector<HTMLButtonElement>(
      '[data-uilo-drawer-action="confirm"]',
    );
    expect(confirm).toBeTruthy();
    confirm?.click();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['zh-CN', 'en-US']]);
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
      focus: () => void;
      subComponents: { dropdown: { toggle: () => void } | null };
    };
    expect(exposed.root).toBe(wrapper.find('.u-select').element);
    expect(exposed.subComponents.dropdown).toBeTruthy();
    exposed.focus();
    expect(document.activeElement).toBe(wrapper.find('input.u-select__control').element);
  });
});

describe('USelect keyboard and accessibility', () => {
  it('写入 aria-label、描述与必填状态', () => {
    wrapper = mountSelect({
      required: true,
      invalid: true,
      ariaLabel: '语言',
      ariaLabelledby: 'language-label',
      ariaDescribedby: 'language-help',
    });
    const input = wrapper.find('input.u-select__control');
    expect(input.attributes('aria-label')).toBe('语言');
    expect(input.attributes('aria-labelledby')).toBe('language-label');
    expect(input.attributes('aria-describedby')).toBe('language-help');
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(input.attributes('aria-required')).toBe('true');
  });

  it('空格打开面板，Home/End 移动高亮并跳过禁用项', async () => {
    wrapper = mountSelect();
    const root = wrapper.find('.u-select');
    await root.trigger('keydown', { key: ' ' });
    await vi.waitFor(() => expect(panelOptions().length).toBeGreaterThan(0));

    await root.trigger('keydown', { key: 'End' });
    await vi.waitFor(() =>
      expect(document.querySelector('.u-select__option.is-active')?.textContent).toContain(
        'English',
      ),
    );

    await root.trigger('keydown', { key: 'Home' });
    await vi.waitFor(() =>
      expect(document.querySelector('.u-select__option.is-active')?.textContent).toContain('中文'),
    );
  });

  it('打印字符触发 typeahead 并高亮匹配项', async () => {
    wrapper = mountSelect();
    await wrapper.find('.u-select').trigger('keydown', { key: 'e' });
    await vi.waitFor(() =>
      expect(document.querySelector('.u-select__option.is-active')?.textContent).toContain(
        'English',
      ),
    );
  });

  it('无高亮项时 Enter 创建新选项', async () => {
    wrapper = mountSelect({ filterable: true, allowCreate: true });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const input = wrapper.find('input.u-select__control');
    await input.setValue('新语言');
    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['新语言']);
  });

  it('清空后焦点回到输入框', async () => {
    wrapper = mountSelect({ clearable: true, modelValue: 'zh-CN' });
    await wrapper.find('.u-select__clear').trigger('click');
    await vi.waitFor(() =>
      expect(document.activeElement).toBe(wrapper?.find('input.u-select__control').element),
    );
  });

  it('悬停选项更新高亮项', async () => {
    wrapper = mountSelect();
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const option = panelOptions()[1]!;
    option.dispatchEvent(new MouseEvent('mouseenter'));
    await vi.waitFor(() => expect(option.classList.contains('is-active')).toBe(true));
  });

  it('多选折叠标签点击后展开全部标签', async () => {
    wrapper = mountSelect({
      multiple: true,
      modelValue: ['zh-CN', 'en-US'],
      collapseTags: true,
      maxCollapseTags: 1,
    });
    const more = wrapper.find('.u-select__tag--more');
    expect(more.exists()).toBe(true);
    expect(wrapper.text()).toContain('中文');
    expect(wrapper.text()).not.toContain('English');

    await more.trigger('click');
    await nextTick();
    expect(wrapper.find('.u-select__tag--more').exists()).toBe(false);
    expect(wrapper.text()).toContain('中文');
    expect(wrapper.text()).toContain('English');
  });

  it('多选 name 为每个值渲染隐藏输入', () => {
    wrapper = mountSelect({ multiple: true, modelValue: ['zh-CN', 'en-US'], name: 'locales' });
    const hidden = wrapper.findAll('input[type="hidden"]');
    expect(hidden).toHaveLength(2);
    expect(hidden.map((item) => [item.attributes('name'), item.attributes('value')])).toEqual([
      ['locales', 'zh-CN'],
      ['locales', 'en-US'],
    ]);
  });

  it('无选项时在面板显示空态文案', async () => {
    wrapper = mountSelect({ options: [], emptyText: '暂无选项' });
    await wrapper.find('.u-select').trigger('click');
    await vi.waitFor(() => {
      const status = document.querySelector('.u-select__panel .u-select__status');
      expect(status?.textContent).toContain('暂无选项');
    });
  });

  it('渲染前后缀插槽并支持分组选项', async () => {
    wrapper = mount(USelect, {
      props: {
        options: [
          { label: '中文', value: 'zh-CN', group: '语言' },
          { label: 'English', value: 'en-US', group: '语言' },
        ],
      },
      slots: {
        prefix: () => h('span', '前'),
        suffix: () => h('span', '后'),
      },
      attachTo: document.body,
    });
    expect(wrapper.find('.u-select__prefix').text()).toBe('前');
    expect(wrapper.find('.u-select__suffix').text()).toBe('后');
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    await vi.waitFor(() =>
      expect(document.querySelector('.u-select__group-label')?.textContent).toBe('语言'),
    );
  });

  it('移动端抽屉支持搜索并显示加载文案', async () => {
    wrapper = mountSelect({ mobileMode: 'sheet', filterable: true });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const search = document.querySelector<HTMLInputElement>('.u-select__mobile-search');
    expect(search).toBeTruthy();
    search!.value = 'Eng';
    search!.dispatchEvent(new Event('input', { bubbles: true }));
    await vi.waitFor(() => expect(wrapper?.emitted('search')?.at(-1)).toEqual(['Eng']));
    await vi.waitFor(() => expect(panelOptions()).toHaveLength(1));
    panelOptions()[0]!.dispatchEvent(new MouseEvent('mouseenter'));
    await vi.waitFor(() => expect(panelOptions()[0]!.classList.contains('is-active')).toBe(true));

    wrapper.unmount();
    wrapper = mountSelect({ mobileMode: 'sheet', loading: true, loadingText: '加载中…' });
    await wrapper.find('.u-select').trigger('click');
    await vi.waitFor(() => {
      const status = document.querySelector('.u-select__panel .u-select__status');
      expect(status?.textContent).toContain('加载中…');
    });
  });

  it('移动端抽屉筛选无结果时显示无匹配文案', async () => {
    wrapper = mountSelect({ mobileMode: 'sheet', filterable: true, noMatchText: '没有匹配项' });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const search = document.querySelector<HTMLInputElement>('.u-select__mobile-search');
    search!.value = 'zzz';
    search!.dispatchEvent(new Event('input', { bubbles: true }));
    await vi.waitFor(() => {
      const status = document.querySelector('.u-select__panel .u-select__status');
      expect(status?.textContent).toContain('没有匹配项');
    });
  });

  it('移动端抽屉允许创建新选项并点击提交', async () => {
    wrapper = mountSelect({ mobileMode: 'sheet', filterable: true, allowCreate: true });
    await openPanel(wrapper as ReturnType<typeof mountSelect>);
    const search = document.querySelector<HTMLInputElement>('.u-select__mobile-search');
    search!.value = '新语言';
    search!.dispatchEvent(new Event('input', { bubbles: true }));
    await vi.waitFor(() =>
      expect(document.querySelector('.u-select__option--create')).not.toBeNull(),
    );
    const create = document.querySelector<HTMLButtonElement>('.u-select__option--create');
    create?.click();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['新语言']);
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['新语言']);
  });

  it('多选禁用时隐藏移除按钮，空值且不可筛选时显示占位', () => {
    wrapper = mountSelect({ multiple: true, modelValue: ['zh-CN'], disabled: true });
    expect(wrapper.find('.u-select__tag-close').exists()).toBe(false);
    wrapper.unmount();
    wrapper = null;

    wrapper = mountSelect({ multiple: true, placeholder: '请选择' });
    expect(wrapper.find('.u-select__placeholder').text()).toBe('请选择');
  });
});

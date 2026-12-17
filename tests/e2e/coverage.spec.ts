import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('桌面 · 覆盖：分组筛选、多选限制、清空与退格', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');

  const disabledSelect = page.locator('#app .u-select.is-disabled');
  await disabledSelect.dispatchEvent('click');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);

  const locale = page.locator('#locale');
  await locale.click();
  const panel = page.locator('.u-select__panel');
  await expect(panel).toBeVisible();
  await page.locator('#app h3').first().click();
  await expect(panel).toHaveCount(0);

  await locale.click();
  await expect(panel).toBeVisible();
  await page.locator('.u-select__option').filter({ hasText: 'English' }).click();
  await expect(locale).toHaveValue('English');
  await expect(panel).toHaveCount(0);

  await locale.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  const filter = page.locator('#filter');
  const filterInput = filter.locator('.u-select__control');
  await filterInput.click();
  await expect(page.locator('.u-select__group-label')).toContainText(['一线城市', '新一线']);
  await filterInput.fill('杭');
  await expect(page.locator('.u-select__option')).toHaveCount(1);
  await page.locator('.u-select__option').filter({ hasText: '杭州' }).click();
  await expect(filterInput).toHaveValue('杭州');
  await filter.locator('.u-select__clear').click();
  await expect(filterInput).toHaveValue('');
  await filterInput.fill('无');
  await expect(page.locator('.u-select__status')).toBeVisible();
  await filterInput.fill('上');
  await page.locator('.u-select__option').filter({ hasText: '上海' }).click();
  await expect(filterInput).toHaveValue('上海');

  const multiple = page.locator('#multiple');
  const multipleInput = multiple.getByRole('combobox');
  await multipleInput.click();
  await expect(multiple.locator('.u-select__tag')).toHaveCount(1);
  await page.locator('.u-select__option').filter({ hasText: '上海' }).click();
  await expect(multiple.locator('.u-select__tag')).toHaveCount(0);
  await multipleInput.fill('北');
  await page.locator('.u-select__option').filter({ hasText: '北京' }).click();
  await multipleInput.fill('广');
  await page.locator('.u-select__option').filter({ hasText: '广州' }).click();
  await multipleInput.fill('深');
  await page.locator('.u-select__option').filter({ hasText: '深圳' }).click();
  await expect(multiple.locator('.u-select__tag')).toHaveCount(3);
  await expect(page.locator('.u-select__option').filter({ hasText: '上海' })).toBeDisabled();
  await multiple
    .locator('.u-select__tag')
    .filter({ hasText: '广州' })
    .locator('.u-select__tag-close')
    .click();
  await expect(multiple.locator('.u-select__tag')).toHaveCount(2);
  await multipleInput.fill('新城市');
  await page.locator('.u-select__option--create').click();
  await expect(multiple.locator('.u-select__tag').filter({ hasText: '新城市' })).toHaveCount(1);
  await expect(multiple.locator('.u-select__tag')).toHaveCount(3);
  await captureStep(page, testInfo, '01-multiple', { selector: '#multiple', kind: 'focus' });

  await multipleInput.focus();
  await multipleInput.press('Backspace');
  await expect(multiple.locator('.u-select__tag')).toHaveCount(2);
  await multipleInput.press('Backspace');
  await multipleInput.press('Backspace');
  await expect(multiple.locator('.u-select__tag')).toHaveCount(0);
  await multipleInput.press('Backspace');
  await multipleInput.fill('北');
  await page.locator('.u-select__option').filter({ hasText: '北京' }).click();
  await expect(multiple.locator('.u-select__tag')).toHaveCount(1);
  await multipleInput.fill('上');
  await multipleInput.press('ArrowDown');
  await multipleInput.press('Enter');
  await expect(multiple.locator('.u-select__tag')).toHaveCount(2);

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：键盘导航、typeahead、远程请求与卸载', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=lab');

  const typeahead = page.locator('#sc-typeahead');
  const root = typeahead.locator('.u-select');
  await root.focus();

  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.u-select__panel')).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Alpha');
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Beta');
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Alpha');
  await page.keyboard.press('End');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Gamma');
  await page.keyboard.press('Home');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Alpha');
  await captureStep(page, testInfo, '02-keyboard', {
    selector: '.u-select__panel',
    kind: 'focus',
  });
  await page.keyboard.press('Space');
  await expect(typeahead.locator('input')).toHaveValue('Alpha');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);

  await page.keyboard.press('Enter');
  await expect(page.locator('.u-select__panel')).toBeVisible();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);
  await page.keyboard.press('Escape');

  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);

  await root.focus();
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('.u-select__panel')).toBeVisible();
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Gamma');
  await page.keyboard.press('Escape');

  await root.focus();
  await page.keyboard.press('b');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Beta');
  await page.keyboard.press('b');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Beta');
  await page.keyboard.press('g');
  await page.keyboard.press('z');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Beta');

  const remoteInput = page.locator('#sc-remote .u-select__control');
  await remoteInput.click();
  await remoteInput.fill('Al');
  await expect(page.locator('.u-select__option').filter({ hasText: 'Alpha' })).toBeVisible({
    timeout: 10_000,
  });
  await expect(page.locator('.u-select__option')).toHaveCount(1);
  await captureStep(page, testInfo, '03-remote', { selector: '.u-select__panel', kind: 'after' });
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);

  await root.focus();
  await page.keyboard.press('g');
  await expect(page.locator('.u-select__option.is-active')).toContainText('Gamma');
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);

  const allDisabledRoot = page.locator('#sc-all-disabled .u-select');
  await allDisabledRoot.focus();
  await page.keyboard.press('a');
  await page.keyboard.press('Enter');
  await expect(page.locator('.u-select__panel')).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Home');
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);

  const unmount = page.locator('#sc-unmount');
  await unmount.locator('.u-select').focus();
  await page.keyboard.press('a');
  await page.locator('#sc-unmount-btn').dispatchEvent('click');
  await expect(page.locator('#sc-unmount .u-select')).toHaveCount(0);

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：空态、创建、插槽、禁用与暴露接口', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=lab');
  await expect(page.locator('#sc-unknown input')).toHaveValue('ghost');

  await page.locator('#sc-expose-read').click();
  await expect(page.locator('#sc-expose-info')).toHaveText('root|dropdown');
  await page.locator('#sc-expose-focus').click();
  expect(await page.evaluate(() => (document.activeElement as HTMLElement | null)?.id ?? '')).toBe(
    'sc-expose-input',
  );
  await page.locator('#sc-expose-open').click();
  await expect(page.locator('.u-select__panel')).toBeVisible();
  await page.locator('#sc-expose-close').click();
  await expect(page.locator('.u-select__panel')).toHaveCount(0);
  await page.locator('#sc-expose-clear').click();
  await expect(page.locator('#sc-expose-input')).toHaveValue('');
  await expect(page.locator('#sc-expose-value')).toContainText('|close');

  const emptyInput = page.locator('#sc-empty .u-select__control');
  await emptyInput.click();
  await expect(page.locator('.u-select__status')).toHaveText('暂无数据');
  await emptyInput.fill('x');
  await expect(page.locator('.u-select__status')).toHaveText('无匹配数据');
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);

  const create = page.locator('#sc-create');
  const createInput = create.locator('.u-select__control');
  await createInput.click();
  await createInput.fill('Omega');
  await expect(page.locator('.u-select__option--create')).toContainText('Omega');
  await page.keyboard.press('Enter');
  await expect(createInput).toHaveValue('Omega');
  await expect(page.locator('#sc-create-value')).toHaveText('Omega');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);
  await createInput.click();
  await createInput.fill('Sigma');
  await page.locator('.u-select__option--create').click();
  await expect(createInput).toHaveValue('Sigma');
  await create.locator('.u-select__clear').click();
  await expect(createInput).toHaveValue('');
  await captureStep(page, testInfo, '04-empty-create', { selector: '#sc-create', kind: 'focus' });

  const slots = page.locator('#sc-slots');
  await page.locator('#sc-suffix-btn').click();
  await expect(page.locator('.u-select__panel')).toHaveCount(0);
  await slots.locator('.u-select__control').click();
  await expect(page.locator('.u-select__panel')).toBeVisible();
  await page.locator('#sc-suffix-btn').click();
  await expect(page.locator('.u-select__panel')).toBeVisible();
  await slots.locator('.u-select__control').click();
  await expect(page.locator('.u-select__panel')).toHaveCount(0);

  const disabled = page.locator('#sc-disabled');
  await disabled.locator('.u-select').dispatchEvent('click');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);
  await disabled.locator('.u-select').dispatchEvent('keydown', { key: 'Enter' });
  await expect(page.locator('.u-select__panel')).toHaveCount(0);
  await page.locator('#sc-disabled-clear').click();
  await expect(disabled.locator('.u-select__control')).toHaveValue('Alpha');

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：折叠标签展开与关闭复位', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=collapse');
  const collapse = page.locator('#app');
  await expect(collapse.locator('.u-select__tag--more')).toBeVisible();
  await expect(collapse.locator('.u-select__tag')).toHaveCount(2);
  await collapse.locator('.u-select__tag--more').click();
  await expect(collapse.locator('.u-select__tag')).toHaveCount(3);
  await expect(collapse.locator('.u-select__tag--more')).toHaveCount(0);

  await collapse.locator('.u-select').focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.u-select__panel')).toBeVisible();
  await expect(page.locator('.u-select__option')).toHaveCount(4);
  await captureStep(page, testInfo, '05-collapse', { selector: '#app .u-select', kind: 'focus' });
  await page.keyboard.press('Escape');
  await expect(page.locator('.u-select__panel')).toHaveCount(0);
  await expect(collapse.locator('.u-select__tag--more')).toBeVisible();
  await expect(collapse.locator('.u-select__tag')).toHaveCount(2);

  expect(errors).toEqual([]);
});

test.describe('移动端 · 覆盖：移动面板草稿', () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });

  test('移动端 · 覆盖：移动面板草稿、创建、移除与清空', async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/?demo=lab');
    const sheet = page.locator('#sc-sheet');
    await sheet.locator('.u-select__control').click();
    const drawer = page.locator('.u-drawer');
    await expect(drawer).toBeVisible();
    await expect(sheet.locator('.u-select__tag')).toHaveCount(1);

    await drawer.locator('.u-select__option').filter({ hasText: 'Beta' }).click();
    await expect(sheet.locator('.u-select__tag')).toContainText(['Alpha', 'Beta']);
    await drawer.locator('.u-select__option').filter({ hasText: 'Beta' }).click();
    await expect(sheet.locator('.u-select__tag')).toHaveCount(1);

    const search = drawer.locator('.u-select__mobile-search');
    await expect(search).toBeVisible();
    await search.fill('Omega');
    await expect(drawer.locator('.u-select__option--create')).toContainText('Omega');
    await drawer.locator('.u-select__option--create').click();
    await expect(sheet.locator('.u-select__tag')).toContainText(['Alpha', 'Omega']);

    await sheet
      .locator('.u-select__tag')
      .filter({ hasText: 'Alpha' })
      .locator('.u-select__tag-close')
      .dispatchEvent('click');
    await expect(sheet.locator('.u-select__tag')).toHaveCount(1);
    await page.locator('#sc-sheet-clear').dispatchEvent('click');
    await expect(sheet.locator('.u-select__tag')).toHaveCount(0);

    await drawer.locator('.u-select__option').filter({ hasText: 'Alpha' }).click();
    await drawer.locator('.u-select__option').filter({ hasText: 'Gamma' }).click();
    await expect(sheet.locator('.u-select__tag')).toHaveCount(2);
    await captureStep(page, testInfo, '06-sheet-draft', { selector: '.u-drawer', kind: 'focus' });

    await drawer.locator('[data-uilo-drawer-action="confirm"]').click();
    await expect(drawer).toBeHidden();
    await expect(page.locator('#sc-sheet-value')).toHaveText('a,c');

    await sheet.locator('.u-select__control').click();
    await expect(drawer).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(page.locator('#sc-sheet-value')).toHaveText('a,c');

    expect(errors).toEqual([]);
  });
});

test('桌面 · 覆盖：固定向上展开', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=placement-lab');
  const select = page.locator('.u-select');
  const panel = page.locator('.u-select__panel');
  await select.click();
  await expect(panel).toBeVisible();
  await expect(panel.locator('.u-select__option')).toHaveCount(4);
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const panelEl = document.querySelector<HTMLElement>('.u-select__panel');
        const triggerEl = document.querySelector<HTMLElement>('.u-select');
        const panelRect = panelEl?.getBoundingClientRect();
        const triggerRect = triggerEl?.getBoundingClientRect();
        if (!panelRect || !triggerRect) return false;
        return panelRect.top >= 0 && panelRect.bottom <= triggerRect.top + 8;
      }),
    )
    .toBe(true);

  await panel.locator('.u-select__option').filter({ hasText: '北京' }).click();
  await expect(select.locator('input')).toHaveValue('北京');
  await captureStep(page, testInfo, '07-placement', { selector: '.u-select', kind: 'after' });

  expect(errors).toEqual([]);
});

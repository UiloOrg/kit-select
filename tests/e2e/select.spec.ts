import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('select：键盘、筛选、多选与可访问性', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const locale = page.locator('#app #locale');
  await expect(locale).toHaveAttribute('aria-required', 'true');
  await expect(locale).toHaveAttribute('aria-describedby', 'locale-help');
  await locale.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('.u-select__option').first()).toBeVisible();
  await page.keyboard.press('End');
  await expect(page.locator('.u-select__option.is-active')).toContainText('English');
  await page.keyboard.press('Enter');
  await expect(locale).toHaveValue('English');
  await captureStep(page, testInfo, '02-keyboard');

  const unlabeled = page.locator('#app').getByRole('combobox', { name: '界面语言' }).nth(0);
  await unlabeled.click();
  await page.locator('.u-select__option').filter({ hasText: '中文' }).click();
  await expect(unlabeled).toHaveValue('中文');
  await expect(page.locator('#app').getByRole('combobox', { name: '外部标签' })).toBeVisible();

  const filter = page.locator('#filter');
  const filterInput = filter.getByRole('combobox');
  await filterInput.click();
  await filterInput.fill('杭');
  await expect(page.locator('.u-select__option')).toHaveCount(1);
  await page.locator('.u-select__option').filter({ hasText: '杭州' }).click();
  await expect(filterInput).toHaveValue('杭州');
  await captureStep(page, testInfo, '03-filter');

  const multiple = page.locator('#multiple');
  const multipleInput = multiple.getByRole('combobox');
  await multipleInput.click();
  await page.locator('.u-select__option').filter({ hasText: '北京' }).click();
  await multipleInput.fill('西安');
  await multipleInput.press('Enter');
  await expect(multiple.locator('.u-select__tag')).toHaveCount(3);
  await expect(multiple.locator('.u-select__tag')).toContainText(['上海', '北京', '西安']);
  await captureStep(page, testInfo, '04-multiple');

  expect(errors).toEqual([]);
});

import { expect, test } from '@playwright/test';

import {
  captureFor,
  checkLayout,
  checkSpecial,
  checkTouchAndFont,
  hasFontAudit,
  hasSpecialAudit,
  hasTouchAudit,
  openMobilePage,
} from '../../../../../tests/mobile/audit';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端 · 布局：无横向溢出', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await checkLayout(expect, page, 'select');
  await captureFor(page, testInfo, '.u-select', '01-layout');
});

test('移动端 · 触控与输入字号：≥44px / ≥16px', async ({ page }, testInfo) => {
  test.skip(!hasTouchAudit('select') && !hasFontAudit('select'), '该组件不包含可交互控件或输入');
  await openMobilePage(expect, page);
  await checkTouchAndFont(expect, page, 'select');
  await captureFor(page, testInfo, '.u-select', '02-touch');
});

test('移动端 · 组件专项行为', async ({ page }, testInfo) => {
  test.skip(!hasSpecialAudit('select'), '该组件无移动端专项行为');
  await openMobilePage(expect, page);
  await checkSpecial(expect, page, 'select');
  await captureFor(page, testInfo, '.u-select', '03-special');
});

test('移动端 · 下拉面板贴底且可滚动', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await page.locator('.u-select').first().click();
  const surface = page.locator('.u-popup.u-popup--bottom .u-popup__panel').first();
  await expect(surface).toBeVisible();
  await expect(page.locator('.u-select__panel').first()).toBeVisible();
  const metrics = await page.evaluate(() => {
    const element = document.querySelector<HTMLElement>('.u-popup.u-popup--bottom .u-popup__panel');
    const option = document.querySelector<HTMLElement>('.u-select__option');
    const rect = element?.getBoundingClientRect();
    return {
      optionHeight: option?.getBoundingClientRect().height ?? 0,
      optionFont: option ? Number.parseFloat(getComputedStyle(option).fontSize) : 0,
      width: rect?.width ?? 0,
      height: rect?.height ?? 0,
      bottom: rect?.bottom ?? 0,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    };
  });
  expect(metrics.width).toBeGreaterThanOrEqual(metrics.viewportWidth - 2);
  expect(metrics.height).toBeLessThanOrEqual(metrics.viewportHeight * 0.8 + 2);
  expect(metrics.optionHeight).toBeGreaterThanOrEqual(48);
  expect(metrics.optionFont).toBeGreaterThanOrEqual(16);
  expect(Math.abs(metrics.bottom - metrics.viewportHeight)).toBeLessThanOrEqual(2);
  await expect(page.locator('[data-uilo-drawer-action="cancel"]')).toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  await captureFor(page, testInfo, '.u-popup.u-popup--bottom', '03-sheet');
  await page.locator('[data-uilo-drawer-action="cancel"]').click();
  await expect(surface).toBeHidden();
});

test.describe('Android 平板', () => {
  test.use({ viewport: { width: 800, height: 1280 }, hasTouch: true });

  test('平板触屏仍使用底部面板', async ({ page }, testInfo) => {
    await openMobilePage(expect, page);
    await page.locator('.u-select').first().click();
    const surface = page.locator('.u-popup.u-popup--bottom').first();
    await expect(surface).toBeVisible();
    const metrics = await page.evaluate(() => {
      const element = document.querySelector<HTMLElement>('.u-popup.u-popup--bottom');
      const rect = element?.getBoundingClientRect();
      const style = element ? getComputedStyle(element) : null;
      return {
        position: style?.position,
        bottom: rect?.bottom ?? 0,
        width: rect?.width ?? 0,
        viewportWidth: window.innerWidth,
      };
    });
    expect(metrics.position).toBe('fixed');
    expect(metrics.width).toBeGreaterThanOrEqual(metrics.viewportWidth - 2);
    expect(Math.abs(metrics.bottom - 1280)).toBeLessThanOrEqual(2);
    await captureFor(page, testInfo, '.u-popup.u-popup--bottom', '04-tablet-sheet');
  });
});

test.describe('PC', () => {
  test.use({ viewport: { width: 1280, height: 900 }, hasTouch: false });

  test('桌面不启用移动面板、居中与取消栏', async ({ page }) => {
    await page.goto('/');
    await page.locator('.u-select').first().click();
    const panel = page.locator('.u-select__panel').first();
    await expect(panel).toBeVisible();
    await expect(panel).not.toHaveClass(/is-docked/);
    await expect(page.locator('[data-uilo-drawer-action="cancel"]')).toHaveCount(0);
    const option = await page.evaluate(() => {
      const element = document.querySelector<HTMLElement>('.u-select__option');
      const style = element ? getComputedStyle(element) : null;
      return {
        font: style ? Number.parseFloat(style.fontSize) : 0,
        justifyContent: style?.justifyContent,
      };
    });
    expect(option.font).toBeLessThan(16);
    expect(option.justifyContent).not.toBe('center');
  });
});

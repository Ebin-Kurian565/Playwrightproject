import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page.getByText('Swag Labs')).toBeVisible();
  await expect(page.locator('#root')).toContainText('Swag Labs');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('abc@123.com');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('123456');
  await page.locator('[data-test="login-button"]').click();
});
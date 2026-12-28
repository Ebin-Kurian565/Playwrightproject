import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.facebook.com/');
  await page.getByTestId('royal-email').click();
  await page.locator('div').nth(4).click();
  await page.getByTestId('royal-email').click();
  await page.getByTestId('royal-email').fill('abc');
  await page.getByTestId('royal-pass').click();
  await page.getByTestId('royal-pass').press('End');
  await page.getByTestId('royal-pass').press('End');
  await page.getByTestId('royal-pass').press('ArrowLeft');
  await page.getByTestId('royal-pass').click();
  await page.getByTestId('royal-pass').press('Home');
  await page.getByTestId('royal-pass').press('NumLock');
  await page.getByTestId('royal-pass').press('End');
  await page.getByTestId('royal-pass').press('ArrowDown');
  await page.getByTestId('royal-pass').click();
  await page.getByTestId('royal-pass').click();
  await page.getByTestId('royal-pass').press('End');
  await page.getByTestId('royal-pass').press('ArrowDown');
  await page.getByTestId('royal-pass').press('PageDown');
  await page.getByTestId('royal-pass').fill('1245');
  await page.locator('#passContainer').click();
  await page.getByTestId('royal-login-button').click();
  await page.goto('https://www.facebook.com/login/?privacy_mutation_token=eyJ0eXBlIjowLCJjcmVhdGlvbl90aW1lIjoxNzY1NzkxMzkyLCJjYWxsc2l0ZV9pZCI6MzgxMjI5MDc5NTc1OTQ2fQ%3D%3D&next');
});
import { test, expect } from '@playwright/test';
import { KPLoginPage } from '../../Pages/KPLoginPage.js'  //   ../../ moves from 'tests/Test' folder to the root 'Pages' folder

test('KP login test', async ({ page }) => {

  await page.goto('https://keralaproperty.in/member/login/');

  // Create object of Login Page class
  const login = new KPLoginPage(page);

  await login.setValues('ebin@gmail.com', '123456');
  await login.loginClick();
  await page.waitForTimeout(2000);
  await expect(page).toHaveURL("https://keralaproperty.in/member/login/")
});


//npx playwright test tests/test/kplogintest.spec.js --headed --project=chromium
//or Set testDir: 'tests/test' in playwright.config.ts to make Playwright look for tests in the tests/test folder.”
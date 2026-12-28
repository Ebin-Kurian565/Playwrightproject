import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
});


test('right click', async ({ page }) => {
  // Right-click the element
  await page.getByText("right click me").click({ button: 'right' });

  // Handle alert that appears after right click
  page.on('dialog', async dialog => {
    expect(dialog.type()).toContain("alert");    // Verify alert type
    console.log(dialog.message());               // Print alert message
    await page.waitForTimeout(2000);
    await dialog.accept();                       // Click OK on alert
  });

  // Click the menu option after right click
  await page.locator("//*[@id='authentication']/ul/li[1]").click();
});


test.only('double click', async ({ page }) => {

  // Handle alert that appears after double click
  page.on('dialog', async dialog => {
    expect(dialog.type()).toContain("alert");    // Verify alert type
    console.log(dialog.message());               // Print alert message
    await page.waitForTimeout(2000);
    await dialog.accept();                       // Click OK on alert
  });

  // Double-click the button (exact text match)
  await page.getByRole("button", { name: "Double-Click Me To See Alert" }).dblclick();
});

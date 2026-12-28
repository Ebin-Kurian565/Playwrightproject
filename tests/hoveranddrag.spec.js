import { test, expect } from '@playwright/test';

test.only("Mouse hover", async ({ page }) => {

  await page.goto("https://www.ebay.com/");
  await page.waitForLoadState();
 
  await page.locator('xpath=//*[@id="vl-flyout-nav"]/ul/li[3]/a').hover(); // mouse hover
  await page.getByRole("link", { name: "All parts and accessories" }).click();
});

  

test("Drag and Drop qn", async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/Actions/index.html");

  const src = page.locator("#draggable");
  const dest = page.locator("#droppable");
  await src.dragTo(dest);  //drag & Drop
  await page.waitForTimeout(2000);

});



test("Drag and Drop", async ({ page }) => {
  await page.goto("https://testautomationcentral.com/demo/drag_and_drop.html");

  const src = page.locator("#draggable");
  const dest = page.locator("#droppable");
  await src.dragTo(dest);
  await page.waitForTimeout(2000);

  const message = await page.locator("#drop-message").textContent();  //textContent is used to get the text of a web element
  expect(message).toBe("Dropped successfully!");
});
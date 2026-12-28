import { test, expect } from '@playwright/test';

test("Search for phone on Amazon and verify URL", async ({ page }) => {

  await page.goto("https://www.amazon.in"); 
  // open Amazon website

  await page.getByPlaceholder("Search Amazon.in").fill("phone"); 
  // enter text in search bar

  await page.locator("//input[@id='nav-search-submit-button']").click(); 
  // click search button

await page.waitForTimeout(2000);

 // verify URL contains the search keyword
await expect(page.url()).toContain("phone");   // Check URL has 'phone'
await expect(page).toHaveURL(/.*phone.*/i); 


  console.log("URL contains phone"); 
});
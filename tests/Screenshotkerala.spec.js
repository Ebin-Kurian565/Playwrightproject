import { test, expect } from '@playwright/test';

test("Screenshotpgm", async ({ page }) => {

    await page.goto("https://keralaproperty.in/");

    // Take a full-page screenshot of the keralaproperty homepage
    await page.screenshot({ path: "./Screenshot/kerala.png", fullPage: true });  

    // Take screenshot of the category textbox element
    const category = await page.locator("#salecategory");    
    await category.screenshot({ path: "./Screenshot/category.png" }); 
});
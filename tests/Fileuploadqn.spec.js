import { test, expect } from '@playwright/test';

test("singlefile", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.mouse.wheel(0,2000); // Scroll down to the file upload section

  const single = page.locator("#singleFileInput");
  await single.setInputFiles("C:\\Users\\lumin\\Downloads\\receipt_FUL2025110001.pdf");
  await page.waitForTimeout(2000);


  const multiple = page.locator("#multipleFilesInput");
  
  await multiple.setInputFiles([
    "C:\\Users\\lumin\\Downloads\\receipt_FUL2025110001.pdf",
    "C:\\Users\\lumin\\Downloads\\receipt_FUL2025110001.pdf"
]);  // For multiple files, give one array with all file paths

  await page.waitForTimeout(2000);
});
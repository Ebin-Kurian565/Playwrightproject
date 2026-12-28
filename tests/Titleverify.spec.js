import { test, expect } from '@playwright/test';

test("title verification", async ({ page }) => {        
  await page.goto("https://www.facebook.com");  
  const title = await page.title();                     
  console.log("title=" + title);     
  
  await expect(page).toHaveTitle("Facebook");                 // Verify the title is "Facebook", expect used for comparison        
});


// To run the 'titleverify.spec.js' test in Chromium browser with GUI (headed) mode
// npx playwright test titleverify.spec.js --headed --project=chromium




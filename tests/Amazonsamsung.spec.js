import { test, expect } from '@playwright/test';

test('Amazon search', async ({ page }) => {

  await page.goto("https://www.amazon.in/");           
  const search = page.locator("#twotabsearchtextbox");  

  await search.click();                                 
  await search.fill("samsung phones");                  

  for (let i = 1; i < 7; i++) {
    await page.keyboard.press('Shift+ArrowLeft');       // Select last 6 letters or  await page.keyboard.press('Backspace');
  }

  await page.keyboard.press('Backspace');               // Delete selected text
  await page.keyboard.press('Enter');

//   await page.waitForTimeout(2000);                   
//   await expect(page.url()).toContain('samsung'); 

  // Check URL has 'samsung' using regexpression
 // await expect(page).toHaveURL(/.*Samsung.*);   // case sensitive 
    await expect(page).toHaveURL(/Samsung/i);  // Checks if "Samsung" appears anywhere in the URL (case-insensitive)

 
  
});


//  toHaveURL(): Auto-waits for the URL → reliable even if page loads slowly (auto retrying)
//  toContain(): Immediate check → can fail if the page hasn't loaded (non retrying)
// toHaveURL() validates the current browser URL with auto-waiting, whereas toContain() simply checks whether a string contains a specific text.
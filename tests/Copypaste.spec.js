import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto("https://register.rediff.com/register/register.php?FormName=");
});

test("Copypaste", async ({ page }) => {
  // Locate the Full Name textbox using placeholder
  const fullname = await page.getByPlaceholder("Enter your full name");
  // Type text into the field
  await fullname.fill("abc");

  // Click to focus
  await fullname.click();

  // Copy the text (Ctrl+A → Ctrl+C)
  await page.keyboard.press("Control+A");  
  await page.keyboard.press("Control+C");

  // Move to next input field
  //await page.keyboard.press("Tab");  
  await page.getByPlaceholder("Enter Rediffmail ID").click();

  // Paste the copied text (Ctrl+V)
  await page.keyboard.press("Control+V");

  // Just to observe the result
  await page.waitForTimeout(2000);
});



test("Selectlastword", async ({ page }) => {

  // Locate the Full Name textbox using placeholder
  const fullname = await page.getByPlaceholder("Enter your full name");
  // Type text into the field
  await fullname.fill("Suresh Krishna");
  // Click to focus
  await fullname.click();
  
  for (let i = 1; i <= 7; i++) {
    await page.keyboard.press('Shift+ArrowLeft');      // Move cursor left 7 times (selecting characters)
}

await page.keyboard.press('Control+C');           //copy selected text
await page.keyboard.press('Backspace');          // Delete the selected text  // await page.keyboard.press('Control+X');
await page.keyboard.press('Tab');
await page.keyboard.press('Control+V');
await page.waitForTimeout(2000);
});


test("Selectfirstword", async ({ page }) => {

  // Locate the Full Name textbox using placeholder
  const fullname = await page.getByPlaceholder("Enter your full name");

  // Type text into the field
  await fullname.fill("Suresh Krishna");

  // Click to focus
  await fullname.click();

  await page.keyboard.down('Home');   // Move cursor to the beginning of the line
  await page.keyboard.up('Home');
  //await page.keyboard.down('Shift');

  for (let i = 1; i <= 6; i++) {
    await page.keyboard.press('Shift+ArrowRight');      // Move cursor right 7 times (selecting characters)
}

//await page.keyboard.up('Shift');                 // Release the Shift key after selection
await page.keyboard.press('Control+C');
await page.keyboard.press('Tab');
await page.keyboard.press('Control+V');
await page.waitForTimeout(2000);
});
import { test, expect } from '@playwright/test'; // importing test and expect from the Playwright package (node_modules) to create tests and compare results

test("login", async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/");
  await expect(page).toHaveTitle("Test Login | Practice Test Automation");
  await page.getByRole("textbox", { name: "Username" }).fill("abc@gmail.com"); //page.getByRole(“rolename”,{name:”elementname”})
  await page.getByRole("textbox", { name: "Password" }).fill("abc"); 
  await page.waitForTimeout(2000);  //Pause execution for 2 seconds 

  await page.getByRole("button",{name:"Submit"}).click();
  await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
});




//npx playwright test Demologin.spec.js --headed --project=chromium


//<input>
//page.getByRole('textbox', { name: 'Email address' }) 
// { name: 'Email address' } → Specify the element's accessible name, usually obtained from the visible text, <label>, aria-label, or aria-labelledby.
 

//<button> 
//Accessible name comes from: Inner text of <button> , aria-label, aria-labelledby

//Example
// <button>Login</button> →       name: 'Login'
// <label>Email</label><input> →  name: 'Email'
// <button aria-label="Close">X</button> → name: 'Close'
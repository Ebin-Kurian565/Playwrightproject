import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/auth/auth.json"; //path to save the cookies after login

setup("authenticate", async ({ page }) => {
    
    await page.goto("https://www.saucedemo.com/")
    await page.locator('xpath=//*[@id="user-name"]').fill("standard_user");  //xpath - Use single quotes outside when the XPath contains double quotes.
    await page.locator("#password").fill("secret_sauce");
    await page.waitForTimeout(2000); 
    await page.locator("#login-button").click();   
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        
    await page.context().storageState({ path: authFile }); //saves the login session details (cookies) to auth.json in the playwright/auth directory.
 
});
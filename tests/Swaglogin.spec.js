import{test,expect} from '@playwright/test'

test ("Loginfn",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await expect(page).toHaveTitle("Swag Labs");  //verify the title of the page

    await page.locator('xpath=//*[@id="user-name"]').fill("standard_user");  //xpath - Use single quotes outside when the XPath contains double quotes.
    await page.locator("#password").fill("secret_sauce");
    await page.waitForTimeout(2000); 

    await page.locator("#login-button").click();   
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html"); 
})

// when we want to locate a webelement using its id atribute use - page.locator("#id attribute value")
// when we want to locate a webelement using its class atribute use - page.locator(".class attribute value")

//npx playwright test filename.spec.js --headed --project=chromium

import { test,expect } from "../../Fixtures/test_fixture";

test.describe('Saucedemo login', () =>     
{
    test.beforeEach("Saucetest", async ({ page }) => 
    {      
       await page.goto("https://www.saucedemo.com/");
    })

    test("login verification", async ({page,login}) => {
        await login.login("standard", "secret_sauce");
        await page.waitForTimeout(2000);
        await login.verifyURL("https://www.saucedemo.com/inventory.html");

    });
})


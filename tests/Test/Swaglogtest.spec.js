import { test} from '@playwright/test'; 
import { SaucedemoLogin } from '../../Pages/SaucedemoLogin.js';
import { SaucedemoHomePage } from '../../Pages/SaucedemoHomePage.js';

test.describe('Saucedemo', () =>     
{
    let log, hp;   // Declare variables for login and home page objects

    test.beforeEach("Saucetest", async ({ page }) => {      // beforeEach - Runs before each test

        log = new SaucedemoLogin(page); // login page object
        hp = new SaucedemoHomePage(page); // home page object
       
       // await page.goto("https://www.saucedemo.com/");
        await log.navigate("https://www.saucedemo.com/"); //base cls method
        await log.login("standard_user", "secret_sauce");
        await page.waitForTimeout(2000);
        await log.verifyURL("https://www.saucedemo.com/inventory.html");

    });


    test("login title", async () => {
        await log.verifyTitle("Swag Labs");
    });

    
    test("SauceHometest", async ({ page }) => {
        await hp.textVisibility();
        await hp.buttonVisibility();
        await hp.addtocart();
        await page.waitForTimeout(3000);
  });

 });


//npx playwright test tests/test/swaglogtest.spec.js --headed --project=chromium
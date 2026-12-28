import { test} from '@playwright/test';
import { SaucedemoLogin } from '../../Pages/SaucedemoLogin.js';
import { SaucedemoHomePage } from '../../Pages/SaucedemoHomePage.js';

test.describe('SaucedemoHome', () =>     
{
    let log,hp;   // Declare variables for login and home page objects

    test.beforeEach("Saucetest", async ({ page }) => {      // Runs before each test
        log = new SaucedemoLogin(page); // login page object
        hp = new SaucedemoHomePage(page); // home page object

        await log.navigate("https://www.saucedemo.com/");
        await log.login("standard_user", "secret_sauce");
        await page.waitForTimeout(2000);

    });

  test("SauceHometest", async ({ page }) => {
    await hp.textVisibility();
    await hp.buttonVisibility();
    await hp.addtocart();
    await page.waitForTimeout(3000);
  });

    test("home title", async () => {
        await log.verifyTitle("Swag Labs");
    });


});
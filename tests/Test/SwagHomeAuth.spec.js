import { test} from '@playwright/test';
import { SaucedemoHomePage } from '../../Pages/SaucedemoHomePage.js';

test.describe('SaucedemoHome', () =>     
{
    let hp;   // Declare variables for login and home page objects

    test.beforeEach("Saucetest", async ({ page }) => {      // Runs before each test
        hp = new SaucedemoHomePage(page); // home page object
      await page.goto("https://www.saucedemo.com/inventory.html");

    });

  test("SauceHometest", async ({ page }) => {
    await hp.textVisibility();
    await hp.buttonVisibility();
    await hp.addtocart();
    await page.waitForTimeout(3000);
  });



});
import { test, expect} from '../../Fixtures/test_fixture';
test.describe('SaucedemoHome', () =>     
{
    test.beforeEach("Hometest", async ({page}) => {      // Runs before each test
      page.goto("https://www.saucedemo.com/inventory.html");
    });

  test("SauceHometest", async ({page,homePage }) => {
    const acttext=await homePage.getText();
    console.log(acttext)
    expect(acttext).toBe('Swag Labs');

    await homePage.addtocart();
    await page.waitForTimeout(3000);
  });


});
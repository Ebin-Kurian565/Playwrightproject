import{test,expect} from '@playwright/test'
  test("Login Test", async ({ page }) => {
    // await page.goto("https://keralaproperty.in/member/login/");

    // await page.locator("#ulogin").fill("standard_user");
    // await page.locator("#upass").fill("secret_sauce");
    // await page.locator("#sub_logbtn").click();
    // await page.waitForTimeout(2000);
    // await expect(page).toHaveURL("https://keralaproperty.in/member/login/");

    await page.goto("https://keralaproperty.in/member/register/")
 
    await expect(page).toHaveTitle("Real Estate Website in Kerala - Buy, Sell, Rent | Kerala Property");

    let daydropdown = page.locator('xpath=//*[@id="listowner"]');
    await daydropdown.selectOption({ index: 2 });                // select 2nd day by VALUE
    await page.waitForTimeout(2000);                   

    
    await page.locator("#utitle").fill("standard_user");
    await page.locator("#umail").fill("standard_user");
    await page.locator("#utitle").fill("standard_user");
    await page.locator("#memberpass").fill("standard_user");
    await page.locator("#memberpass").fill("standard_user");



    await page.screenshot({ path: "./Screenshot/examtask2.png", fullPage: true }); 
    console.log("Screenshot saved");


  });
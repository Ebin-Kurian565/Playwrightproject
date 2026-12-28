import { test, expect } from '@playwright/test';
//const testdata = require("../utils/testdata.json"); //import json data file  - mthd 1
import testdata from '../Utils/testdata.json';  //--mthd 2

test.describe("Login Test", function () //Groups all login-related tests under “Login Tests” for better organization
{  
  
  for (let data of testdata) // fetch each values from json file
    {  // Loop through test data

      // Create a unique test name for each set of credentials that's why we add username with testname
          
      //test("Swag login"+data.email, async ({ page }) => {
      test(`Swag login ${data.email}`, async ({ page }) => 
      {
        await page.goto("https://www.saucedemo.com/")
        await page.getByPlaceholder("Username").fill(data.email);
        await page.getByPlaceholder("Password").fill(data.Pass);
        await page.waitForTimeout(2000);
        await page.locator("#login-button").click();
      });
  }
});

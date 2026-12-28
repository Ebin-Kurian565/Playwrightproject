import { test, expect } from '@playwright/test'; // Import test and expect functions

test("First test", async ({ page }) => {   // Create test and get browser page (page - Single browser tab,   // browser  - whole browser)
 console.log("First test msg");
  await page.goto("https://www.google.com");
 
 
  expect("helloo welcome").toContain("welcome"); // Check if text contains 'welcome'
  //expect("helloo welcome").toBe("welcome");      // Check if text is exactly 'welcome' (this will fail)

});

test("Second test", async () => {
console.log("Second test msg");
})



//syntax of test fn

// test('test name', async ({ page }) => {
    // test steps
// });


// async - Declares a function that can perform time-consuming operations without blocking program execution.

// page - Represents a browser tab. Used to perform actions like navigate, click, type, or get information from the page.

// await - Pauses the execution of an asynchronous function until the operation is completed.

// to run playwright script

//npx playwright test sample.spec.js
//npx playwright show-report
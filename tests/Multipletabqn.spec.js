import { test, expect } from '@playwright/test';

test("automation Demo", async ({ context }) => {

    const page1 = await context.newPage(); 
    await page1.goto("https://demo.automationtesting.in/Windows.html"); 

    const [newPage] = await Promise.all([
        context.waitForEvent("page"),  // Wait for a new tab/page to open
        page1.getByRole("button", { name: "click" }).click()
    ]); 

    await newPage.waitForLoadState(); 
    await newPage.getByRole("link", { name: "Projects" }).click(); //click on project
    await newPage.waitForTimeout(2000); 
    const title = await newPage.title(); 
    console.log("Page title is " + title); 

    //await expect(newPage).toHaveTitle("Projects | Selenium"); 
    await newPage.close(); 
    await page1.bringToFront();      // Bring the original tab to front

    const hometitle = await page1.title(); 
    console.log("Homepage title is " + hometitle); 

});

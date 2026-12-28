import test from '@playwright/test';

test("multitab", async ({ context }) => {
    // Open a new page/tab in the browser
    const page1 = await context.newPage();
    await page1.goto("https://demo.guru99.com/popup.php");

    // Wait for the next page to open after clicking the link
    const [newpage] = await Promise.all([         //Promise.all - Waits for multiple actions/events to complete together.
        context.waitForEvent("page"),   // Wait for a new tab/page to open
        page1.getByRole('link', { name: "Click Here" }).click() 
    ]);

    //newpage – Stores the newly opened tab details for further actions.

    // Interact with the new page
    await newpage.waitForLoadState(); //wait for the fullpage content to load
    await newpage.locator("input[name='emailid']").fill("abc@gmail.com");  //input[name='emailid'] - tagname[atributename='value']
    await newpage.waitForTimeout(2000); 
    await newpage.close(); // Close the current tab

    // Return back to the original page
    await page1.bringToFront();  //bringToFront - Brings the original tab to the front for further actions.
    await page1.waitForTimeout(2000);
    const title = await page1.title();
    console.log("page 1 title is: " + title);

});

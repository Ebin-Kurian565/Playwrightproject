import { test, expect } from '@playwright/test';
test("Iframe Handling", async ({ page }) => {

  await page.goto("https://vinothqaacademy.com/iframe/");

  const allframes = await page.frames();           // get all frames on the page
  
  console.log("Total no of frames = " + allframes.length);   //to find the no of frames

  for (let f of allframes) {
    console.log("frameName = " + f.name());  // print each frame name
    console.log("frameUrl = " + f.url());    // print each frame URL
    await page.waitForTimeout(2000);
  }
  
  // frame - Access the iframe using name or URL
  const firstframe = await page.frame("employeetable"); // frame - get/locate a specific frame by its name
  await firstframe.locator("#nameInput").fill("abcd");  // fill name inside the first frame
  await page.waitForTimeout(2000);

 //const firstframe = await page.frame({url:"https://vinothqaacademy.com/webtable/"}); // get the iframe with the specified URL


  // frameLocator() → Directly locate an iframe using ID/XPath.
  // const firstf= await page.frameLocator('xpath=//*[@id="main"]/div[2]/div[1]/div/div/div/div/div/div/iframe[1]');
  //  firstf.locator('#nameInput').fill('admin');
  // await page.waitForTimeout(2000);
});



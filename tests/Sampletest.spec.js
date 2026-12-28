import {test} from "@playwright/test";

//syntax of test fn

// test('test name', async fn()=> {         // in playwright all test fns are asynchronous 
    // test steps
// });


test("First test",async()=>{
    console.log("First test");
    
})

test("Second test",async()=>{
    console.log("Second test");
    
})



// async - Declares a function that can perform time-consuming operations without blocking program execution.

// to run playwright script

//npx playwright test sampletest.spec.js
//npx playwright test 
//npx playwright show-report


// To run the 'sampletest.spec.js' test in Chromium browser with GUI (headed) mode
// npx playwright test sampletest.spec.js --headed --project=chromium


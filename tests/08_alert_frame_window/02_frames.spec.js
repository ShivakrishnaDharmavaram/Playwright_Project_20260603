import { test, expect } from '@playwright/test';
 
 
test.skip('frames example', async ({ page }) => {
 
    const url = "https://demoqa.com/frames";
    await page.goto(url);
    await page.setViewportSize({width: 1024, height: 768});
    await page.waitForTimeout(2000);  
 
    await expect(page).toHaveTitle(/demo/i);
 
    // const frame1 = page.frame( {name: 'frame1'}); // Recommended
    // // const frame1 = page.frame( 'frame1');
 
    // if(frame1) {
    //     const headingText = await frame1.locator('#sampleHeading').textContent();
    //     console.log('Text inside frame: ', headingText);
    // }
    // ---------------------------------------
 
    const frame2 = page.frame({ url: /sample/});
 
    if(frame2) {
        const heading = await frame2.locator('#sampleHeading');
        console.log('Text inside frame: ', await heading.isEnabled());
    }
    // switch back to the parent page (no separate action is needed unlike Selenium)    
    const parentTitle = await page.title();
    console.log('Parent page title: ', parentTitle);

    // ---------------------------------------
 
    // const frame3 = page.locator("#frame1").contentFrame();
    // const headingText = await frame3.locator("#sampleHeading").textContent();
    // console.log("frame contents: ", headingText);
 
// ----------------------------------------
 
    // const frame4 = page.frameLocator("#frame1");
    // const headingText = await frame4.locator("#sampleHeading").textContent();
    // console.log("frame contents: ", headingText);
 
// ---------------------------------------
    // ---------------------------------------
    await page.waitForTimeout(3000);    
    await page.close();
});

/**
 * Frames
 
1. useful to group some elements together
2. cannot access the elements from a frame directly using page object.
3. we can locate a frame using  page.frame() and mention name or url
4. after working with a frame, we need not switch to parent page (unlike Selenium)
   we separate variable for a frame and a separate variable for page.
5. we can also use method page.locator() with css selector e.g. #frame1
6. we can also use method page.framelocator()  with css selector e.g. #frame1
 */


test('Nested Frames example', async ({ page }) => {
 
    const url = "https://demoqa.com/nestedframes";
    await page.goto(url);
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.waitForTimeout(3000);
 
    await expect(page).toHaveTitle(/demo/i);
    // ---------------------------------------
     
    // Access parent frame
    const parentFrame = page.frameLocator('#frame1');
    const parentText = await parentFrame.locator('body').textContent();
    console.log('Parent Frame Text:', parentText);
 
    // Access child frame inside parent
    const childFrame = parentFrame.frameLocator('iframe');
    const childText = await childFrame.locator('body').textContent();
    console.log('Child Frame Text:', childText);
 
   // ---------------------------------------
    await page.waitForTimeout(3000);    
    await page.close();
});
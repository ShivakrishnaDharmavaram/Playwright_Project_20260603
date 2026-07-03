import { test, expect } from '@playwright/test';
 
test('Shadow DOM Interaction Example', async ({ page }) => {
 
    // Set URL and navigate
    const url = "https://dd-demo-tau.vercel.app/web_elements.html#17-shadow";
    await page.goto(url);
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.waitForTimeout(3000);
 
    // Validate page title
    await expect(page).toHaveTitle(/Playwright/i);
 
    await page.waitForTimeout(2000);
    // ------------------------------------
 
    // Locate shadow host and interact with shadow button
    const shadowHost = page.locator('#shadowHost');
    const shadowMsg = page.locator('#shadowMsg');
 
    // await shadowHost.locator('#shadowBtn').click();
 
    await page.locator('#shadowHost').locator('#shadowBtn').click(); // Accessing button inside Shadow DOM through shadow host  
 
    // await page.locator('#shadowBtn').click(); // Not recommended as it may not work reliably due to Shadow DOM encapsulation
   
    console.log('Clicked button inside Shadow DOM');
 
});
import {test, expect} from '@playwright/test';

test('Testing all sections which are available under dd-demo-tau.vercel.app', async ({page}) => {
    //Set URL and navigate
    const url = "https://dd-demo-tau.vercel.app/web_elements.html";
    await page.goto(url);
    await page.setViewportSize({width:1024, height: 768});
    await page.waitForTimeout(2000);

    //Validate the page title
    await expect(page).toHaveTitle(/Playwright/i);
    await page.waitForTimeout(2000);

    // ------------------------------------------------------------------------------------------
    // Locate the web elements 
    const textInput = page.locator('.theory');
    const inputTextField = page.locator('#textInputField');
    const randInput = `playwright-${Date.now()}`;
    const textInputMsg = page.locator('#textInputMsg');

    const textinputMsg = await textInput
    console.log




});

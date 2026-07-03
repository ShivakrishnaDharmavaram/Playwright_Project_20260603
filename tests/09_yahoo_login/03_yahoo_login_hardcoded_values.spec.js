import {test, expect} from '@playwright/test';

import dotenv from 'dotenv';
dotenv.config();

test('Yahoo login test', async ({page}) => {  
    const url = "https://login.yahoo.com/";
    const username = "shivakrishnastudies547@gmail.com";
    const password = "Shiva@040226#";
    
    await page.goto(url);
    await page.setViewportSize({width: 1024, height: 768});
    await expect(page).toHaveTitle(/Yahoo/i);
    await expect(page.locator('input[name="username"]')).toBeVisible();


    // const heading = await page.locator('h1').textContent();
    // console.log("Heading in page: ", heading);

    // Fill in the username and password fields and submit the form
    await page.locator('#username').fill(username);
    await page.locator(`//button[@name='signin']`).click();

    // Wait for the password field to appear
    await page.waitForSelector('input[name="password"]', {state: 'visible'});
    await page.locator('#login-passwd').fill(password);
    await page.locator("//span[text()='Next']").press('Enter');

    console.log("URL after login: ", page.url());
    await expect(page.url()).toMatch(/yahoo\.com/);


    await page.waitForTimeout(3000);
    await page.close();
});

//Run in terminal: npx playwright test tests/08_yahoo_login/03_yahoo_login_hardcoded_values.spec.js --headed
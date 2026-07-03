import {test, expect} from '@playwright/test';

test.describe('Wikipedia Home Page Tests', () => {
test('Wikipedia home Page', async ({page}) => {
    await page.goto('https://www.wikipedia.org/');

    await expect(page).toHaveTitle('Wikipedia');
    console.log("Title is: " + await page.title());
    
    await page.close();
});

test('Wikipedia home Page - Edge Browser', async () => {
    const { chromium } = require('playwright');
    const browser = await chromium.launch({ channel: 'msedge' });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.wikipedia.org/');

    await expect(page).toHaveTitle('Wikipedia');
    console.log("Title is: " + await page.title());

    await browser.close();
});

test('Wikipedia home Page - using browser as fixture', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.wikipedia.org/');

    await expect(page).toHaveTitle('Wikipedia');
    console.log("Title is: " + await page.title());

    await browser.close();
});

});
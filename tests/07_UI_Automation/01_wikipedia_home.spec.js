import {test, expect} from '@playwright/test';

test('Wikipedia home Page', async ({page}) => {
    await page.goto('https://www.wikipedia.org/');

    await expect(page).toHaveTitle('Wikipedia');
    console.log("Title is: " + await page.title());
    
    await page.close();
});
import { test, expect } from '@playwright/test';
 
// Explicitly tell Playwright to use stored login state
test.use({
  storageState: 'playwright/.auth/loginState.json',
});
 
test('Access secure page using stored login state and page fixture', async ({ page }) => {
 
  // when we have set storageState at test level, we don't need to create new context or page.
  // We can directly use the page fixture and navigate to the secure page.
  // Playwright will automatically use the stored state for authentication.
 
  // Directly open secured URL (no login)
  await page.goto('https://practice.expandtesting.com/secure');
 
    // Validate page
  await expect(page.url()).toContain('secure');
 
  // Validate flash message is visible and contains expected text
  await expect(page.locator('text=Welcome to the Secure Area.')).toBeVisible();
 
  await page.close();
});


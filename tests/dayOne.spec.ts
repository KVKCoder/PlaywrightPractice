import { test, expect } from '@playwright/test';

test('day one test', async ({ page }) => {
  await page.goto('https://www.google.com/');

  // // Expect a title "to contain" a substring.
  // await expect(page).toHaveTitle(/Playwright/);


  // /npx playwright test ./tests/demo/myfirsttest.spec.js
});
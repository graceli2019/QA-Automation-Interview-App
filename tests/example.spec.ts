import { test, expect } from '@playwright/test';

// Example UI test

test('homepage has expected title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

// Example API test

test('API returns 200 for docs endpoint', async ({ request }) => {
  const response = await request.get('https://playwright.dev/api/docs/intro');
  expect(response.status()).toBe(200);
});

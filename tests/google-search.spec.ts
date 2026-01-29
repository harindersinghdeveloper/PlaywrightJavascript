// AI assisted development
import { test, expect } from '@playwright/test';

/**
 * DuckDuckGo Search Test
 * Searches for "playwright" and returns result count
 * Note: Using DuckDuckGo instead of Google to avoid CAPTCHA blocking
 */
test('Search for Playwright and get result count', async ({ page }) => {
  // Go to DuckDuckGo (automation-friendly, no CAPTCHA)
  await page.goto('https://duckduckgo.com');

  // Find search input and type "playwright"
  const searchInput = page.getByRole('combobox', { name: 'Search with DuckDuckGo' });
  await searchInput.fill('playwright');

  // Press Enter to search
  await searchInput.press('Enter');

  // Wait for results page to load
  await page.waitForLoadState('networkidle');

  // Verify we're on results page
  await expect(page).toHaveURL(/.*\?q=playwright.*/);

  // Get all search result links
  const results = page.locator('[data-testid="result"]');
  const resultCount = await results.count();

  console.log(`\n========================================`);
  console.log(`Search Results Found: ${resultCount} results on first page`);
  console.log(`========================================\n`);

  // Verify we got results
  expect(resultCount).toBeGreaterThan(0);

  // Print first 5 result titles
  console.log('Top 5 Results:');
  for (let i = 0; i < Math.min(5, resultCount); i++) {
    const title = await results.nth(i).locator('h2').textContent();
    console.log(`  ${i + 1}. ${title}`);
  }
});

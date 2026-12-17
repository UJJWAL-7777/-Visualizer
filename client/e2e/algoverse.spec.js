import { expect, test } from '@playwright/test';

test.describe('AlgoVerse 3D E2E', () => {
  test('landing page loads and navigates to algorithm visualizer', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText(/Understand Algorithms in/i)).toBeVisible();

    await page.goto('/algorithms/quick-sort');
    await expect(page.getByRole('heading', { name: 'Quick Sort' })).toBeVisible();

    // Step forward and backward deterministically
    await page.getByRole('button', { name: /Next step/i }).click();
    await page.getByRole('button', { name: /Previous step/i }).click();
  });

  test('comparison and learning paths pages render cleanly', async ({ page }) => {
    await page.goto('/compare');
    await expect(page.getByRole('heading', { name: /Algorithm Comparison/i })).toBeVisible();

    await page.goto('/learning-paths');
    await expect(page.getByRole('heading', { name: 'Beginner DSA' })).toBeVisible();
  });
});

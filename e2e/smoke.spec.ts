import { expect, test } from '@playwright/test';

const pages = ['/', '/services', '/services/express-entry', '/about', '/fees', '/contact', '/book', '/tools', '/destinations', '/resources', '/resources/glossary', '/privacy', '/terms', '/disclaimer', '/complaints', '/accessibility', '/thank-you'];

for (const path of pages) {
  test(`${path} renders with h1 and compliance line`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByTestId('compliance-line')).toContainText('Licence no.');
  });
}

test('404 page has a way home', async ({ page }) => {
  await page.goto('/does-not-exist');
  await expect(page.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
});

test('contact form shows validation errors', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByText('Please enter your name.')).toBeVisible();
  await expect(page.getByText('Please agree so we can contact you.')).toBeVisible();
});

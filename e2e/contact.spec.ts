import { test, expect } from '@playwright/test';

test.describe('Contact form flow', () => {
  test('submit form -> backend receives -> cleanup', async ({ page, request }) => {
    // Ensure backend healthy
    const health = await request.get('/api/health');
    expect(health.status()).toBe(200);

    // Unique marker so we can find and delete the inquiry
    const email = `e2e+${Date.now()}@example.com`;
    const subject = `E2E Test ${Date.now()}`;

    // Visit contact page
    await page.goto('/contact');

    // Wait for form to render (React hydration / client routing)
    try {
      await page.locator('form').waitFor({ timeout: 10000 });
    } catch (err) {
      const html = await page.content();
      console.log('PAGE CONTENT (truncated):', html.slice(0, 2000));
      throw err;
    }

    // Fill form
    await page.fill('input[name="name"]', 'E2E Tester');
    await page.fill('input[name="email"]', email);

    // Phone is optional and not present in all builds; skip filling it if it's missing
    if (await page.locator('input[name="phone"]').count() > 0) {
      await page.fill('input[name="phone"]', '+10000000000');
    }

    await page.fill('input[name="subject"]', subject);
    await page.fill('textarea[name="message"]', 'This is an automated E2E test message.');

    // Submit
    await Promise.all([
      page.waitForResponse(resp => resp.url().includes('/api/inquiries') && resp.status() === 201),
      page.click('button:has-text("Send Message")'),
    ]);

    // Confirm success UI
    await expect(page.locator('text=Message Sent!')).toBeVisible({ timeout: 5000 });

    // Confirm backend has the inquiry
    const res = await request.get('/api/inquiries');
    expect(res.status()).toBe(200);
    const data = await res.json();
    const found = data.find((i: any) => i.email === email && i.subject === subject);
    expect(found).toBeTruthy();

    // Cleanup - delete the created inquiry
    await request.delete(`/api/inquiries/${found.id}`);

    // Verify deletion
    const after = await request.get('/api/inquiries');
    const afterData = await after.json();
    const still = afterData.find((i: any) => i.id === found.id);
    expect(still).toBeFalsy();
  });
});
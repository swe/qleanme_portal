import { expect, test } from '@playwright/test';
import { areas } from '../../src/content/areas';

const PAGES = [
    { path: '/', heading: /dirty condo/i },
    { path: '/regular', heading: /regular/i },
    { path: '/deep', heading: /deep/i },
    { path: '/after-party', heading: /after-party/i },
    { path: '/moving', heading: /move/i },
    { path: '/about', heading: /about/i },
    { path: '/contact', heading: /contact|touch|talk|inbox/i },
    { path: '/privacy', heading: /privacy/i },
    { path: '/terms', heading: /terms/i },
    { path: '/cookies', heading: /cookies/i },
    ...areas.map((area) => ({ path: `/areas/${area.slug}`, heading: new RegExp(area.name, 'i') })),
];

for (const { path, heading } of PAGES) {
    test(`${path} renders without errors or sideways scroll`, async ({ page }) => {
        const errors: string[] = [];
        page.on('pageerror', (error) => errors.push(error.message));
        page.on('console', (message) => {
            if (message.type() === 'error') errors.push(message.text());
        });

        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);

        const body = await page.locator('body').textContent();
        expect(body).not.toMatch(/\[Founder|\[REAL_|lorem ipsum/i);

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, 'page scrolls sideways').toBeLessThanOrEqual(1);

        expect(errors).toEqual([]);
    });
}

test('unknown pages show the 404 page', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('link', { name: /home|price/i }).first()).toBeVisible();
});

test('unknown service areas are 404s, not empty pages', async ({ page }) => {
    const response = await page.goto('/areas/nowhere');
    expect(response?.status()).toBe(404);
});

test('old city pages redirect instead of 404ing', async ({ page }) => {
    await page.goto('/areas/vancouver');
    await expect(page).toHaveURL(/\/areas\/downtown-core$/);
    await page.goto('/areas/burnaby');
    await expect(page).toHaveURL(/\/$/);
});

test('the paused plans page sends people to regular cleaning', async ({ page }) => {
    await page.goto('/subscription');
    await expect(page).toHaveURL(/\/regular$/);
});

test('the email address is on the page', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a[href="mailto:info@cleaningus.zone"]').first()).toBeAttached();
});

test('phone number is one tap away', async ({ page }) => {
    await page.goto('/');
    const call = page.locator('a[href^="tel:"]').first();
    await expect(call).toBeAttached();
    expect(await call.getAttribute('href')).toMatch(/^tel:\+1\d{10}$/);
});

test('FAQ answers open and close', async ({ page }) => {
    await page.goto('/#faq');
    const question = page.locator('#faq button[aria-expanded]').first();
    await question.scrollIntoViewIfNeeded();
    const before = await question.getAttribute('aria-expanded');
    await question.click();
    await expect(question).toHaveAttribute('aria-expanded', before === 'true' ? 'false' : 'true');
});
